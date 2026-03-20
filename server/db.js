import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import pg from 'pg'
import {
  animals as seedAnimals,
  applyGrowthRewards,
  buildAnimalProfile,
  buildGrowthSummary,
  buildHomeState,
  claimMilestoneReward,
  defaultGrowth,
  defaultHome,
  defaultMessages,
  defaultUser,
  getAnimalById,
  getLevel,
  homeThemes,
  milestoneCatalog,
  placeFurniture,
  purchaseFurniture,
  switchHomeTheme,
} from '../shared/mvpData.js'
import { buildEmotionDashboard, buildEmotionProfile } from './emotionEngine.js'

const { Pool } = pg
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const schemaPath = path.join(__dirname, 'schema.sql')

const connectionString = process.env.DATABASE_URL
const pool = connectionString ? new Pool({ connectionString }) : null

const memoryState = {
  user: structuredClone(defaultUser),
  animals: structuredClone(seedAnimals),
  growthByAnimal: Object.fromEntries(
    seedAnimals.map((animal) => [animal.animal_id, structuredClone(defaultGrowth)]),
  ),
  home: structuredClone(defaultHome),
  messages: [...defaultMessages],
  memories: [
    {
      id: 1,
      user_id: defaultUser.user_id,
      animal_id: 'panda',
      memory_type: 'profile',
      content: defaultUser.emotional_profile,
      confidence: 0.85,
      source_message: '用户画像',
    },
  ],
  analytics: [],
  emotionRecords: [],
}

let currentUserId = defaultUser.user_id

export function getCurrentUserId() {
  return currentUserId
}

export function hasDatabase() {
  return Boolean(pool)
}

const DIRTY_TEXT_PATTERNS = [
  /reasoning_content/i,
  /<think>/i,
  /<\/think>/i,
  /\?{4,}/,
  /璇嗗埆鎯呯华/,
  /鏀惧ぇ楂樺厜鏃跺埢/,
]

function isDirtyContent(value) {
  if (!value || typeof value !== 'string') return false
  const trimmed = value.trim()
  if (!trimmed) return true
  if (trimmed.includes('�')) return true
  return DIRTY_TEXT_PATTERNS.some((pattern) => pattern.test(trimmed))
}

function sanitizeMessages(messages = []) {
  return messages.filter((message) => !isDirtyContent(message.text))
}

function sanitizeMemories(memories = []) {
  return memories.filter(
    (memory) => !isDirtyContent(memory.content) && !isDirtyContent(memory.source_message || ''),
  )
}

function toTimestamp(dateInput) {
  const date = new Date(dateInput)
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

function normalizeUserRow(row) {
  return {
    user_id: row.id,
    email: row.email,
    name: row.name,
    age: row.age,
    avatar: row.avatar,
    preferred_animal: row.preferred_animal,
    emotional_profile: row.emotional_profile,
    subscription_status: row.subscription_status,
    login_provider: row.login_provider,
    streak: row.streak_days,
    coins: row.coins,
  }
}

function serializeAnimalForDb(animal) {
  return [
    animal.animal_id,
    animal.species,
    animal.emoji,
    animal.name,
    animal.title,
    animal.personality,
    animal.voice_style,
    animal.world_role,
    animal.specialty,
    animal.color,
    JSON.stringify(animal.abilities),
    JSON.stringify(animal.growth_stages),
    animal.prompt_template,
    JSON.stringify(animal.reply_strategies),
  ]
}

function normalizeAnimalRow(row) {
  return {
    animal_id: row.animal_id,
    species: row.species,
    emoji: row.emoji,
    name: row.name,
    title: row.title,
    personality: row.personality,
    voice_style: row.voice_style,
    world_role: row.world_role,
    specialty: row.specialty,
    color: row.color,
    abilities: row.abilities,
    growth_stages: row.growth_stages,
    prompt_template: row.prompt_template,
    reply_strategies: row.reply_strategies,
    growth_route: getAnimalById(row.animal_id).growth_route,
  }
}

function normalizeGrowthRow(row) {
  return {
    exp: row.exp,
    affection: row.affection,
    checkedIn: row.checked_in ?? row.checkedIn,
    streak_days: row.streak_days,
    route_key: row.route_key,
    habitat_score: row.habitat_score,
    tasks: row.tasks,
    unlocked_rewards: row.unlocked_rewards,
    claimed_milestones: row.claimed_milestones,
  }
}

function normalizeMemoryRow(row) {
  return {
    id: row.id,
    user_id: row.user_id,
    animal_id: row.animal_id,
    memory_type: row.memory_type,
    content: row.content,
    confidence: Number(row.confidence),
    source_message: row.source_message,
  }
}

function normalizeEmotionRecord(row) {
  return {
    id: row.id,
    user_id: row.user_id,
    animal_id: row.animal_id,
    primary_emotion: row.primary_emotion,
    sub_emotions: row.sub_emotions,
    intensity: Number(row.intensity),
    valence: Number(row.valence),
    arousal: Number(row.arousal),
    trend: row.trend,
    risk_level: row.risk_level,
    recommended_animal_id: row.recommended_animal_id,
    intervention_plan: row.intervention_plan,
    source_message: row.source_message,
    created_at: row.created_at,
    timestamp: row.created_at ? toTimestamp(row.created_at) : undefined,
  }
}

function normalizeHomeRow(row) {
  return {
    theme_id: row.theme_id,
    comfort_score: row.comfort_score,
    coins_spent: row.coins_spent,
    unlocked_scenes: row.unlocked_scenes,
    inventory: row.inventory,
    placed_items: row.placed_items,
    visitor_mood: row.visitor_mood,
  }
}

async function ensureDbSetup() {
  if (!pool) return

  const schema = await fs.readFile(schemaPath, 'utf8')
  await pool.query(schema)

  await pool.query(`
    ALTER TABLE pet_growth ADD COLUMN IF NOT EXISTS streak_days INTEGER NOT NULL DEFAULT 0;
    ALTER TABLE pet_growth ADD COLUMN IF NOT EXISTS route_key TEXT NOT NULL DEFAULT 'healer';
    ALTER TABLE pet_growth ADD COLUMN IF NOT EXISTS habitat_score INTEGER NOT NULL DEFAULT 0;
    ALTER TABLE pet_growth ADD COLUMN IF NOT EXISTS unlocked_rewards JSONB NOT NULL DEFAULT '[]'::jsonb;
    ALTER TABLE pet_growth ADD COLUMN IF NOT EXISTS claimed_milestones JSONB NOT NULL DEFAULT '[]'::jsonb;
  `)

  for (const animal of seedAnimals) {
    await pool.query(
      `
        INSERT INTO animals (
          animal_id, species, emoji, name, title, personality, voice_style, world_role,
          specialty, color, abilities, growth_stages, prompt_template, reply_strategies
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11::jsonb,$12::jsonb,$13,$14::jsonb)
        ON CONFLICT (animal_id) DO UPDATE SET
          species = EXCLUDED.species,
          emoji = EXCLUDED.emoji,
          name = EXCLUDED.name,
          title = EXCLUDED.title,
          personality = EXCLUDED.personality,
          voice_style = EXCLUDED.voice_style,
          world_role = EXCLUDED.world_role,
          specialty = EXCLUDED.specialty,
          color = EXCLUDED.color,
          abilities = EXCLUDED.abilities,
          growth_stages = EXCLUDED.growth_stages,
          prompt_template = EXCLUDED.prompt_template,
          reply_strategies = EXCLUDED.reply_strategies
      `,
      serializeAnimalForDb(animal),
    )
  }

  await pool.query(
    `
      INSERT INTO users (
        id, email, password, name, age, avatar, preferred_animal,
        emotional_profile, subscription_status, login_provider, streak_days, coins
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
      ON CONFLICT (id) DO NOTHING
    `,
    [
      defaultUser.user_id,
      defaultUser.email,
      defaultUser.password,
      defaultUser.name,
      defaultUser.age,
      defaultUser.avatar,
      defaultUser.preferred_animal,
      defaultUser.emotional_profile,
      defaultUser.subscription_status,
      defaultUser.login_provider,
      defaultUser.streak,
      defaultUser.coins,
    ],
  )

  for (const animal of seedAnimals) {
    await pool.query(
      `
        INSERT INTO pet_growth (
          user_id, animal_id, level, exp, affection, checked_in, streak_days, route_key,
          habitat_score, tasks, unlocked_rewards, claimed_milestones
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11::jsonb,$12::jsonb)
        ON CONFLICT (user_id, animal_id) DO NOTHING
      `,
      [
        defaultUser.user_id,
        animal.animal_id,
        getLevel(defaultGrowth.exp),
        defaultGrowth.exp,
        defaultGrowth.affection,
        defaultGrowth.checkedIn,
        defaultGrowth.streak_days,
        animal.growth_route.key,
        defaultGrowth.habitat_score,
        JSON.stringify(defaultGrowth.tasks),
        JSON.stringify(defaultGrowth.unlocked_rewards),
        JSON.stringify(defaultGrowth.claimed_milestones),
      ],
    )
  }

  await pool.query(
    `
      INSERT INTO home_worlds (
        user_id, theme_id, comfort_score, coins_spent, unlocked_scenes,
        inventory, placed_items, visitor_mood
      )
      VALUES ($1,$2,$3,$4,$5::jsonb,$6::jsonb,$7::jsonb,$8)
      ON CONFLICT (user_id) DO NOTHING
    `,
    [
      defaultUser.user_id,
      defaultHome.theme_id,
      defaultHome.comfort_score,
      defaultHome.coins_spent,
      JSON.stringify(defaultHome.unlocked_scenes),
      JSON.stringify(defaultHome.inventory),
      JSON.stringify(defaultHome.placed_items),
      defaultHome.visitor_mood,
    ],
  )

  const countResult = await pool.query(
    'SELECT COUNT(*)::int AS count FROM conversations WHERE user_id = $1',
    [defaultUser.user_id],
  )
  if (countResult.rows[0].count === 0) {
    await pool.query(
      `
        INSERT INTO conversations (user_id, animal_id, role, message, emotion)
        VALUES ($1,$2,$3,$4,$5)
      `,
      [
        defaultUser.user_id,
        defaultMessages[0].animalId,
        defaultMessages[0].role,
        defaultMessages[0].text,
        defaultMessages[0].emotion,
      ],
    )
  }
}

export async function initStore() {
  await ensureDbSetup()
}

function getUserGrowth(animalId) {
  return memoryState.growthByAnimal[animalId] || structuredClone(defaultGrowth)
}

function buildHistoryFromMessages(messages) {
  const byAnimal = new Map()
  for (const message of sanitizeMessages(messages).filter((entry) => entry.role === 'user')) {
    byAnimal.set(message.animalId, {
      animalId: message.animalId,
      chatCount: (byAnimal.get(message.animalId)?.chatCount || 0) + 1,
      lastEmotion: message.emotion,
      lastMessage: message.text,
      lastTimestamp: message.timestamp,
    })
  }
  return [...byAnimal.values()]
}

async function getAnimalsFromDb() {
  if (!pool) return memoryState.animals
  const result = await pool.query(`
    SELECT animal_id, species, emoji, name, title, personality, voice_style, world_role,
      specialty, color, abilities, growth_stages, prompt_template, reply_strategies
    FROM animals
    ORDER BY animal_id ASC
  `)
  return result.rows.map(normalizeAnimalRow)
}

async function getGrowthForAnimal(userId, animalId) {
  if (!pool) return getUserGrowth(animalId)
  const result = await pool.query(
    `
      SELECT exp, affection, checked_in, streak_days, route_key, habitat_score, tasks,
        unlocked_rewards, claimed_milestones
      FROM pet_growth
      WHERE user_id = $1 AND animal_id = $2
    `,
    [userId, animalId],
  )
  return normalizeGrowthRow(result.rows[0])
}

async function getHomeForUser(userId = currentUserId) {
  if (!pool) return structuredClone(memoryState.home)
  const result = await pool.query(
    `
      SELECT theme_id, comfort_score, coins_spent, unlocked_scenes, inventory, placed_items, visitor_mood
      FROM home_worlds
      WHERE user_id = $1
    `,
    [userId],
  )
  return normalizeHomeRow(result.rows[0])
}

export async function getRecentMessages(userId = defaultUser.user_id, animalId, limit = 8) {
  if (!pool) {
    return sanitizeMessages(
      memoryState.messages.filter((message) => message.animalId === animalId).slice(-limit),
    )
  }
  const result = await pool.query(
    `
      SELECT role, message AS text, emotion
      FROM conversations
      WHERE user_id = $1 AND animal_id = $2
      ORDER BY created_at DESC, id DESC
      LIMIT $3
    `,
    [userId, animalId, limit],
  )
  return sanitizeMessages(result.rows.reverse())
}

export async function getUserMemories(userId = currentUserId, animalId, limit = 8) {
  if (!pool) {
    return sanitizeMemories(
      memoryState.memories
        .filter((memory) => memory.user_id === userId && (!memory.animal_id || memory.animal_id === animalId))
        .slice(-limit),
    )
  }
  const result = await pool.query(
    `
      SELECT id, user_id, animal_id, memory_type, content, confidence, source_message
      FROM user_memories
      WHERE user_id = $1 AND (animal_id = $2 OR animal_id IS NULL)
      ORDER BY updated_at DESC, id DESC
      LIMIT $3
    `,
    [userId, animalId, limit],
  )
  return sanitizeMemories(result.rows.map(normalizeMemoryRow))
}

export async function getEmotionRecords(userId = currentUserId, limit = 20) {
  if (!pool) {
    return memoryState.emotionRecords
      .filter((record) => !isDirtyContent(record.source_message || ''))
      .slice(-limit)
  }
  const result = await pool.query(
    `
      SELECT id, user_id, animal_id, primary_emotion, sub_emotions, intensity,
        valence, arousal, trend, risk_level, recommended_animal_id,
        intervention_plan, source_message, created_at
      FROM emotion_records
      WHERE user_id = $1
      ORDER BY created_at ASC, id ASC
      LIMIT $2
    `,
    [userId, limit],
  )
  return result.rows
    .map(normalizeEmotionRecord)
    .filter((record) => !isDirtyContent(record.source_message || ''))
}

export async function saveEmotionRecord(userId = currentUserId, record) {
  if (!pool) {
    const nextRecord = { id: memoryState.emotionRecords.length + 1, user_id: userId, ...record, timestamp: toTimestamp(new Date()) }
    memoryState.emotionRecords.push(nextRecord)
    return nextRecord
  }
  const result = await pool.query(
    `
      INSERT INTO emotion_records (
        user_id, animal_id, primary_emotion, sub_emotions, intensity, valence,
        arousal, trend, risk_level, recommended_animal_id, intervention_plan, source_message
      )
      VALUES ($1,$2,$3,$4::jsonb,$5,$6,$7,$8,$9,$10,$11::jsonb,$12)
      RETURNING *
    `,
    [
      userId,
      record.animal_id,
      record.primary_emotion,
      JSON.stringify(record.sub_emotions ?? []),
      record.intensity,
      record.valence,
      record.arousal,
      record.trend,
      record.risk_level,
      record.recommended_animal_id,
      JSON.stringify(record.intervention_plan ?? {}),
      record.source_message,
    ],
  )
  return normalizeEmotionRecord(result.rows[0])
}

export async function saveChatAnalytics(userId = currentUserId, analytics) {
  if (!pool) {
    const entry = { id: memoryState.analytics.length + 1, user_id: userId, ...analytics }
    memoryState.analytics.push(entry)
    return entry
  }
  const result = await pool.query(
    `
      INSERT INTO chat_analytics (
        user_id, animal_id, emotion, safety_level, conversation_mode, memory_hits, reply_mode
      )
      VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7)
      RETURNING id
    `,
    [
      userId,
      analytics.animal_id,
      analytics.emotion,
      analytics.safety_level,
      analytics.conversation_mode,
      JSON.stringify(analytics.memory_hits ?? []),
      analytics.reply_mode,
    ],
  )
  return result.rows[0]
}

export async function upsertUserMemories(userId = currentUserId, memories = []) {
  const validMemories = sanitizeMemories(memories)
  if (validMemories.length === 0) return []
  if (!pool) {
    const inserted = validMemories.map((memory, index) => ({
      id: memoryState.memories.length + index + 1,
      user_id: userId,
      animal_id: memory.animal_id ?? null,
      memory_type: memory.memory_type,
      content: memory.content,
      confidence: memory.confidence ?? 0.6,
      source_message: memory.source_message ?? '',
    }))
    memoryState.memories.push(...inserted)
    return inserted
  }
  const saved = []
  for (const memory of validMemories) {
    const result = await pool.query(
      `
        INSERT INTO user_memories (user_id, animal_id, memory_type, content, confidence, source_message)
        VALUES ($1,$2,$3,$4,$5,$6)
        RETURNING id, user_id, animal_id, memory_type, content, confidence, source_message
      `,
      [
        userId,
        memory.animal_id ?? null,
        memory.memory_type,
        memory.content,
        memory.confidence ?? 0.6,
        memory.source_message ?? '',
      ],
    )
    saved.push(normalizeMemoryRow(result.rows[0]))
  }
  return saved
}

export async function getEmotionDashboard(userId = currentUserId) {
  return buildEmotionDashboard(await getEmotionRecords(userId, 30))
}

export async function getEmotionProfileSummary(userId = currentUserId) {
  return buildEmotionProfile(await getEmotionRecords(userId, 30))
}

function buildMilestoneState(growth) {
  return milestoneCatalog.map((item) => ({
    ...item,
    reached: growth.streak_days >= item.threshold,
    claimed: (growth.claimed_milestones ?? []).includes(item.key),
  }))
}

function buildTasksState(growth) {
  return Object.entries(growth.tasks ?? {}).map(([id, completed]) => ({ id, completed }))
}

export async function getBootstrap(userId = defaultUser.user_id, selectedAnimalId = defaultUser.preferred_animal) {
  if (!pool) {
    const growth = getUserGrowth(selectedAnimalId)
    const selectedAnimalProfile = buildAnimalProfile(selectedAnimalId, growth)
    const messages = sanitizeMessages(memoryState.messages)
    const memories = sanitizeMemories(
      memoryState.memories.filter(
        (memory) => memory.user_id === userId && (!memory.animal_id || memory.animal_id === selectedAnimalId),
      ),
    )
    return {
      user: { ...memoryState.user, password: undefined },
      growth,
      growthSummary: buildGrowthSummary(growth),
      home: buildHomeState(memoryState.home),
      messages,
      memories,
      emotionDashboard: buildEmotionDashboard(
        memoryState.emotionRecords.filter((record) => !isDirtyContent(record.source_message || '')),
      ),
      animals: memoryState.animals.map((animal) => buildAnimalProfile(animal.animal_id, getUserGrowth(animal.animal_id))),
      backendMode: 'memory',
      history: buildHistoryFromMessages(messages),
      milestones: buildMilestoneState(growth),
      taskStatus: buildTasksState(growth),
      homeThemes,
      selectedAnimalProfile,
    }
  }

  const [animalsList, userRes, growth, messagesRes, memories, emotionDashboard, home] = await Promise.all([
    getAnimalsFromDb(),
    pool.query(
      `
        SELECT id, email, name, age, avatar, preferred_animal, emotional_profile,
          subscription_status, login_provider, streak_days, coins
        FROM users WHERE id = $1
      `,
      [userId],
    ),
    getGrowthForAnimal(userId, selectedAnimalId),
    pool.query(
      `
        SELECT id, animal_id AS "animalId", role, message AS text, emotion, created_at
        FROM conversations
        WHERE user_id = $1
        ORDER BY created_at ASC, id ASC
      `,
      [userId],
    ),
    getUserMemories(userId, selectedAnimalId),
    getEmotionDashboard(userId),
    getHomeForUser(userId),
  ])

  const messages = sanitizeMessages(
    messagesRes.rows.map((row) => ({ ...row, timestamp: toTimestamp(row.created_at) })),
  )
  const animals = animalsList.map((animal) => {
    const currentGrowth = animal.animal_id === selectedAnimalId ? growth : defaultGrowth
    return buildAnimalProfile(animal.animal_id, currentGrowth)
  })

  return {
    user: normalizeUserRow(userRes.rows[0]),
    growth,
    growthSummary: buildGrowthSummary(growth),
    home: buildHomeState(home),
    messages,
    memories: sanitizeMemories(memories),
    emotionDashboard,
    animals,
    backendMode: 'postgres',
    history: buildHistoryFromMessages(messages),
    milestones: buildMilestoneState(growth),
    taskStatus: buildTasksState(growth),
    homeThemes,
    selectedAnimalProfile: buildAnimalProfile(selectedAnimalId, growth),
  }
}

async function persistGrowth(userId, animalId, growth) {
  if (!pool) {
    memoryState.growthByAnimal[animalId] = growth
    return
  }
  await pool.query(
    `
      UPDATE pet_growth
      SET level = $3, exp = $4, affection = $5, checked_in = $6, streak_days = $7,
        route_key = $8, habitat_score = $9, tasks = $10::jsonb,
        unlocked_rewards = $11::jsonb, claimed_milestones = $12::jsonb, updated_at = NOW()
      WHERE user_id = $1 AND animal_id = $2
    `,
    [
      userId,
      animalId,
      getLevel(growth.exp),
      growth.exp,
      growth.affection,
      growth.checkedIn,
      growth.streak_days,
      growth.route_key,
      growth.habitat_score,
      JSON.stringify(growth.tasks),
      JSON.stringify(growth.unlocked_rewards ?? []),
      JSON.stringify(growth.claimed_milestones ?? []),
    ],
  )
}

async function persistHome(userId, home) {
  if (!pool) {
    memoryState.home = home
    return
  }
  await pool.query(
    `
      UPDATE home_worlds
      SET theme_id = $2, comfort_score = $3, coins_spent = $4, unlocked_scenes = $5::jsonb,
        inventory = $6::jsonb, placed_items = $7::jsonb, visitor_mood = $8, updated_at = NOW()
      WHERE user_id = $1
    `,
    [
      userId,
      home.theme_id,
      home.comfort_score,
      home.coins_spent,
      JSON.stringify(home.unlocked_scenes),
      JSON.stringify(home.inventory),
      JSON.stringify(home.placed_items),
      home.visitor_mood,
    ],
  )
}

async function persistUserCoins(userId, coins, streakDays) {
  if (!pool) {
    memoryState.user.coins = coins
    memoryState.user.streak = streakDays
    return
  }
  await pool.query('UPDATE users SET coins = $2, streak_days = $3 WHERE id = $1', [userId, coins, streakDays])
}

export async function saveChatTurn({ userId = defaultUser.user_id, animalId, userText, emotion, assistantText }) {
  if (!pool) {
    const timestamp = toTimestamp(new Date())
    memoryState.messages.push({ id: memoryState.messages.length + 1, animalId, role: 'user', text: userText, emotion, timestamp })
    memoryState.messages.push({ id: memoryState.messages.length + 1, animalId, role: 'animal', text: assistantText, emotion, timestamp })
    const currentGrowth = getUserGrowth(animalId)
    const updated = applyGrowthRewards(currentGrowth, emotion, 'chat')
    memoryState.growthByAnimal[animalId] = {
      ...updated.growth,
      streak_days: currentGrowth.streak_days,
      route_key: currentGrowth.route_key,
      unlocked_rewards: currentGrowth.unlocked_rewards,
      claimed_milestones: currentGrowth.claimed_milestones,
    }
    memoryState.user.coins += updated.reward.coins
    return getBootstrap(userId, animalId)
  }

  await pool.query(
    `
      INSERT INTO conversations (user_id, animal_id, role, message, emotion)
      VALUES ($1,$2,'user',$3,$4), ($1,$2,'animal',$5,$4)
    `,
    [userId, animalId, userText, emotion, assistantText],
  )
  const currentGrowth = await getGrowthForAnimal(userId, animalId)
  const updated = applyGrowthRewards(currentGrowth, emotion, 'chat')
  const nextGrowth = { ...currentGrowth, ...updated.growth }
  const userSession = await pool.query('SELECT coins, streak_days FROM users WHERE id = $1', [userId])
  await persistGrowth(userId, animalId, nextGrowth)
  await persistUserCoins(userId, userSession.rows[0].coins + updated.reward.coins, userSession.rows[0].streak_days)
  return getBootstrap(userId, animalId)
}

export async function applyCheckIn(userId = defaultUser.user_id, animalId = defaultUser.preferred_animal) {
  const currentGrowth = pool ? await getGrowthForAnimal(userId, animalId) : getUserGrowth(animalId)
  if (currentGrowth.checkedIn) return getBootstrap(userId, animalId)

  const updated = applyGrowthRewards(currentGrowth, 'calm', 'checkin')
  const nextGrowth = { ...currentGrowth, ...updated.growth, checkedIn: true, streak_days: currentGrowth.streak_days + 1 }

  if (!pool) {
    memoryState.growthByAnimal[animalId] = nextGrowth
    memoryState.user.coins += updated.reward.coins
    memoryState.user.streak = nextGrowth.streak_days
    return getBootstrap(userId, animalId)
  }

  const userRes = await pool.query('SELECT coins FROM users WHERE id = $1', [userId])
  await persistGrowth(userId, animalId, nextGrowth)
  await persistUserCoins(userId, userRes.rows[0].coins + updated.reward.coins, nextGrowth.streak_days)
  return getBootstrap(userId, animalId)
}

export async function purchaseHomeFurniture(userId = currentUserId, animalId, itemId) {
  const home = pool ? await getHomeForUser(userId) : memoryState.home
  const user = pool ? normalizeUserRow((await pool.query('SELECT * FROM users WHERE id = $1', [userId])).rows[0]) : memoryState.user
  const growth = pool ? await getGrowthForAnimal(userId, animalId) : getUserGrowth(animalId)
  const { nextHome, nextCoins } = purchaseFurniture(home, user, itemId)
  const updated = applyGrowthRewards(growth, 'calm', 'home')
  const nextGrowth = { ...growth, ...updated.growth }

  await persistHome(userId, nextHome)
  await persistGrowth(userId, animalId, nextGrowth)
  await persistUserCoins(userId, nextCoins, user.streak ?? growth.streak_days)
  return getBootstrap(userId, animalId)
}

export async function placeHomeFurniture(userId = currentUserId, animalId, itemId, zone) {
  const home = pool ? await getHomeForUser(userId) : memoryState.home
  const nextHome = placeFurniture(home, itemId, zone)
  await persistHome(userId, nextHome)
  return getBootstrap(userId, animalId)
}

export async function switchHomeThemeForUser(userId = currentUserId, animalId, themeId) {
  const home = pool ? await getHomeForUser(userId) : memoryState.home
  const growth = pool ? await getGrowthForAnimal(userId, animalId) : getUserGrowth(animalId)
  const nextHome = switchHomeTheme(home, growth, themeId)
  await persistHome(userId, nextHome)
  return getBootstrap(userId, animalId)
}

export async function claimGrowthMilestone(userId = currentUserId, animalId, milestoneKey) {
  const growth = pool ? await getGrowthForAnimal(userId, animalId) : getUserGrowth(animalId)
  const home = pool ? await getHomeForUser(userId) : memoryState.home
  const user = pool ? normalizeUserRow((await pool.query('SELECT * FROM users WHERE id = $1', [userId])).rows[0]) : memoryState.user
  const result = claimMilestoneReward(growth, user, home, milestoneKey)
  await persistGrowth(userId, animalId, result.growth)
  await persistHome(userId, result.home)
  await persistUserCoins(userId, result.user.coins, user.streak ?? growth.streak_days)
  return getBootstrap(userId, animalId)
}

export async function registerUser(userInput) {
  const nextUser = { ...defaultUser, ...userInput, user_id: `user-${Date.now()}`, login_provider: userInput.login_provider || 'email' }
  if (!pool) {
    memoryState.user = nextUser
    currentUserId = nextUser.user_id
    memoryState.growthByAnimal = Object.fromEntries(seedAnimals.map((animal) => [animal.animal_id, { ...structuredClone(defaultGrowth), route_key: animal.growth_route.key }]))
    memoryState.home = structuredClone(defaultHome)
    memoryState.messages = [...defaultMessages]
    memoryState.memories = []
    memoryState.emotionRecords = []
    return getBootstrap(nextUser.user_id, nextUser.preferred_animal)
  }

  await pool.query(
    `
      INSERT INTO users (
        id, email, password, name, age, avatar, preferred_animal,
        emotional_profile, subscription_status, login_provider, streak_days, coins
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
    `,
    [
      nextUser.user_id,
      nextUser.email,
      nextUser.password,
      nextUser.name,
      nextUser.age,
      nextUser.avatar,
      nextUser.preferred_animal,
      nextUser.emotional_profile,
      nextUser.subscription_status,
      nextUser.login_provider,
      nextUser.streak,
      nextUser.coins,
    ],
  )

  for (const animal of seedAnimals) {
    await pool.query(
      `
        INSERT INTO pet_growth (
          user_id, animal_id, level, exp, affection, checked_in, streak_days, route_key,
          habitat_score, tasks, unlocked_rewards, claimed_milestones
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11::jsonb,$12::jsonb)
      `,
      [
        nextUser.user_id,
        animal.animal_id,
        getLevel(defaultGrowth.exp),
        defaultGrowth.exp,
        defaultGrowth.affection,
        defaultGrowth.checkedIn,
        defaultGrowth.streak_days,
        animal.growth_route.key,
        defaultGrowth.habitat_score,
        JSON.stringify(defaultGrowth.tasks),
        JSON.stringify(defaultGrowth.unlocked_rewards),
        JSON.stringify(defaultGrowth.claimed_milestones),
      ],
    )
  }

  await pool.query(
    `
      INSERT INTO home_worlds (
        user_id, theme_id, comfort_score, coins_spent, unlocked_scenes, inventory, placed_items, visitor_mood
      )
      VALUES ($1,$2,$3,$4,$5::jsonb,$6::jsonb,$7::jsonb,$8)
    `,
    [
      nextUser.user_id,
      defaultHome.theme_id,
      defaultHome.comfort_score,
      defaultHome.coins_spent,
      JSON.stringify(defaultHome.unlocked_scenes),
      JSON.stringify(defaultHome.inventory),
      JSON.stringify(defaultHome.placed_items),
      defaultHome.visitor_mood,
    ],
  )

  currentUserId = nextUser.user_id
  return getBootstrap(nextUser.user_id, nextUser.preferred_animal)
}

export async function loginUser({ email, password, provider }) {
  if (!pool) {
    if (provider === 'email' && (email !== memoryState.user.email || password !== memoryState.user.password)) {
      throw new Error('邮箱或密码不正确。')
    }
    if (provider !== 'email') memoryState.user.login_provider = provider
    currentUserId = memoryState.user.user_id
    return getBootstrap(memoryState.user.user_id, memoryState.user.preferred_animal)
  }

  if (provider !== 'email') {
    const result = await pool.query('SELECT id, preferred_animal FROM users ORDER BY created_at ASC LIMIT 1')
    currentUserId = result.rows[0].id
    return getBootstrap(result.rows[0].id, result.rows[0].preferred_animal)
  }

  const result = await pool.query('SELECT id, password, preferred_animal FROM users WHERE email = $1 LIMIT 1', [email])
  const user = result.rows[0]
  if (!user || user.password !== password) throw new Error('邮箱或密码不正确。')
  currentUserId = user.id
  return getBootstrap(user.id, user.preferred_animal)
}

export async function updateUserProfile(userId = defaultUser.user_id, payload) {
  if (!pool) {
    memoryState.user = { ...memoryState.user, ...payload }
    currentUserId = memoryState.user.user_id
    return getBootstrap(memoryState.user.user_id, memoryState.user.preferred_animal)
  }
  await pool.query(
    `
      UPDATE users
      SET name = $2, age = $3, avatar = $4, preferred_animal = $5,
        emotional_profile = $6, subscription_status = $7
      WHERE id = $1
    `,
    [userId, payload.name, payload.age, payload.avatar, payload.preferred_animal, payload.emotional_profile, payload.subscription_status],
  )
  return getBootstrap(userId, payload.preferred_animal)
}

export async function getAnimalForPrompt(animalId, userId = currentUserId) {
  const session = await getBootstrap(userId, animalId)
  return session.selectedAnimalProfile || buildAnimalProfile(animalId, session.growth)
}

export function getFallbackAnimalById(animalId) {
  return getAnimalById(animalId)
}
