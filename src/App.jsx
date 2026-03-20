import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import {
  animals as seedAnimals,
  buildAnimalProfile,
  buildGrowthSummary,
  defaultGrowth,
  defaultUser,
} from '../shared/mvpData.js'
import { CharacterSprite } from './assets/characterPack.jsx'
import { getAnimalPortrait, hasAnimalPortrait } from './assets/animalPortraits.js'

const STORAGE_KEY = 'xinlingdao-app-state-v3'
const IS_NATIVE_RUNTIME =
  typeof window !== 'undefined' &&
  typeof window.Capacitor?.getPlatform === 'function' &&
  window.Capacitor.getPlatform() !== 'web'
const WEB_API_BASE = import.meta.env.VITE_API_BASE_URL?.trim()
const NATIVE_API_BASE = import.meta.env.VITE_NATIVE_API_BASE_URL?.trim()
const DEBUG_NATIVE_API_BASE = 'http://127.0.0.1:8787/api'
const RESOLVED_NATIVE_API_BASE =
  NATIVE_API_BASE || (IS_NATIVE_RUNTIME && import.meta.env.DEV ? DEBUG_NATIVE_API_BASE : '')
const API_BASE = WEB_API_BASE || (IS_NATIVE_RUNTIME ? RESOLVED_NATIVE_API_BASE : '/api')

const TABS = [
  { id: 'home', label: '首页' },
  { id: 'chat', label: '聊天' },
  { id: 'growth', label: '成长' },
  { id: 'animals', label: '动物' },
  { id: 'profile', label: '我的' },
]

const animalCopy = {
  panda: {
    name: '糯糯',
    title: '治愈熊猫',
    species: '熊猫',
    description: '温柔、耐心，适合在低落、疲惫和想被接住的时候陪你。',
    specialty: '适合难过、疲惫、需要安全感的时候',
    routeLabel: '治愈',
    routeFullLabel: '治愈路线',
    heroTagline: '慢一点也没关系，我会陪你稳下来。',
    welcome: '欢迎回来。今天如果有点累，也可以先安静地待在我这里。',
    quickInputs: ['我今天有点难过', '我好累，想休息一下', '你可以先陪我待一会吗'],
    homeQuickInputs: ['难过', '疲惫', '孤独'],
    replyMap: {
      sadness: '我在，先慢一点说也没关系。',
      anxiety: '先别急着把自己拉起来，我们一步一步来。',
      loneliness: '你不是一个人在撑，我会在这里接着你。',
      joy: '这份开心很值得被记住，我们多停留一会儿。',
      anger: '先把委屈和生气说出来，我会先接住你。',
      fatigue: '累了就先靠一会儿，休息不是退步。',
      calm: '我在听，你不用急着把话讲完整。',
    },
  },
  dog: {
    name: '阿丘',
    title: '陪伴小狗',
    species: '小狗',
    description: '热情、可靠，适合想打起精神、重启行动的时候。',
    specialty: '适合想打气、建立行动力的时候',
    routeLabel: '行动',
    routeFullLabel: '行动路线',
    heroTagline: '先动起来一点点，我陪你把节奏接回来。',
    welcome: '我到了。今天想先聊聊卡点，还是先做一个最小动作？',
    quickInputs: ['我今天拖延了很多', '我想重启一下状态', '你陪我做第一步吧'],
    homeQuickInputs: ['没动力', '想行动', '需要打气'],
    replyMap: {
      sadness: '不开心也没关系，我先陪着你，然后再往前走一点。',
      anxiety: '先别被事情追着跑，我们只做眼前第一步。',
      loneliness: '今天我陪着你，不让你一个人顶着。',
      joy: '太好了，这股劲头很值得继续保持。',
      anger: '先把火气说出来，再把注意力收回到你能做的事上。',
      fatigue: '累了就先把目标缩小，我陪你做最小那一步。',
      calm: '说吧，我会站在你这边，陪你把事理顺。',
    },
  },
  owl: {
    name: '知更',
    title: '智慧猫头鹰',
    species: '猫头鹰',
    description: '冷静、清晰，适合整理情绪、计划和学习问题。',
    specialty: '适合复盘、计划、理清思路的时候',
    routeLabel: '规划',
    routeFullLabel: '规划路线',
    heroTagline: '把问题拆开，你会比现在更清楚下一步。',
    welcome: '我在。你把问题说给我听，我们一起拆开来看。',
    quickInputs: ['我最近有点乱', '帮我梳理一下思路', '我需要做个计划'],
    homeQuickInputs: ['理清思路', '做计划', '复盘'],
    replyMap: {
      sadness: '先别急着评价自己，我们先看发生了什么。',
      anxiety: '焦虑往往来自不确定，我们先分清可控和不可控。',
      loneliness: '孤独感是真实的，但它不等于你没有连接。',
      joy: '这是一个值得复盘的高光时刻，我们把它留住。',
      anger: '生气通常说明某条边界被碰到了，我们先定位问题。',
      fatigue: '疲惫不是失败，是资源不足。先补能量再做判断。',
      calm: '你说，我来帮你把问题理出层次。',
    },
  },
  fox: {
    name: '星野',
    title: '灵感狐狸',
    species: '狐狸',
    description: '细腻、聪明，擅长关系话题和情绪理解。',
    specialty: '适合关系沟通、自我理解的时候',
    routeLabel: '洞察',
    routeFullLabel: '洞察路线',
    heroTagline: '把心里的复杂感觉说出来，它会慢慢变得清楚。',
    welcome: '我在。你可以把那些不太好说清的感觉慢慢讲给我听。',
    quickInputs: ['我有点想不明白自己', '我想聊聊关系里的事', '帮我看清这件事'],
    homeQuickInputs: ['关系', '自我理解', '需要共情'],
    replyMap: {
      sadness: '我猜这份难过里，不只是一种情绪。',
      anxiety: '你担心的，也许不只是结果，还有失去掌控感。',
      loneliness: '想被看见又怕打扰别人，这种感觉我懂。',
      joy: '这说明你正在靠近真正喜欢的生活。',
      anger: '生气有时是在提醒你，某件事已经越界了。',
      fatigue: '也许不是你不够努力，而是太久没有被照顾。',
      calm: '讲给我听，我会站在你的感受这一边。',
    },
  },
  tiger: {
    name: '岚牙',
    title: '勇气老虎',
    species: '老虎',
    description: '坚定、有力，适合在犹豫、退缩和卡住的时候陪你突破。',
    specialty: '适合做决定、建立边界、重启勇气的时候',
    routeLabel: '勇气',
    routeFullLabel: '勇气路线',
    heroTagline: '你不用一下子变强，我先陪你把底气找回来。',
    welcome: '我在。我们先把真正卡住你的那一点找出来。',
    quickInputs: ['我不敢做决定', '我最近有点退缩', '你帮我撑一下'],
    homeQuickInputs: ['想鼓起勇气', '做决定', '建立边界'],
    replyMap: {
      sadness: '先把头抬起来一点，你不是只能被情绪推着走的人。',
      anxiety: '怕是正常的，但我们可以先站稳，再迈出一步。',
      loneliness: '你不需要一个人硬扛，我会站在你身后。',
      joy: '这就是你的力量感，记住它是你自己挣来的。',
      anger: '如果边界被踩到了，我们就先把边界说清楚。',
      fatigue: '真正的强大不是硬撑，是知道什么时候先蓄力。',
      calm: '说吧，我们把卡点找出来。',
    },
  },
  cat: {
    name: '绒球',
    title: '松弛猫咪',
    species: '猫咪',
    description: '放松、细腻，适合过载、烦躁和想静一静的时候。',
    specialty: '适合减压、降噪、恢复感官的时候',
    routeLabel: '松弛',
    routeFullLabel: '松弛路线',
    heroTagline: '世界先小一点，你再慢慢把自己放回来。',
    welcome: '今天如果很吵，我们就先一起把世界的音量调低一点。',
    quickInputs: ['我想先安静一下', '我有点过载', '陪我放松一会儿'],
    homeQuickInputs: ['过载', '想放松', '想安静'],
    replyMap: {
      sadness: '先不用振作，允许自己缩进柔软的地方待一会儿。',
      anxiety: '我们先把世界的音量调低一点，好吗。',
      loneliness: '我可以安静地陪着你，不一定非要一直说话。',
      joy: '这份小确幸像晒到的太阳，值得多停留一会儿。',
      anger: '先离让你烦躁的东西远一点，给自己留出呼吸位。',
      fatigue: '累的时候就像猫一样，理直气壮地休息。',
      calm: '今天想聊聊天，还是只想安静待着？',
    },
  },
  rabbit: {
    name: '跳跳',
    title: '元气兔子',
    species: '兔子',
    description: '轻盈、乐观，适合低能量、没兴致时帮你提一提亮度。',
    specialty: '适合低能量、找回兴趣、重新启动的时候',
    routeLabel: '元气',
    routeFullLabel: '元气路线',
    heroTagline: '不用一下子恢复满格，我们先跳出小小一步。',
    welcome: '我来啦。今天想从最轻的一小步开始吗？',
    quickInputs: ['我最近提不起劲', '我想找回一点兴趣', '陪我迈一小步'],
    homeQuickInputs: ['没精神', '想变轻一点', '重新启动'],
    replyMap: {
      sadness: '难过的时候也可以只做一件很小的事，我陪你跳第一步。',
      anxiety: '先别看那么远，我们先看脚边这一格。',
      loneliness: '我会陪你把空空的感觉一点点填回来。',
      joy: '这就是今天的闪光点，值得跳一下庆祝。',
      anger: '先把情绪落地，再决定下一步往哪里跳。',
      fatigue: '没电的时候就先充一点，不用一下子满格。',
      calm: '来，今天挑一件最轻的小事开始。',
    },
  },
  dolphin: {
    name: '澜澜',
    title: '治愈海豚',
    species: '海豚',
    description: '明亮、流动，适合焦虑、高压和情绪起伏大的时候稳定节律。',
    specialty: '适合高压、焦虑、需要回稳的时候',
    routeLabel: '节律',
    routeFullLabel: '节律路线',
    heroTagline: '跟着呼吸回到身体里，节奏会一点点稳下来。',
    welcome: '先别急着解决一切，我们先把呼吸和节奏找回来。',
    quickInputs: ['我现在有点焦虑', '带我慢下来', '我想先稳住自己'],
    homeQuickInputs: ['焦虑', '高压', '想慢下来'],
    replyMap: {
      sadness: '像海浪一样，一次只回到岸边一点点就够了。',
      anxiety: '跟着我慢一拍，吸气、停一下，再慢慢呼出。',
      loneliness: '海面很大，但我会陪你一起漂着，不让你失重。',
      joy: '这份轻快很适合多停一会儿，让它在心里扩散开。',
      anger: '先把冲出去的力气导开，我们回到呼吸再决定。',
      fatigue: '你可能不是懒，是节奏已经乱了，我们先慢下来。',
      calm: '现在更需要聊天，还是更需要和我一起慢下来？',
    },
  },
}

const relationLabels = {
  stranger: '初识',
  familiar: '熟悉',
  bonded: '依赖',
  partner: '伙伴',
  spirit: '灵兽',
}

const stageLabels = {
  cub: '幼年',
  growth: '成长',
  mature: '成熟',
  partner: '伙伴',
  spirit: '灵兽',
}

const emotionLabels = {
  joy: '开心',
  sadness: '难过',
  anxiety: '焦虑',
  loneliness: '孤独',
  anger: '生气',
  fatigue: '疲惫',
  calm: '平静',
  overwhelm: '崩溃',
}

const milestoneConfig = [
  { key: 'bond_3', label: '陪伴 3 天', threshold: 3, rewardCoins: 50 },
  { key: 'bond_7', label: '陪伴 7 天', threshold: 7, rewardCoins: 120 },
  { key: 'bond_15', label: '陪伴 15 天', threshold: 15, rewardCoins: 220 },
]

function cnUserName() {
  return '海盐'
}

function localizeAnimal(animal) {
  const copy = animalCopy[animal.animal_id] || {}
  return {
    ...animal,
    name: copy.name || animal.name,
    title: copy.title || animal.title,
    species: copy.species || animal.species,
    specialty: copy.specialty || animal.specialty,
    personality: copy.description || animal.personality,
    abilities: copy.abilities || animal.abilities,
    heroTagline: copy.heroTagline || '',
    quickInputs: copy.quickInputs || [],
    homeQuickInputs: copy.homeQuickInputs || [],
    replyMap: copy.replyMap || {},
    growth_route: {
      ...(animal.growth_route || {}),
      label: copy.routeFullLabel || animal.growth_route?.label || '成长路线',
    },
    relationship_status: animal.relationship_status
      ? {
          ...animal.relationship_status,
          label: relationLabels[animal.relationship_status.key] || animal.relationship_status.label,
        }
      : animal.relationship_status,
    current_stage: animal.current_stage
      ? {
          ...animal.current_stage,
          name: stageLabels[animal.current_stage.key] || animal.current_stage.name,
        }
      : animal.current_stage,
  }
}

function buildWelcomeMessage(animalId) {
  return {
    id: `welcome-${animalId}`,
    animalId,
    role: 'animal',
    emotion: 'calm',
    text: animalCopy[animalId]?.welcome || '欢迎回来，我会一直在这里。',
    timestamp: formatTime(new Date()),
  }
}

function buildInitialState() {
  const growthByAnimal = Object.fromEntries(
    seedAnimals.map((animal) => [
      animal.animal_id,
      {
        ...structuredClone(defaultGrowth),
        route_key: animal.growth_route.key,
        tasks: { ...defaultGrowth.tasks },
      },
    ]),
  )

  const messagesByAnimal = Object.fromEntries(
    seedAnimals.map((animal) => [animal.animal_id, [buildWelcomeMessage(animal.animal_id)]]),
  )

  return {
    user: {
      ...defaultUser,
      name: cnUserName(),
      avatar: '海',
      preferred_animal: 'panda',
    },
    selectedAnimalId: 'panda',
    growthByAnimal,
    messagesByAnimal,
    emotionTimeline: [],
    lastReward: null,
    activeTab: 'home',
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return buildInitialState()
    const parsed = JSON.parse(raw)
    const base = buildInitialState()
    return {
      ...base,
      ...parsed,
      user: { ...base.user, ...parsed.user, name: parsed.user?.name || cnUserName() },
      growthByAnimal: { ...base.growthByAnimal, ...(parsed.growthByAnimal || {}) },
      messagesByAnimal: { ...base.messagesByAnimal, ...(parsed.messagesByAnimal || {}) },
      emotionTimeline: parsed.emotionTimeline || [],
      activeTab: 'home',
    }
  } catch {
    return buildInitialState()
  }
}

function saveState(state) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      user: state.user,
      selectedAnimalId: state.selectedAnimalId,
      growthByAnimal: state.growthByAnimal,
      messagesByAnimal: state.messagesByAnimal,
      emotionTimeline: state.emotionTimeline,
      lastReward: state.lastReward,
    }),
  )
}

async function requestJson(path, init = {}, { timeoutMs = 15000 } = {}) {
  if (!API_BASE) {
    const error = new Error('未配置可用的陪伴服务地址，请检查环境变量。')
    error.code = 'API_BASE_MISSING'
    throw error
  }

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)
  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(init.headers || {}),
      },
      signal: controller.signal,
      ...init,
    })
  } finally {
    window.clearTimeout(timer)
  }

  if (!response.ok) {
    const raw = await response.text()
    let payload = null

    try {
      payload = raw ? JSON.parse(raw) : null
    } catch {
      payload = null
    }

    const error = new Error(
      payload?.error || payload?.details || raw || `Request failed: ${response.status}`,
    )
    error.code = payload?.code
    error.status = response.status
    error.retryable = payload?.retryable ?? response.status >= 500
    throw error
  }

  return response.json()
}

function formatRequestError(error) {
  if (error?.code === 'API_BASE_MISSING') {
    return '当前应用还没有配置正式的陪伴服务地址。'
  }
  if (error?.code === 'AI_PROVIDER_UNAVAILABLE') {
    return 'AI 陪伴服务暂时不可用，请稍后重试。'
  }
  if (error?.code === 'AI_RESPONSE_INVALID') {
    return 'AI 回复暂时不稳定，请重新发送一次。'
  }
  if (error?.name === 'AbortError') {
    return '请求超时了，请检查网络后重试。'
  }
  if (error?.message?.includes('Failed to fetch')) {
    return '当前无法连接陪伴服务，请确认后端已启动。'
  }
  return error?.message || '请求失败，请稍后重试。'
}

function formatTime(dateLike) {
  const date = dateLike instanceof Date ? dateLike : new Date(dateLike)
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

function groupMessagesByAnimal(messages = []) {
  const grouped = {}
  for (const message of messages) {
    const animalId = message.animalId || message.animal_id
    if (!animalId) continue
    if (!grouped[animalId]) grouped[animalId] = []
    grouped[animalId].push({
      ...message,
      animalId,
      timestamp: message.timestamp || formatTime(new Date()),
    })
  }
  return grouped
}

function hydrateSessionState(currentState, session, selectedAnimalId) {
  const nextAnimalId =
    selectedAnimalId || session.selectedAnimalProfile?.animal_id || currentState.selectedAnimalId
  const mergedMessages = {
    ...currentState.messagesByAnimal,
    ...groupMessagesByAnimal(session.messages || []),
  }

  const nextTimeline = (session.emotionDashboard?.timeline || []).map((item) => ({
    id: item.id || `emotion-${item.timestamp || Date.now()}`,
    animalId: nextAnimalId,
    emotion: item.emotion || item.primary_emotion || 'calm',
    intensity: Number(item.intensity || 0),
    timestamp: item.timestamp || formatTime(new Date()),
  }))

  return {
    ...currentState,
    user: {
      ...currentState.user,
      ...session.user,
      name: currentState.user.name || session.user?.name || cnUserName(),
    },
    selectedAnimalId: nextAnimalId,
    growthByAnimal: {
      ...currentState.growthByAnimal,
      ...(session.growth ? { [nextAnimalId]: session.growth } : {}),
    },
    messagesByAnimal: mergedMessages,
    emotionTimeline: nextTimeline.length ? nextTimeline : currentState.emotionTimeline,
  }
}

function detectEmotion(text) {
  const normalized = text.trim()
  if (/(难过|伤心|委屈|想哭|低落)/.test(normalized)) return 'sadness'
  if (/(焦虑|紧张|压力|担心|害怕)/.test(normalized)) return 'anxiety'
  if (/(孤独|一个人|没人|寂寞|想陪)/.test(normalized)) return 'loneliness'
  if (/(开心|高兴|幸福|顺利|喜欢)/.test(normalized)) return 'joy'
  if (/(生气|愤怒|火大|讨厌|崩了)/.test(normalized)) return 'anger'
  if (/(累|疲惫|没力气|困|撑不住)/.test(normalized)) return 'fatigue'
  if (/(崩溃|活不下去|绝望)/.test(normalized)) return 'overwhelm'
  return 'calm'
}

function buildEmotionDashboard(records) {
  if (!records.length) {
    return {
      profile: {
        dominantEmotion: 'calm',
        averageIntensity: 0,
        trend: 'stable',
      },
      latest: null,
      timeline: [],
    }
  }

  const recent = records.slice(-7)
  const counts = new Map()
  let total = 0
  recent.forEach((record) => {
    counts.set(record.emotion, (counts.get(record.emotion) || 0) + 1)
    total += record.intensity
  })

  const dominantEmotion = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || 'calm'
  const latest = recent.at(-1)
  const previous = recent.at(-2)
  let trend = 'stable'
  if (previous) {
    if (latest.intensity > previous.intensity + 10) trend = 'upward'
    if (latest.intensity + 10 < previous.intensity) trend = 'downward'
  }

  return {
    profile: {
      dominantEmotion,
      averageIntensity: Math.round(total / recent.length),
      trend,
    },
    latest,
    timeline: recent,
  }
}

function getMilestonesForGrowth(growth) {
  return milestoneConfig.map((item) => ({
    ...item,
    reached: growth.streak_days >= item.threshold,
    claimed: (growth.claimed_milestones || []).includes(item.key),
  }))
}

function AnimalVisual({ animalId, color, label, variant = 'standing', pose = 'idle', className = '' }) {
  const portrait = getAnimalPortrait(animalId)
  const prototypeClass = `animal-prototype animal-prototype-${variant}`.trim()
  const faceClass = hasAnimalPortrait(animalId)
    ? `animal-face animal-face-plain ${className}`.trim()
    : `animal-face ${className}`.trim()

  return (
    <div className={faceClass} style={{ '--animal-color': color }}>
      <div className={prototypeClass}>
        <span className="animal-prototype-glow" />
        <span className="animal-prototype-floor" />
        {portrait ? (
          <img className="animal-portrait" src={portrait} alt={label} />
        ) : (
          <CharacterSprite animalId={animalId} pose={pose} color={color} label={label} />
        )}
      </div>
    </div>
  )
}

function Card({ eyebrow, title, className = '', children }) {
  return (
    <section className={`card ${className}`.trim()}>
      {eyebrow || title ? (
        <div className="card-head">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          {title ? <h2>{title}</h2> : null}
        </div>
      ) : null}
      {children}
    </section>
  )
}

function HomeTab({
  selectedAnimal,
  growth,
  user,
  emotionDashboard,
  lastReward,
  onStartChat,
  onCheckIn,
  onQuickPrompt,
}) {
  const routeLabel = animalCopy[selectedAnimal.animal_id]?.routeLabel || '成长'
  const relationLabel = relationLabels[selectedAnimal.relationship_status?.key] || '熟悉'
  const latestEmotion = emotionDashboard.latest?.emotion || 'calm'

  return (
    <div className="screen-grid home-screen">
      <section className="hero-card home-hero">
        <div className="hero-card-character hero-card-character-single">
          <div className="hero-character-frame hero-character-frame-plain">
            <div className="hero-character-sprite">
              <AnimalVisual
                animalId={selectedAnimal.animal_id}
                color={selectedAnimal.color}
                label={selectedAnimal.name}
                variant="standing"
                pose="idle"
              />
            </div>
          </div>
          <div className="hero-copy-stack">
            <div className="hero-copy-main">
              <p className="hero-eyebrow eyebrow">{selectedAnimal.title}</p>
              <h1 className="hero-title">{selectedAnimal.name} 正在岛上等你</h1>
            </div>
            <div className="hero-copy-structured-live">
              <p className="hero-copy-line">
                当前处于
                <span className="hero-copy-highlight">{relationLabel}</span>
                关系
              </p>
              <p className="hero-copy-line">
                成长路线是
                <span className="hero-copy-highlight">{routeLabel}</span>
                路线
              </p>
            </div>
            <p className="support-copy">{selectedAnimal.heroTagline}</p>
            <div className="hero-companion-tags">
              <span className="topbar-status">{selectedAnimal.specialty}</span>
            </div>
          </div>
        </div>
        <div className="hero-actions">
          <button className="primary-button full-width" type="button" onClick={onStartChat}>
            开始陪伴
          </button>
          <button className="secondary-button full-width" type="button" onClick={onCheckIn}>
            {growth.checkedIn ? '今日已签到' : '今日签到'}
          </button>
        </div>
      </section>

      <Card eyebrow="一键开聊" title="把此刻最真实的感受交给它" className="full-width-card">
        <div className="quick-actions">
          {selectedAnimal.homeQuickInputs.map((prompt) => (
            <button key={prompt} className="chip-button" type="button" onClick={() => onQuickPrompt(prompt)}>
              {prompt}
            </button>
          ))}
        </div>
      </Card>

      <Card eyebrow="情绪价值" title="今天的情绪画像">
        <div className="metric-grid">
          <div className="stat-pill">
            <span>主情绪</span>
            <strong>{emotionLabels[emotionDashboard.profile.dominantEmotion] || '平静'}</strong>
          </div>
          <div className="stat-pill">
            <span>波动强度</span>
            <strong>{emotionDashboard.profile.averageIntensity || 0}</strong>
          </div>
        </div>
        <p className="support-copy">
          {user.name}，最近最常出现的是
          {emotionLabels[emotionDashboard.profile.dominantEmotion] || '平静'}，当前最新状态偏向
          {emotionLabels[latestEmotion] || '平静'}。
        </p>
      </Card>

      <Card eyebrow="成长反馈" title="今天的陪伴进展">
        <div className="metric-grid">
          <div className="stat-pill">
            <span>等级</span>
            <strong>Lv.{selectedAnimal.growth_level}</strong>
          </div>
          <div className="stat-pill">
            <span>亲密度</span>
            <strong>{growth.affection}</strong>
          </div>
          <div className="stat-pill">
            <span>连续陪伴</span>
            <strong>{growth.streak_days} 天</strong>
          </div>
          <div className="stat-pill">
            <span>金币</span>
            <strong>{user.coins}</strong>
          </div>
        </div>
        {lastReward ? (
          <p className="support-copy">
            最近一次获得：经验 +{lastReward.exp}，亲密度 +{lastReward.affection}
            {lastReward.coins ? `，金币 +${lastReward.coins}` : ''}
          </p>
        ) : (
          <p className="support-copy">今天继续聊一聊，你和 {selectedAnimal.name} 的关系会继续升温。</p>
        )}
      </Card>
    </div>
  )
}

function ChatTab({
  selectedAnimal,
  messages,
  input,
  onInputChange,
  onSend,
  isSending,
  onRetryLastSend,
  chatStatus,
  chatError,
  showQuickPrompts,
  keyboardOffset,
  entryNonce,
}) {
  const endRef = useRef(null)
  const composerRef = useRef(null)
  const textareaRef = useRef(null)
  const shellRef = useRef(null)
  const blurTimerRef = useRef(null)
  const [isComposerActive, setIsComposerActive] = useState(false)
  const hasUserMessages = messages.some((message) => message.role === 'user')

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end', behavior: 'auto' })
  }, [messages.length, isSending, selectedAnimal.animal_id])

  useEffect(() => {
    return () => {
      if (blurTimerRef.current) window.clearTimeout(blurTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!isComposerActive) return
    const keepAlive = () => {
      textareaRef.current?.focus({ preventScroll: true })
      composerRef.current?.scrollIntoView({ block: 'end', behavior: 'auto' })
    }
    window.requestAnimationFrame(keepAlive)
  }, [isComposerActive, messages.length, isSending])

  useEffect(() => {
    if (!isComposerActive) return
    const keepComposerVisible = () => {
      composerRef.current?.scrollIntoView({ block: 'end', behavior: 'auto' })
    }
    window.requestAnimationFrame(keepComposerVisible)
    window.setTimeout(keepComposerVisible, 80)
    window.setTimeout(keepComposerVisible, 180)
  }, [isComposerActive, keyboardOffset])

  useEffect(() => {
    const moveToEntryPosition = () => {
      if (hasUserMessages) {
        composerRef.current?.scrollIntoView({ block: 'end', behavior: 'auto' })
        return
      }
      shellRef.current?.scrollIntoView({ block: 'start', behavior: 'auto' })
      window.scrollTo({ top: 0, behavior: 'auto' })
    }

    window.requestAnimationFrame(moveToEntryPosition)
    window.setTimeout(moveToEntryPosition, 80)
  }, [entryNonce, hasUserMessages, selectedAnimal.animal_id])

  function handleFocus() {
    if (blurTimerRef.current) window.clearTimeout(blurTimerRef.current)
    setIsComposerActive(true)
    const keepComposerVisible = () => {
      composerRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' })
    }
    keepComposerVisible()
    window.requestAnimationFrame(keepComposerVisible)
    window.setTimeout(keepComposerVisible, 80)
    window.setTimeout(keepComposerVisible, 180)
  }

  function handleBlur() {
    if (blurTimerRef.current) window.clearTimeout(blurTimerRef.current)
    blurTimerRef.current = window.setTimeout(() => {
      const active = document.activeElement
      if (active !== textareaRef.current) {
        setIsComposerActive(false)
      }
    }, 180)
  }

  function handleSend(triggerText, { keepFocus = true } = {}) {
    const nextText = typeof triggerText === 'string' ? triggerText : input
    onSend(nextText)
    if (keepFocus) {
      setIsComposerActive(true)
      const keepComposerActive = () => {
        textareaRef.current?.focus({ preventScroll: true })
        const length = textareaRef.current?.value?.length ?? 0
        textareaRef.current?.setSelectionRange?.(length, length)
        composerRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' })
      }
      window.requestAnimationFrame(keepComposerActive)
      window.setTimeout(keepComposerActive, 80)
      window.setTimeout(keepComposerActive, 180)
    }
  }

  return (
    <div
      className={`chat-page-shell ${isComposerActive ? 'chat-page-shell-active' : ''}`}
      ref={shellRef}
      style={{
        '--chat-keyboard-offset': `${keyboardOffset}px`,
      }}
    >
      {chatStatus || chatError ? (
        <div className={`chat-status-banner ${chatError ? 'chat-status-banner-error' : ''}`}>
          <div>
            <strong>{chatError ? '发送失败' : '陪伴服务状态'}</strong>
            <p>{chatError || chatStatus}</p>
          </div>
          {chatError ? (
            <button className="secondary-button" type="button" onClick={onRetryLastSend}>
              重试
            </button>
          ) : null}
        </div>
      ) : null}

      <Card eyebrow="当前对话对象" title={selectedAnimal.name} className="chat-hero-card">
        <div className={`chat-profile-card ${hasAnimalPortrait(selectedAnimal.animal_id) ? 'chat-profile-card-portrait' : ''}`}>
          <AnimalVisual
            animalId={selectedAnimal.animal_id}
            color={selectedAnimal.color}
            label={selectedAnimal.name}
            variant="companion"
            pose="wave"
            className="chat-face"
          />
          <div className="chat-profile-copy">
            <strong>{selectedAnimal.title}</strong>
            <p>{selectedAnimal.specialty}</p>
            <div className="chat-profile-status">
              <span>关系 {relationLabels[selectedAnimal.relationship_status?.key] || '熟悉'}</span>
              <span>路线 {animalCopy[selectedAnimal.animal_id]?.routeLabel || '成长'}</span>
            </div>
          </div>
        </div>
      </Card>

      {showQuickPrompts ? (
        <Card eyebrow="陪伴主入口" title="给它一个更容易开口的方向">
          <div className="chat-prompt-group">
            <p className="support-copy">{selectedAnimal.heroTagline}</p>
            <div className="quick-actions quick-actions-chat">
              {selectedAnimal.quickInputs.map((prompt) => (
                <button key={prompt} className="chip-button" type="button" onClick={() => handleSend(prompt)}>
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </Card>
      ) : null}

      <Card eyebrow="陪伴对话" title="把此刻的想法说出来" className="chat-stream-card chat-stream-card-standalone">
        <div className="chat-window">
          <div className="chat-stream">
            {messages.map((message) => {
              const isAnimal = message.role === 'animal'
              return (
                <div
                  key={message.id}
                  className={`message-row ${isAnimal ? 'message-row-animal' : 'message-row-user'}`}
                >
                  {isAnimal ? (
                    <div className="message-avatar">
                      <AnimalVisual
                        animalId={selectedAnimal.animal_id}
                        color={selectedAnimal.color}
                        label={selectedAnimal.name}
                        variant="chat-badge"
                        pose="idle"
                        className="chat-bubble-face"
                      />
                    </div>
                  ) : null}
                  <div className={`message ${isAnimal ? 'message-animal' : 'message-user'}`}>
                    <div className="message-meta">
                      <span>{isAnimal ? selectedAnimal.name : cnUserName()}</span>
                      <span>
                        {emotionLabels[message.emotion] || '平静'} · {message.timestamp}
                      </span>
                    </div>
                    <p>{message.text}</p>
                  </div>
                </div>
              )
            })}
            {isSending ? (
              <div className="message-row message-row-animal">
                <div className="message-avatar">
                  <AnimalVisual
                    animalId={selectedAnimal.animal_id}
                    color={selectedAnimal.color}
                    label={selectedAnimal.name}
                    variant="chat-badge"
                    pose="idle"
                    className="chat-bubble-face"
                  />
                </div>
                <div className="message message-animal message-typing">
                  <div className="message-meta">
                    <span>{selectedAnimal.name}</span>
                    <span>正在回复</span>
                  </div>
                  <div className="typing-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            ) : null}
            <div ref={endRef} className="chat-end-anchor" />
          </div>
        </div>
      </Card>

      <Card className="chat-composer-inline-card">
        <form
          className="chat-input-bar"
          ref={composerRef}
          onSubmit={(event) => {
            event.preventDefault()
            handleSend(input)
          }}
        >
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(event) => onInputChange(event.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            enterKeyHint="send"
            placeholder="告诉它你现在的感受..."
          />
          <button
            className="primary-button chat-send-button"
            type="submit"
            disabled={isSending || !input.trim()}
          >
            发送
          </button>
        </form>
      </Card>
    </div>
  )
}

function GrowthTab({ selectedAnimal, growth, user, onClaimMilestone }) {
  const summary = buildGrowthSummary(growth)
  const milestones = getMilestonesForGrowth(growth)
  const routeLabel = animalCopy[selectedAnimal.animal_id]?.routeLabel || '成长'
  const nextLevelExp = [0, 120, 180, 280, 420, 520][Math.min(selectedAnimal.growth_level + 1, 5)]
  const progressBase = [0, 0, 120, 180, 280, 420][selectedAnimal.growth_level]
  const progressRange = Math.max(1, nextLevelExp - progressBase)
  const progressPercent = Math.min(100, Math.round(((growth.exp - progressBase) / progressRange) * 100))

  return (
    <div className="screen-grid">
      <Card eyebrow="L4 养成" title={`${selectedAnimal.name} 的成长进度`} className="full-width-card">
        <div className="animal-headline">
          <AnimalVisual
            animalId={selectedAnimal.animal_id}
            color={selectedAnimal.color}
            label={selectedAnimal.name}
            variant="celebrate"
            pose="happy"
          />
          <div className="growth-hero-copy">
            <strong>Lv.{selectedAnimal.growth_level}</strong>
            <span>关系状态：{relationLabels[selectedAnimal.relationship_status?.key] || '熟悉'}</span>
            <span>成长路线：{routeLabel}</span>
          </div>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="metric-grid">
          <div className="stat-pill">
            <span>经验值</span>
            <strong>{growth.exp}</strong>
          </div>
          <div className="stat-pill">
            <span>亲密度</span>
            <strong>{growth.affection}</strong>
          </div>
          <div className="stat-pill">
            <span>连续陪伴</span>
            <strong>{growth.streak_days} 天</strong>
          </div>
          <div className="stat-pill">
            <span>金币</span>
            <strong>{user.coins}</strong>
          </div>
        </div>
      </Card>

      <Card eyebrow="每日进度" title="今日任务">
        <div className="task-list">
          {[
            { id: 'chat', label: '完成一次聊天', done: Boolean(growth.tasks.chat) },
            { id: 'emotion', label: '表达一次情绪', done: Boolean(growth.tasks.emotion) },
            { id: 'checkin', label: '完成今日签到', done: Boolean(growth.tasks.checkin) },
          ].map((task) => (
            <div key={task.id} className="task-item">
              <span>{task.label}</span>
              <span className={task.done ? 'task-done' : 'task-pending'}>
                {task.done ? '已完成' : '待完成'}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <Card eyebrow="长期留存" title="里程碑奖励">
        <div className="task-list">
          {milestones.map((item) => (
            <div key={item.key} className="task-item">
              <div>
                <strong>{item.label}</strong>
                <p className="support-copy">奖励金币 {item.rewardCoins}</p>
              </div>
              {item.claimed ? (
                <span className="task-done">已领取</span>
              ) : item.reached ? (
                <button className="secondary-button" type="button" onClick={() => onClaimMilestone(item.key)}>
                  领取
                </button>
              ) : (
                <span className="task-pending">未达成</span>
              )}
            </div>
          ))}
        </div>
      </Card>

      <Card eyebrow="阶段解锁" title="当前成长阶段">
        <div className="detail-grid">
          <div className="detail-item">
            <span>当前阶段</span>
            <strong>{selectedAnimal.current_stage?.name || `Lv.${selectedAnimal.growth_level}`}</strong>
          </div>
          <div className="detail-item">
            <span>路线类型</span>
            <strong>{routeLabel}</strong>
          </div>
        </div>
        <p className="support-copy">{selectedAnimal.current_stage?.unlock || '继续互动即可解锁更多专属陪伴内容。'}</p>
        {summary.availableRewards?.length ? (
          <p className="support-copy">当前有 {summary.availableRewards.length} 个可领取成长奖励。</p>
        ) : null}
      </Card>
    </div>
  )
}

function AnimalsTab({ animals, selectedAnimalId, onSelectAnimal }) {
  return (
    <div className="screen-grid">
      {animals.map((animal) => (
        <Card
          key={animal.animal_id}
          className={`animal-card ${animal.animal_id === selectedAnimalId ? 'animal-card-active' : ''}`}
        >
          <div className="animal-headline">
            <AnimalVisual
              animalId={animal.animal_id}
              color={animal.color}
              label={animal.name}
              variant="portrait"
              pose="idle"
            />
            <div className="animal-copy">
              <p className="eyebrow">{animal.title}</p>
              <h2>{animal.name}</h2>
              <p className="animal-description">{animal.personality}</p>
            </div>
          </div>
          <div className="tag-list">
            {animal.abilities.slice(0, 3).map((item) => (
              <span key={item} className="topbar-status">
                {item}
              </span>
            ))}
          </div>
          <button
            className={animal.animal_id === selectedAnimalId ? 'secondary-button' : 'primary-button'}
            type="button"
            onClick={() => onSelectAnimal(animal.animal_id)}
          >
            {animal.animal_id === selectedAnimalId ? '当前陪伴中' : '切换到它'}
          </button>
        </Card>
      ))}
    </div>
  )
}

function ProfileTab({ user, history, selectedAnimalId, onSelectAnimal }) {
  return (
    <div className="screen-grid">
      <Card eyebrow="账户信息" title={user.name} className="full-width-card">
        <div className="metric-grid">
          <div className="stat-pill">
            <span>会员状态</span>
            <strong>{user.subscription_status}</strong>
          </div>
          <div className="stat-pill">
            <span>当前陪伴</span>
            <strong>{animalCopy[selectedAnimalId]?.name || '糯糯'}</strong>
          </div>
          <div className="stat-pill">
            <span>连续签到</span>
            <strong>{user.streak} 天</strong>
          </div>
          <div className="stat-pill">
            <span>金币</span>
            <strong>{user.coins}</strong>
          </div>
        </div>
      </Card>

      <Card eyebrow="AI 陪伴历史" title="最近常聊的动物" className="full-width-card">
        <div className="history-list">
          {history.length ? (
            history.map((item) => (
              <div key={item.animalId} className="history-item">
                <div className="history-item-head">
                  <AnimalVisual
                    animalId={item.animalId}
                    color={item.color}
                    label={item.name}
                    variant="chat-badge"
                    pose="idle"
                    className="chat-bubble-face"
                  />
                  <div>
                    <strong>{item.name}</strong>
                    <p className="support-copy">{item.chatCount} 次聊天 · 最近情绪 {emotionLabels[item.lastEmotion] || '平静'}</p>
                  </div>
                </div>
                <button className="secondary-button" type="button" onClick={() => onSelectAnimal(item.animalId)}>
                  继续和它聊
                </button>
              </div>
            ))
          ) : (
            <p className="support-copy">还没有聊天记录。先去和一只动物开始第一段陪伴吧。</p>
          )}
        </div>
      </Card>
    </div>
  )
}

export default function App() {
  const [state, setState] = useState(loadState)
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [isBootstrapping, setIsBootstrapping] = useState(false)
  const [chatError, setChatError] = useState('')
  const [chatStatus, setChatStatus] = useState('正在连接陪伴服务...')
  const [lastFailedMessage, setLastFailedMessage] = useState('')
  const [keyboardOffset, setKeyboardOffset] = useState(0)
  const [chatEntryNonce, setChatEntryNonce] = useState(0)
  const contentRef = useRef(null)

  const { user, selectedAnimalId, growthByAnimal, messagesByAnimal, emotionTimeline, lastReward, activeTab } = state

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    if (activeTab === 'chat') return
    const resetToTop = () => {
      contentRef.current?.scrollTo?.({ top: 0, behavior: 'auto' })
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.requestAnimationFrame(resetToTop)
    window.setTimeout(resetToTop, 60)
  }, [activeTab])

  useEffect(() => {
    const viewport = window.visualViewport
    if (!viewport) return undefined

    const updateKeyboardOffset = () => {
      const nextOffset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
      setKeyboardOffset(nextOffset)
    }

    updateKeyboardOffset()
    viewport.addEventListener('resize', updateKeyboardOffset)
    viewport.addEventListener('scroll', updateKeyboardOffset)
    window.addEventListener('orientationchange', updateKeyboardOffset)

    return () => {
      viewport.removeEventListener('resize', updateKeyboardOffset)
      viewport.removeEventListener('scroll', updateKeyboardOffset)
      window.removeEventListener('orientationchange', updateKeyboardOffset)
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    async function syncBootstrap() {
      setIsBootstrapping(true)
      try {
        const session = await requestJson(`/bootstrap?animalId=${selectedAnimalId}`)
        if (cancelled) return
        setState((current) => hydrateSessionState(current, session, selectedAnimalId))
        setChatError('')
        setLastFailedMessage('')
        setChatStatus(session.backendMode === 'postgres' ? '已连接正式陪伴服务' : '当前使用本地体验模式')
      } catch (error) {
        console.error('Bootstrap sync failed, using local state:', error)
        if (!cancelled) {
          setChatStatus('当前使用本地体验模式')
        }
      } finally {
        if (!cancelled) setIsBootstrapping(false)
      }
    }

    syncBootstrap()

    return () => {
      cancelled = true
    }
  }, [selectedAnimalId])

  const animals = useMemo(
    () =>
      seedAnimals.map((animal) =>
        localizeAnimal(buildAnimalProfile(animal.animal_id, growthByAnimal[animal.animal_id] || defaultGrowth)),
      ),
    [growthByAnimal],
  )

  const selectedAnimal = useMemo(
    () => animals.find((animal) => animal.animal_id === selectedAnimalId) || animals[0],
    [animals, selectedAnimalId],
  )

  const selectedMessages = messagesByAnimal[selectedAnimalId] || [buildWelcomeMessage(selectedAnimalId)]
  const selectedGrowth = growthByAnimal[selectedAnimalId] || { ...defaultGrowth, route_key: selectedAnimal.growth_route.key }
  const emotionDashboard = buildEmotionDashboard(emotionTimeline)

  const history = useMemo(
    () =>
      animals
        .map((animal) => {
          const animalMessages = (messagesByAnimal[animal.animal_id] || []).filter((message) => message.role === 'user')
          const lastMessage = animalMessages.at(-1)
          if (!lastMessage) return null
          return {
            animalId: animal.animal_id,
            name: animal.name,
            color: animal.color,
            chatCount: animalMessages.length,
            lastEmotion: lastMessage.emotion,
            lastMessage: lastMessage.text,
          }
        })
        .filter(Boolean),
    [animals, messagesByAnimal],
  )

  const showChatPrompts = !selectedMessages.some((message) => message.role === 'user')

  function updateState(patch) {
    setState((current) => ({ ...current, ...patch }))
  }

  function openChat(patch = {}) {
    setChatEntryNonce((current) => current + 1)
    setChatError('')
    setState((current) => ({ ...current, ...patch, activeTab: 'chat' }))
  }

  function switchAnimal(animalId, nextTab = 'animals') {
    const patch = {
      selectedAnimalId: animalId,
      user: {
        ...user,
        preferred_animal: animalId,
      },
    }
    if (nextTab === 'chat') {
      openChat(patch)
    } else {
      updateState({ ...patch, activeTab: nextTab })
    }
    setInput('')
  }

  async function handleCheckIn() {
    if (selectedGrowth.checkedIn || isBootstrapping) return
    try {
      const previousGrowth = selectedGrowth
      const previousCoins = user.coins
      const session = await requestJson('/checkin', {
        method: 'POST',
        body: JSON.stringify({ animalId: selectedAnimalId }),
      })
      setChatError('')
      setLastFailedMessage('')
      setChatStatus(session.backendMode === 'postgres' ? '已连接正式陪伴服务' : '当前使用本地体验模式')
      setState((current) => ({
        ...hydrateSessionState(current, session, selectedAnimalId),
        lastReward: {
          exp: Math.max(0, (session.growth?.exp || 0) - (previousGrowth.exp || 0)),
          affection: Math.max(
            0,
            (session.growth?.affection || 0) - (previousGrowth.affection || 0),
          ),
          coins: Math.max(0, (session.user?.coins || previousCoins) - previousCoins),
        },
      }))
    } catch (error) {
      console.error('Check-in failed, falling back to local state:', error)
    }
  }

  async function handleSend(rawText) {
    const text = rawText.trim()
    if (!text || isSending) return

    const currentAnimalId = selectedAnimalId
    const userMessage = {
      id: `${currentAnimalId}-user-${Date.now()}`,
      animalId: currentAnimalId,
      role: 'user',
      text,
      emotion: detectEmotion(text),
      timestamp: formatTime(new Date()),
    }

    setInput('')
    setIsSending(true)
    setChatError('')
    setLastFailedMessage('')
    setChatStatus('正在联系 AI 陪伴...')
    setState((current) => ({
      ...current,
      messagesByAnimal: {
        ...current.messagesByAnimal,
        [currentAnimalId]: [...(current.messagesByAnimal[currentAnimalId] || []), userMessage],
      },
      activeTab: 'chat',
    }))

    try {
      const previousGrowth = growthByAnimal[currentAnimalId] || defaultGrowth
      const previousCoins = user.coins
      const result = await requestJson('/chat', {
        method: 'POST',
        body: JSON.stringify({
          animalId: currentAnimalId,
          message: text,
          userName: user.name,
          userProfile: user.emotional_profile,
        }),
      }, {
        timeoutMs: 20000,
      })
      setChatStatus(result.chatMeta?.replyMode === 'openai' ? '真实 AI 已连接' : '当前回复由本地兜底生成')

      setState((current) => ({
        ...hydrateSessionState(current, result.session, currentAnimalId),
        lastReward: {
          exp: Math.max(0, (result.session?.growth?.exp || 0) - (previousGrowth.exp || 0)),
          affection: Math.max(
            0,
            (result.session?.growth?.affection || 0) - (previousGrowth.affection || 0),
          ),
          coins: Math.max(0, (result.session?.user?.coins || previousCoins) - previousCoins),
        },
        activeTab: 'chat',
      }))
    } catch (error) {
      console.error('Chat request failed:', error)
      setChatError(formatRequestError(error))
      setLastFailedMessage(text)
      setChatStatus('陪伴服务暂时不可用')
      setState((current) => ({
        ...current,
        messagesByAnimal: {
          ...current.messagesByAnimal,
          [currentAnimalId]: (current.messagesByAnimal[currentAnimalId] || []).filter(
            (message) => message.id !== userMessage.id,
          ),
        },
        activeTab: 'chat',
      }))
      setInput(text)
    } finally {
      setIsSending(false)
    }
  }

  function handleRetryLastSend() {
    if (!lastFailedMessage || isSending) return
    setChatStatus('正在重试刚才的消息...')
    handleSend(lastFailedMessage)
  }

  function handleHomeQuickSend(text) {
    setChatEntryNonce((current) => current + 1)
    setState((current) => ({ ...current, activeTab: 'chat' }))
    window.requestAnimationFrame(() => handleSend(text, { keepFocus: false }))
  }

  function handleClaimMilestone(milestoneKey) {
    const currentGrowth = growthByAnimal[selectedAnimalId]
    const milestone = milestoneConfig.find((item) => item.key === milestoneKey)
    if (!currentGrowth || !milestone) return
    if (currentGrowth.streak_days < milestone.threshold) return
    if ((currentGrowth.claimed_milestones || []).includes(milestoneKey)) return

    const nextGrowth = {
      ...currentGrowth,
      claimed_milestones: [...(currentGrowth.claimed_milestones || []), milestoneKey],
    }

    updateState({
      growthByAnimal: {
        ...growthByAnimal,
        [selectedAnimalId]: nextGrowth,
      },
      user: {
        ...user,
        coins: user.coins + milestone.rewardCoins,
      },
      lastReward: {
        exp: 0,
        affection: 0,
        coins: milestone.rewardCoins,
      },
    })
  }

  function renderContent() {
    switch (activeTab) {
      case 'home':
        return (
          <HomeTab
            selectedAnimal={selectedAnimal}
            growth={selectedGrowth}
            user={user}
            emotionDashboard={emotionDashboard}
            lastReward={lastReward}
            onStartChat={() => openChat()}
            onCheckIn={handleCheckIn}
            onQuickPrompt={handleHomeQuickSend}
          />
        )
      case 'chat':
        return (
          <ChatTab
            selectedAnimal={selectedAnimal}
            messages={selectedMessages}
            input={input}
            onInputChange={setInput}
            onSend={handleSend}
            onRetryLastSend={handleRetryLastSend}
            isSending={isSending}
            chatStatus={chatStatus}
            chatError={chatError}
            showQuickPrompts={showChatPrompts}
            keyboardOffset={keyboardOffset}
            entryNonce={chatEntryNonce}
          />
        )
      case 'growth':
        return (
          <GrowthTab
            selectedAnimal={selectedAnimal}
            growth={selectedGrowth}
            user={user}
            onClaimMilestone={handleClaimMilestone}
          />
        )
      case 'animals':
        return (
          <AnimalsTab
            animals={animals}
            selectedAnimalId={selectedAnimalId}
            onSelectAnimal={(animalId) => switchAnimal(animalId, 'chat')}
          />
        )
      case 'profile':
        return (
          <ProfileTab
            user={user}
            history={history}
            selectedAnimalId={selectedAnimalId}
            onSelectAnimal={(animalId) => switchAnimal(animalId, 'chat')}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="app-shell" style={{ '--keyboard-offset': `${keyboardOffset}px` }}>
      <nav className="tabbar tabbar-top" aria-label="主导航">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={activeTab === tab.id ? 'tab-active' : ''}
            onClick={() => (tab.id === 'chat' ? openChat() : updateState({ activeTab: tab.id }))}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="content" ref={contentRef}>
        {renderContent()}
      </main>
    </div>
  )
}
