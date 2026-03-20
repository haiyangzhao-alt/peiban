import 'dotenv/config'
import pg from 'pg'
import { animals as seedAnimals, defaultUser } from '../shared/mvpData.js'

const { Pool } = pg
const pool = new Pool({ connectionString: process.env.DATABASE_URL })

function buildResetGrowth(animalId) {
  const animal = seedAnimals.find((item) => item.animal_id === animalId)
  return {
    level: 1,
    exp: 0,
    affection: 0,
    checkedIn: false,
    streak_days: 0,
    route_key: animal?.growth_route?.key || 'healer',
    habitat_score: 0,
    unlocked_rewards: [],
    claimed_milestones: [],
    tasks: {
      chat: false,
      emotion: false,
      checkin: false,
      home: false,
    },
  }
}

const resetHome = {
  theme_id: 'forest-breeze',
  comfort_score: 0,
  coins_spent: 0,
  unlocked_scenes: ['forest-breeze'],
  inventory: [],
  placed_items: {
    lounge: [],
    sleep: [],
    studio: [],
    outdoor: [],
  },
  visitor_mood: '安静',
}

async function main() {
  const userId = process.argv[2] || defaultUser.user_id

  try {
    await pool.query('BEGIN')

    await pool.query('DELETE FROM conversations WHERE user_id = $1', [userId])
    await pool.query('DELETE FROM user_memories WHERE user_id = $1', [userId])
    await pool.query('DELETE FROM chat_analytics WHERE user_id = $1', [userId])
    await pool.query('DELETE FROM emotion_records WHERE user_id = $1', [userId])

    for (const animal of seedAnimals) {
      const growth = buildResetGrowth(animal.animal_id)
      await pool.query(
        `
          UPDATE pet_growth
          SET level = $3,
              exp = $4,
              affection = $5,
              checked_in = $6,
              streak_days = $7,
              route_key = $8,
              habitat_score = $9,
              tasks = $10::jsonb,
              unlocked_rewards = $11::jsonb,
              claimed_milestones = $12::jsonb,
              updated_at = NOW()
          WHERE user_id = $1 AND animal_id = $2
        `,
        [
          userId,
          animal.animal_id,
          growth.level,
          growth.exp,
          growth.affection,
          growth.checkedIn,
          growth.streak_days,
          growth.route_key,
          growth.habitat_score,
          JSON.stringify(growth.tasks || {}),
          JSON.stringify(growth.unlocked_rewards || []),
          JSON.stringify(growth.claimed_milestones || []),
        ],
      )
    }

    await pool.query(
      `
        UPDATE home_worlds
        SET theme_id = $2,
            comfort_score = $3,
            coins_spent = $4,
            unlocked_scenes = $5::jsonb,
            inventory = $6::jsonb,
            placed_items = $7::jsonb,
            visitor_mood = $8,
            updated_at = NOW()
        WHERE user_id = $1
      `,
      [
        userId,
        resetHome.theme_id,
        resetHome.comfort_score,
        resetHome.coins_spent,
        JSON.stringify(resetHome.unlocked_scenes || []),
        JSON.stringify(resetHome.inventory || []),
        JSON.stringify(resetHome.placed_items || {}),
        resetHome.visitor_mood,
      ],
    )

    await pool.query(
      `
        UPDATE users
        SET preferred_animal = $2,
            emotional_profile = $3,
            subscription_status = $4,
            streak_days = $5,
            coins = $6
        WHERE id = $1
      `,
      [
        userId,
        defaultUser.preferred_animal,
        defaultUser.emotional_profile,
        defaultUser.subscription_status,
        0,
        0,
      ],
    )

    await pool.query('COMMIT')
    console.log(JSON.stringify({ ok: true, userId }, null, 2))
  } catch (error) {
    await pool.query('ROLLBACK')
    console.error(error)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}

main()
