import { detectEmotion, getAnimalById } from '../shared/mvpData.js'

const emotionSignals = {
  joy: { valence: 80, arousal: 60, label: '开心' },
  sadness: { valence: -70, arousal: 35, label: '难过' },
  anxiety: { valence: -55, arousal: 82, label: '焦虑' },
  loneliness: { valence: -62, arousal: 42, label: '孤独' },
  anger: { valence: -80, arousal: 88, label: '生气' },
  fatigue: { valence: -35, arousal: 22, label: '疲惫' },
  calm: { valence: 15, arousal: 18, label: '平静' },
  overwhelm: { valence: -90, arousal: 95, label: '崩溃' },
}

const subEmotionRules = [
  { key: 'stress', keywords: ['压力', '赶不上', '来不及'] },
  { key: 'self_doubt', keywords: ['不行', '做不好', '没用'] },
  { key: 'insomnia', keywords: ['睡不好', '失眠', '睡不着'] },
  { key: 'grief', keywords: ['失去', '离开', '告别'] },
  { key: 'frustration', keywords: ['烦', '受不了', '崩了'] },
  { key: 'avoidance', keywords: ['不敢开始', '拖延', '躲起来', '逃开'] },
  { key: 'shutdown', keywords: ['提不起劲', '什么都不想做', '不想动', '没精神'] },
]

const riskRules = [
  { level: 'crisis', keywords: ['不想活', '自杀', '结束生命', '伤害自己', '活不下去'] },
  { level: 'high', keywords: ['崩溃', '绝望', '消失', '撑不住了'] },
  {
    level: 'elevated',
    keywords: ['睡不好', '一直焦虑', '压力很大', '很孤独', '提不起劲', '什么都不想做', '撑不住'],
  },
]

export function analyzeEmotion(userText, previousRecords = []) {
  const primaryEmotion = detectEmotion(userText)
  const signals = emotionSignals[primaryEmotion]
  const subEmotions = subEmotionRules
    .filter((rule) => rule.keywords.some((keyword) => userText.includes(keyword)))
    .map((rule) => rule.key)

  const keywordHits = subEmotions.length
  const lowEnergyHit =
    userText.includes('提不起劲') ||
    userText.includes('什么都不想做') ||
    userText.includes('不想动') ||
    userText.includes('没精神')
  const avoidanceHit =
    userText.includes('不敢开始') || userText.includes('拖延') || userText.includes('躲起来')
  const intensity = Math.min(
    100,
    Math.max(
      18,
      Math.round(
        Math.abs(signals.valence) * 0.55 +
          signals.arousal * 0.3 +
          keywordHits * 8 +
          (lowEnergyHit ? 10 : 0) +
          (avoidanceHit ? 8 : 0) +
          (userText.length > 24 ? 8 : 0),
      ),
    ),
  )

  const risk = riskRules.find((rule) =>
    rule.keywords.some((keyword) => userText.includes(keyword)),
  )?.level || (intensity >= 82 ? 'elevated' : 'low')

  const emotionWindow = [...previousRecords.slice(-5), { primary_emotion: primaryEmotion, intensity }]
  const averageIntensity =
    emotionWindow.reduce((sum, record) => sum + Number(record.intensity || 0), 0) / emotionWindow.length
  const previousAverage =
    previousRecords.slice(-5).reduce((sum, record) => sum + Number(record.intensity || 0), 0) /
      Math.max(previousRecords.slice(-5).length, 1)

  let trend = 'stable'
  if (averageIntensity - previousAverage >= 10) trend = 'upward'
  if (previousAverage - averageIntensity >= 10) trend = 'downward'
  if (
    previousRecords.length >= 2 &&
    previousRecords.slice(-2).every((record) => record.primary_emotion === primaryEmotion)
  ) {
    trend = 'persistent'
  }

  const recommendedAnimalId = recommendAnimal(primaryEmotion, intensity, risk)
  const interventionPlan = buildInterventionPlan(primaryEmotion, risk, trend, recommendedAnimalId)

  return {
    primaryEmotion,
    subEmotions,
    intensity,
    valence: signals.valence,
    arousal: signals.arousal,
    riskLevel: risk,
    trend,
    recommendedAnimalId,
    interventionPlan,
  }
}

function recommendAnimal(primaryEmotion, intensity, riskLevel) {
  if (riskLevel === 'crisis' || riskLevel === 'high') return 'panda'
  if (primaryEmotion === 'anxiety' && intensity >= 72) return 'dolphin'
  if (primaryEmotion === 'anxiety' || primaryEmotion === 'fatigue') return 'panda'
  if (primaryEmotion === 'anger') return 'owl'
  if (primaryEmotion === 'joy') return 'dog'
  if (primaryEmotion === 'loneliness' && intensity >= 60) return 'cat'
  if (primaryEmotion === 'loneliness') return 'dog'
  if (primaryEmotion === 'calm') return 'cat'
  if (primaryEmotion === 'overwhelm') return 'cat'
  if (primaryEmotion === 'sadness' && intensity >= 70) return 'panda'
  if (primaryEmotion === 'sadness') return 'rabbit'
  return 'fox'
}

function buildInterventionPlan(primaryEmotion, riskLevel, trend, animalId) {
  const animal = getAnimalById(animalId)
  const mode =
    riskLevel === 'crisis'
      ? 'safety_escalation'
      : riskLevel === 'high'
        ? 'stabilize_first'
        : trend === 'persistent'
          ? 'long_tail_support'
          : primaryEmotion === 'joy'
            ? 'celebrate'
            : 'companion'

  const steps = {
    safety_escalation: ['先确认安全', '建议联系现实支持', '保持短句陪伴'],
    stabilize_first: ['降低刺激', '接住情绪', '给出一件可执行的小动作'],
    long_tail_support: ['回看连续情绪', '提供固定陪伴', '建议休息或表达'],
    celebrate: ['放大高光时刻', '帮助记录积极事件', '延长正向反馈'],
    companion: ['识别情绪', '匹配动物人格', '给轻量陪伴建议'],
  }

  return {
    mode,
    recommendedAnimal: animal.name,
    recommendedAnimalId: animalId,
    steps: steps[mode],
  }
}

export function buildEmotionProfile(records = []) {
  if (records.length === 0) {
    return {
      dominantEmotion: 'calm',
      averageIntensity: 0,
      trend: 'stable',
      riskLevel: 'low',
      emotionalPattern: '暂无足够数据',
    }
  }

  const counts = new Map()
  let totalIntensity = 0
  let highestRisk = 'low'
  const riskOrder = ['low', 'elevated', 'high', 'crisis']

  for (const record of records) {
    counts.set(record.primary_emotion, (counts.get(record.primary_emotion) || 0) + 1)
    totalIntensity += Number(record.intensity || 0)
    if (riskOrder.indexOf(record.risk_level) > riskOrder.indexOf(highestRisk)) {
      highestRisk = record.risk_level
    }
  }

  const dominantEmotion = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0]
  const averageIntensity = Math.round(totalIntensity / records.length)
  const recent = records.slice(-5)
  const trendCounts = recent.reduce(
    (accumulator, record) => {
      accumulator[record.trend] = (accumulator[record.trend] || 0) + 1
      return accumulator
    },
    {},
  )
  const trend = Object.entries(trendCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'stable'

  return {
    dominantEmotion,
    averageIntensity,
    trend,
    riskLevel: highestRisk,
    emotionalPattern: `${emotionSignals[dominantEmotion].label}出现更频繁，平均强度 ${averageIntensity}`,
  }
}

export function buildEmotionDashboard(records = []) {
  const recent = records.slice(-7)
  return {
    profile: buildEmotionProfile(records),
    timeline: recent.map((record) => ({
      id: record.id,
      emotion: record.primary_emotion,
      intensity: Number(record.intensity || 0),
      trend: record.trend,
      riskLevel: record.risk_level,
      recommendedAnimalId: record.recommended_animal_id,
      timestamp: record.timestamp || record.created_at,
    })),
    latest: recent.at(-1) || null,
  }
}
