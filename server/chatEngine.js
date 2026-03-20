import { createLocalReply } from '../shared/mvpData.js'
import { analyzeEmotion } from './emotionEngine.js'
import { generateReply, hasOpenAI } from './openai.js'

function buildSafety(analysis) {
  if (analysis.riskLevel === 'crisis') {
    return {
      level: 'crisis',
      guidance: '保持短句陪伴，建议用户立刻联系现实中的支持者或专业热线。',
    }
  }

  if (analysis.riskLevel === 'high') {
    return {
      level: 'high',
      guidance: '优先稳定情绪，减少说教，给出一个可执行的小动作。',
    }
  }

  if (analysis.riskLevel === 'elevated') {
    return {
      level: 'elevated',
      guidance: '继续观察情绪波动，先接住感受，再给温和陪伴。',
    }
  }

  return {
    level: 'safe',
    guidance: '正常陪伴对话，保持人格一致和稳定回应。',
  }
}

function chooseConversationMode(analysis, animal) {
  if (analysis.riskLevel === 'crisis') return 'safety-escalation'
  if (analysis.riskLevel === 'high') return 'stabilize-first'
  if (analysis.primaryEmotion === 'joy') return 'celebration'
  if (analysis.primaryEmotion === 'anger') return 'decompression'
  if (analysis.primaryEmotion === 'fatigue') return 'slow-care'
  if (analysis.trend === 'persistent') return 'long-tail-support'
  if (animal.relationship_status?.key === 'stranger') return 'trust-building'
  return 'companion'
}

function summarizeMemories(memories = []) {
  if (memories.length === 0) return '暂无长期记忆'
  return memories
    .slice(0, 5)
    .map((memory) => `${memory.memory_type}:${memory.content}`)
    .join('；')
}

function extractMemories({ userText, animal, userProfile }) {
  const memories = []

  const likeMatch = userText.match(/我喜欢(.{1,16})/)
  if (likeMatch) {
    memories.push({
      animal_id: animal.animal_id,
      memory_type: 'preference',
      content: `用户喜欢${likeMatch[1].trim()}`,
      confidence: 0.72,
      source_message: userText,
    })
  }

  const recentMatch = userText.match(/我最近(.{2,24})/)
  if (recentMatch) {
    memories.push({
      animal_id: animal.animal_id,
      memory_type: 'self_state',
      content: `用户最近${recentMatch[1].trim()}`,
      confidence: 0.76,
      source_message: userText,
    })
  }

  const identityMatch = userText.match(/我是(.{1,18})/)
  if (identityMatch) {
    memories.push({
      animal_id: null,
      memory_type: 'identity',
      content: `用户认为自己是${identityMatch[1].trim()}`,
      confidence: 0.68,
      source_message: userText,
    })
  }

  if (userProfile) {
    memories.push({
      animal_id: null,
      memory_type: 'profile',
      content: userProfile,
      confidence: 0.55,
      source_message: '用户画像',
    })
  }

  return dedupeMemories(memories)
}

function dedupeMemories(memories) {
  const seen = new Set()
  return memories.filter((memory) => {
    const key = `${memory.memory_type}:${memory.content}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function buildLocalReply(animal, analysis) {
  const base = createLocalReply(
    animal,
    analysis.primaryEmotion,
    analysis.interventionPlan.steps.join('，'),
    animal.relationship_status?.key,
  )

  if (analysis.riskLevel === 'crisis') {
    return `${base} 这时候别一个人扛着，先联系你信任的人，或者身边能立刻找到的支持。`
  }

  if (analysis.riskLevel === 'high') {
    return `${base} 先不要急着解决全部问题，我们只处理眼前这一小步。`
  }

  if (analysis.trend === 'persistent') {
    return `${base} 这份感受已经持续一阵子了，我会按住节奏陪你慢慢梳理。`
  }

  return base
}

export async function processChat({
  animal,
  userText,
  userName,
  userProfile,
  recentMessages = [],
  memories = [],
  previousEmotionRecords = [],
}) {
  const emotionAnalysis = analyzeEmotion(userText, previousEmotionRecords)
  const safety = buildSafety(emotionAnalysis)
  const conversationMode = chooseConversationMode(emotionAnalysis, animal)
  const extractedMemories = extractMemories({ userText, animal, userProfile })
  const memorySummary = summarizeMemories([...extractedMemories, ...memories])

  const generated = hasOpenAI()
    ? await generateReply({
        animal,
        emotion: emotionAnalysis.primaryEmotion,
        emotionAnalysis,
        userText,
        recentMessages,
        userName,
        safety,
        conversationMode,
        memorySummary,
      })
    : { text: buildLocalReply(animal, emotionAnalysis), mode: 'local-fallback' }

  return {
    emotion: emotionAnalysis.primaryEmotion,
    emotionAnalysis,
    safety,
    conversationMode,
    reply: generated.text,
    extractedMemories,
    replyMode: generated.mode,
  }
}
