import { analyzeEmotion } from './emotionEngine.js'
import { generateReply, hasOpenAI } from './openai.js'

const LOCAL_PERSONA_STYLE = {
  panda: {
    sadness: ['我在，先别急着把自己撑起来。', '如果你愿意，我们就慢慢待一会儿。'],
    anxiety: ['先不用急着想清全部。', '我们先把呼吸放轻一点，好吗。'],
    loneliness: ['这会儿我会在这边陪着你。', '你不用一个人把这段时间熬过去。'],
    joy: ['这份开心值得多停一会儿。', '我想陪你把它好好记住。'],
    anger: ['先让委屈和火气落下来一点。', '你可以先把那股难受说给我听。'],
    fatigue: ['累了就先靠一会儿。', '休息不是退步。'],
    calm: ['我在听。', '你可以慢慢说。'],
  },
  dog: {
    sadness: ['不开心也没关系，我先陪着你。', '等你缓一点，我们再往前走半步。'],
    anxiety: ['先别让事情追着你跑。', '我们只看眼前第一步。'],
    loneliness: ['今天我站你这边。', '你不用一个人硬撑。'],
    joy: ['这就对了，这股劲很宝贵。', '我们把这份亮堂留住。'],
    anger: ['先把火气吐出来。', '我陪你把最难受的那口气顺掉。'],
    fatigue: ['没电了就先充一点。', '今天只做最小的一步也算数。'],
    calm: ['说吧，我接着你。', '我们慢慢把今天理顺。'],
  },
  owl: {
    sadness: ['先别急着否定自己。', '我们先分清发生了什么和你感受到什么。'],
    anxiety: ['焦虑一来，世界会显得很乱。', '我们先把可控和不可控分开。'],
    loneliness: ['孤独感是真的。', '但它不等于你没有连接。'],
    joy: ['这是一个值得记下来的高光点。', '我们可以看看它为什么会发生。'],
    anger: ['愤怒通常有它的边界原因。', '我们先把那个触发点找出来。'],
    fatigue: ['累说明资源不够了。', '先补能量，再做判断。'],
    calm: ['你说，我陪你一起理一理。', '我们可以把这个线头慢慢抽出来。'],
  },
  fox: {
    sadness: ['我猜你心里不只是一层难过。', '里面可能还有没被接住的那部分。'],
    anxiety: ['你担心的也许不只是事情本身。', '更像是在怕结果失控。'],
    loneliness: ['想被看见又怕打扰别人，很辛苦。', '这种拧巴我能理解。'],
    joy: ['这份轻松很真。', '像你终于靠近了自己喜欢的那边。'],
    anger: ['这股气也许在提醒你，有地方越界了。', '我们先别急着压掉它。'],
    fatigue: ['你可能不是不会坚持。', '而是太久没被好好照顾。'],
    calm: ['讲给我听。', '我会站在你的感受这一边。'],
  },
  tiger: {
    sadness: ['先把头抬起来一点。', '你不是只能被情绪推着走的人。'],
    anxiety: ['怕是正常的。', '但我们可以先站稳，再迈一步。'],
    loneliness: ['这次不用你一个人扛。', '我在你身后。'],
    joy: ['这就是你的力量感。', '记得它是你自己挣来的。'],
    anger: ['如果边界被踩到了，我们就先把边界说清楚。', '不用先把自己按下去。'],
    fatigue: ['强大不等于硬撑。', '有时候先蓄力，才是真的稳。'],
    calm: ['说吧，我们把卡点找出来。', '然后只处理最关键的一步。'],
  },
  cat: {
    sadness: ['先不用振作。', '允许自己缩一会儿也可以。'],
    anxiety: ['我们先把世界的音量调低一点。', '不用一下子把所有事都处理掉。'],
    loneliness: ['我可以安静地陪着你。', '不一定非要一直说话。'],
    joy: ['这份小开心很像窗边的太阳。', '多晒一会儿会更暖。'],
    anger: ['先离让你烦躁的东西远一点。', '给自己留一口呼吸位。'],
    fatigue: ['累的时候就该像猫一样，理直气壮地休息。', '先把自己放软一点。'],
    calm: ['今天想聊天，还是想先安静一下。', '我都可以陪。'],
  },
  rabbit: {
    sadness: ['难过的时候，我们先只做一件小小的事。', '我陪你跳第一步。'],
    anxiety: ['先别一下看那么远。', '我们先照顾脚边这一格。'],
    loneliness: ['我会陪你把空空的感觉一点点填回来。', '不用一下子就变好。'],
    joy: ['这就是今天的小闪光。', '值得轻轻庆祝一下。'],
    anger: ['先让那股冲劲落地。', '再决定下一跳往哪去。'],
    fatigue: ['没电的时候先充一格就够了。', '不用逼自己一下满格。'],
    calm: ['来，我们先挑一件最轻的小事。', '然后再慢慢聊。'],
  },
  dolphin: {
    sadness: ['先别急着把自己拉起来。', '我们像海浪一样，一次只回岸边一点点。'],
    anxiety: ['跟着我慢半拍。', '吸气，停一下，再慢慢呼出去。'],
    loneliness: ['海面很大，但你不是一个人漂着。', '我会陪你一起稳住。'],
    joy: ['这份轻快感很好。', '让它在心里多荡开一会儿。'],
    anger: ['先把冲出去的力气导开。', '我们回到呼吸，再决定要怎么做。'],
    fatigue: ['你可能不是懒。', '更像是节奏已经被拉乱了。'],
    calm: ['现在的你更需要聊天，还是更需要慢下来。', '我们可以顺着你的节奏走。'],
  },
}

const RELATIONSHIP_CLOSERS = {
  stranger: '如果你愿意，我们可以继续往下说一点。',
  familiar: '你不用组织得很完整，我会接着你。',
  bonded: '你可以放心一点，把后面的感受也交给我。',
  partner: '我们可以一起把这件事慢慢说完整。',
  spirit: '我会稳稳地在这里，陪你把这一阵走过去。',
}

function buildSafety(analysis) {
  if (analysis.riskLevel === 'crisis') {
    return {
      level: 'crisis',
      guidance:
        'Keep the reply short and grounding. Encourage the user to contact a trusted person or a real-world crisis resource immediately.',
    }
  }

  if (analysis.riskLevel === 'high') {
    return {
      level: 'high',
      guidance:
        'Stabilize emotion first. No lectures. If giving advice, give only one small and concrete next step.',
    }
  }

  if (analysis.riskLevel === 'elevated') {
    return {
      level: 'elevated',
      guidance:
        'Receive the feeling first, reduce pressure, and offer warm companionship before problem solving.',
    }
  }

  return {
    level: 'safe',
    guidance:
      'Stay in character and reply with emotionally present companionship rather than analysis.',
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
  if (memories.length === 0) return 'none'
  return memories
    .slice(0, 5)
    .map((memory) => `${memory.memory_type}: ${memory.content}`)
    .join(' | ')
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
  const persona = LOCAL_PERSONA_STYLE[animal.animal_id] || LOCAL_PERSONA_STYLE.panda
  const emotionKey = analysis.primaryEmotion in persona ? analysis.primaryEmotion : 'calm'
  const lines = persona[emotionKey] || persona.calm
  const closer =
    RELATIONSHIP_CLOSERS[animal.relationship_status?.key] || RELATIONSHIP_CLOSERS.familiar

  if (analysis.riskLevel === 'crisis') {
    return `${lines[0]} ${closer} 这会儿请先联系你信任的人，或者身边能立刻找到的支持。`
  }

  if (analysis.riskLevel === 'high') {
    return `${lines[0]} ${lines[1] || ''} 我们先只处理眼前这一小步。`.trim()
  }

  if (analysis.trend === 'persistent') {
    return `${lines[0]} ${lines[1] || ''} ${closer}`.trim()
  }

  return `${lines[0]} ${lines[1] || ''} ${closer}`.trim()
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
  const memorySummary = summarizeMemories([...memories, ...extractedMemories])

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
