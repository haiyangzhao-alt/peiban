import 'dotenv/config'
import pg from 'pg'

const { Pool } = pg
const pool = new Pool({ connectionString: process.env.DATABASE_URL })

const DIRTY_PATTERNS = [
  '%识别情绪，匹配动物人格，给轻量陪伴建议%',
  '%放大高光时刻，帮助记录积极事件%',
  '%????%',
]

async function cleanConversations(userId) {
  let deleted = 0
  for (const pattern of DIRTY_PATTERNS) {
    const result = await pool.query(
      'DELETE FROM conversations WHERE user_id = $1 AND message LIKE $2',
      [userId, pattern],
    )
    deleted += result.rowCount
  }
  return deleted
}

async function cleanMemories(userId) {
  const dedupe = await pool.query(
    `
      DELETE FROM user_memories
      WHERE id IN (
        SELECT id FROM (
          SELECT id,
            ROW_NUMBER() OVER (
              PARTITION BY user_id, COALESCE(animal_id, ''), memory_type, content
              ORDER BY updated_at DESC, id DESC
            ) AS row_num
          FROM user_memories
          WHERE user_id = $1
        ) ranked
        WHERE ranked.row_num > 1
      )
    `,
    [userId],
  )

  const dirtyProfiles = await pool.query(
    `
      DELETE FROM user_memories
      WHERE user_id = $1
        AND (
          content LIKE '%????%'
          OR content LIKE '%识别情绪%'
        )
    `,
    [userId],
  )

  return dedupe.rowCount + dirtyProfiles.rowCount
}

async function cleanEmotionRecords(userId) {
  const result = await pool.query(
    `
      DELETE FROM emotion_records
      WHERE user_id = $1
        AND source_message LIKE '%????%'
    `,
    [userId],
  )
  return result.rowCount
}

async function main() {
  const userId = process.argv[2] || 'demo-user-1'
  try {
    await pool.query('BEGIN')
    const conversations = await cleanConversations(userId)
    const memories = await cleanMemories(userId)
    const emotionRecords = await cleanEmotionRecords(userId)
    await pool.query('COMMIT')
    console.log(JSON.stringify({ userId, conversations, memories, emotionRecords }, null, 2))
  } catch (error) {
    await pool.query('ROLLBACK')
    console.error(error)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}

main()
