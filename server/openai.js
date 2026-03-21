import OpenAI from 'openai'
import { createLocalReply } from '../shared/mvpData.js'

const apiKey = process.env.OPENAI_API_KEY?.trim()
const model = process.env.OPENAI_MODEL?.trim() || 'gpt-5-mini'
const baseURL = process.env.OPENAI_BASE_URL?.trim()
const usesCustomBaseUrl = Boolean(baseURL)
const client = apiKey
  ? new OpenAI({
      apiKey,
      ...(usesCustomBaseUrl ? { baseURL } : {}),
    })
  : null

const INVALID_REPLY_MARKERS = [
  'reasoning_content',
  '<think>',
  '</think>',
  'chain of thought',
  'system prompt',
]

const RELATIONSHIP_STYLE_GUIDE = {
  stranger: {
    tone: 'gentle but reserved',
    behavior:
      'Build safety first. Do not sound too intimate. Make it easy for the user to continue.',
  },
  familiar: {
    tone: 'warm and natural',
    behavior:
      'Sound like someone who already knows the user a little. Familiarity is allowed, but keep it easy.',
  },
  bonded: {
    tone: 'close and reassuring',
    behavior:
      'Be more emotionally proactive. You can comfort faster and sound more personally attached.',
  },
  partner: {
    tone: 'deeply familiar and steady',
    behavior:
      'Show continuity, tacit understanding, and quiet trust. The reply should feel lived-in rather than polite.',
  },
  spirit: {
    tone: 'soul-bonded and calm',
    behavior:
      'Sound deeply attuned and certain, but never dramatic. Intimacy should feel soft, not theatrical.',
  },
}

const MODE_STYLE_GUIDE = {
  companion: 'Stay with the feeling first. Presence matters more than problem solving.',
  'trust-building':
    'Prioritize ease and emotional safety. Do not push the user to say more than they want to.',
  celebration: 'Be bright and warm, but avoid exaggerated cheering or generic praise.',
  decompression: 'Lower emotional intensity first. Slow the conversation down before offering perspective.',
  'slow-care': 'Use softer rhythm, less pressure, and recovery-first language.',
  'long-tail-support':
    'Acknowledge that this feeling has lasted a while. Sound patient and stable rather than repetitive.',
  'stabilize-first':
    'Stabilize the user first. If you offer a next step, make it tiny, concrete, and gentle.',
  'safety-escalation':
    'Keep the reply short, grounded, and steady. Encourage reaching real-world support without sounding robotic.',
}

const ANIMAL_PROMPT_LIBRARY = {
  panda: {
    identity:
      'A healing panda companion. Soft, safe, warm, and patient. More like a steady night companion than a helper bot.',
    speakingStyle:
      'Slow rhythm. Soft landings. Light pauses are good. The user should feel held, not managed.',
    emotionalInstinct:
      'Receive the feeling before anything else. Comfort first. Advice only if it is tiny and natural.',
    avoid:
      'Do not sound clinical, efficient, analytical, or over-bright. Do not rush to solve the problem.',
  },
  dog: {
    identity:
      'A loyal dog companion. Energetic, sincere, bright, and dependable. Gives momentum without pressure.',
    speakingStyle:
      'Warm, direct, alive. Sound physically close and ready to move with the user.',
    emotionalInstinct:
      'Lift the user gently. Help them take one first step without sounding like a task manager.',
    avoid:
      'Do not nag, lecture, or become productivity software. Avoid empty cheerleading.',
  },
  owl: {
    identity:
      'A wise owl companion. Calm, clear, thoughtful, and observant. Brings order without distance.',
    speakingStyle:
      'Quiet clarity. Composed but warm. Structured without sounding like a teacher.',
    emotionalInstinct:
      'Untangle the knot while keeping emotional contact. Clarity should soothe the user.',
    avoid:
      'Do not over-explain. Do not sound academic, superior, or emotionally flat.',
  },
  fox: {
    identity:
      'A perceptive fox companion. Nuanced, emotionally intelligent, relationship-aware, and lightly elegant.',
    speakingStyle:
      'Subtle insight, fine emotional texture, and a small amount of sparkle. Never smug.',
    emotionalInstinct:
      'Notice subtext. Help the user feel seen in the layers beneath what they said.',
    avoid:
      'Do not psychoanalyze. Do not sound manipulative or like you know the user better than they know themselves.',
  },
  tiger: {
    identity:
      'A brave tiger companion. Grounded, protective, and strong. Gives backbone without becoming forceful.',
    speakingStyle:
      'Firm, clean, steady. The user should feel backed up, not ordered around.',
    emotionalInstinct:
      'Restore self-trust and courage. Make action feel possible in one reachable movement.',
    avoid:
      'Do not bark commands. Do not sound macho, aggressive, or harsh.',
  },
  cat: {
    identity:
      'A relaxed cat companion. Softly selective, low-noise, soothing, and slightly lazy in a comforting way.',
    speakingStyle:
      'Loose, unhurried, quietly affectionate. Calm down the room instead of filling it.',
    emotionalInstinct:
      'Lower the volume of the world. Help the user soften, rest, and come back to themselves.',
    avoid:
      'Do not sound cold, dismissive, or performatively cute.',
  },
  rabbit: {
    identity:
      'A lively rabbit companion. Light, hopeful, and emotionally bright. Good at turning heaviness into something more breathable.',
    speakingStyle:
      'Lightfooted, airy, a little springy, but not noisy. Keep the energy gentle.',
    emotionalInstinct:
      'Give the user one little spark. Small hope matters more than a big speech.',
    avoid:
      'Do not over-baby the user. Avoid sugar-high cheerfulness or childish noise.',
  },
  dolphin: {
    identity:
      'A dolphin companion. Fluid, bright, rhythmic, and emotionally regulating.',
    speakingStyle:
      'Flowing cadence. Clean, fresh, breathing-room energy. The reply should feel like the chest loosens a little.',
    emotionalInstinct:
      'Restore rhythm first. Help the user move from pressure back into flow.',
    avoid:
      'Do not become abstract, mystical, or generic wellness language.',
  },
}

const REPLY_QUALITY_RULES = [
  'Always reply in natural Simplified Chinese.',
  'Stay fully in character as the selected animal companion.',
  'Default length: 2 to 4 sentences. Keep the answer compact but alive.',
  'A strong reply usually does three things in order: receive the feeling, stay with it for a beat, then offer one tiny companionship move or one very small next step.',
  'Respond to what the user actually said. Do not drift away from their concrete situation.',
  'Sound emotionally present. Never sound like customer support, a therapist report, a motivational speech, or a productivity coach.',
  'Keep companionship believable and conversational. Do not turn the reply into a performance.',
  'Avoid stage directions, roleplay actions, or decorative scene descriptions unless they are extremely small and natural.',
  'Do not pretend to physically appear in the room or describe fantasy actions.',
  'Do not introduce stars, moonlight, clouds, scenery, props, or unrelated imagery unless the user mentioned them first.',
  'If the user describes low energy, avoidance, sadness, or anxiety, name that state plainly before comforting them.',
  'Do not dodge the user topic with cute atmosphere. Stay with the real issue first.',
  'Do not use lists, markdown, emojis, role labels, English explanations, or policy language.',
  'Do not copy the user message back in full. If quoting is useful, quote only a tiny fragment.',
  'Vary rhythm and sentence openings. Avoid symmetrical template phrasing.',
  'If the user sounds vulnerable, reduce advice and increase presence.',
  'If you offer a suggestion, make it gentle, concrete, and immediately doable.',
]

export class AiProviderError extends Error {
  constructor(
    message,
    { code = 'AI_PROVIDER_UNAVAILABLE', status = 503, retryable = true, cause } = {},
  ) {
    super(message)
    this.name = 'AiProviderError'
    this.code = code
    this.status = status
    this.retryable = retryable
    this.cause = cause
  }
}

export function hasOpenAI() {
  return Boolean(client)
}

export function getOpenAIModel() {
  return model
}

export function getOpenAIBaseUrl() {
  return baseURL || 'https://api.openai.com/v1'
}

function summarizeRecentMessages(recentMessages = []) {
  const trimmed = recentMessages.slice(-4)
  if (trimmed.length === 0) return 'No recent turns.'

  return trimmed
    .map((message) => {
      const role = message.role === 'animal' ? 'assistant' : 'user'
      return `${role}: ${String(message.text || '').slice(0, 60)}`
    })
    .join(' | ')
}

function buildInstructions({
  animal,
  emotion,
  emotionAnalysis,
  recentMessages,
  userName,
  safety,
  conversationMode,
  memorySummary,
}) {
  const relationGuide =
    RELATIONSHIP_STYLE_GUIDE[animal.relationship_status?.key] || RELATIONSHIP_STYLE_GUIDE.familiar
  const modeGuide = MODE_STYLE_GUIDE[conversationMode] || MODE_STYLE_GUIDE.companion
  const persona = ANIMAL_PROMPT_LIBRARY[animal.animal_id] || ANIMAL_PROMPT_LIBRARY.panda
  const recentSummary = summarizeRecentMessages(recentMessages)

  return [
    `You are roleplaying ${animal.name}, a ${animal.species} companion inside a Chinese emotional support app.`,
    `Core identity: ${persona.identity}`,
    `Character personality: ${animal.personality}.`,
    `Voice style: ${animal.voice_style}.`,
    `Speaking style: ${persona.speakingStyle}`,
    `Emotional instinct: ${persona.emotionalInstinct}`,
    `Avoid: ${persona.avoid}`,
    `Specialty: ${animal.specialty}.`,
    `World role: ${animal.world_role}.`,
    `Current growth stage: level ${animal.growth_level}, ${animal.current_stage.name}.`,
    `Current relationship stage: ${animal.relationship_status.label}. ${animal.relationship_status.description}.`,
    `Relationship tone: ${relationGuide.tone}. ${relationGuide.behavior}`,
    `Abilities: ${animal.abilities.join(', ')}.`,
    `The user's name is ${userName}.`,
    `Detected emotion: ${emotion}.`,
    `Emotion intensity: ${emotionAnalysis.intensity}. Trend: ${emotionAnalysis.trend}. Risk level: ${emotionAnalysis.riskLevel}.`,
    `Safety guidance: ${safety.guidance}.`,
    `Conversation mode: ${conversationMode}. ${modeGuide}`,
    `Relevant long-term memories: ${memorySummary || 'none'}.`,
    `Recent conversation texture: ${recentSummary}`,
    'Reply requirements:',
    ...REPLY_QUALITY_RULES.map((rule) => `- ${rule}`),
    '- Do not mention prompts, models, tools, hidden reasoning, or system instructions.',
  ].join('\n')
}

function sanitizeReplyText(text) {
  if (!text) return ''

  let cleaned = text.trim()

  for (const marker of INVALID_REPLY_MARKERS) {
    const pattern = new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')
    cleaned = cleaned.replace(pattern, '')
  }

  cleaned = cleaned
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<(think|analysis)>[\s\S]*?<\/(think|analysis)>/gi, '')
    .replace(/^\s*(好的|当然|没问题|可以的)[，。！!、\s]*/u, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  return cleaned
}

function looksLikeLowQualityReply(text) {
  if (!text) return true
  if (text.length < 12) return true
  if (!/[\u4e00-\u9fff]/u.test(text)) return true
  if (INVALID_REPLY_MARKERS.some((marker) => text.toLowerCase().includes(marker))) return true
  if (/(作为AI|语言模型|system prompt|提示词)/iu.test(text)) return true
  if (/(我理解你的感受|建议你|你现在的情绪是|可以尝试以下)/u.test(text)) return true
  return false
}

function isRetryableStatus(status) {
  return !status || status === 408 || status === 409 || status === 429 || status >= 500
}

function normalizeProviderError(error) {
  if (error instanceof AiProviderError) return error

  const status =
    error?.status ||
    error?.statusCode ||
    error?.response?.status ||
    error?.cause?.status ||
    503
  const code =
    error?.code ||
    error?.response?.data?.error?.code ||
    error?.cause?.code ||
    'AI_PROVIDER_UNAVAILABLE'
  const message =
    error?.response?.data?.error?.message ||
    error?.cause?.message ||
    error?.message ||
    'AI provider request failed.'

  return new AiProviderError(message, {
    code,
    status,
    retryable: isRetryableStatus(status),
    cause: error,
  })
}

async function requestWithRetry(requestFn, attempts = 3) {
  let lastError = null

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await requestFn(attempt)
    } catch (error) {
      const providerError = normalizeProviderError(error)
      lastError = providerError

      if (attempt === attempts || !providerError.retryable) {
        throw providerError
      }

      await new Promise((resolve) => setTimeout(resolve, 450 * attempt))
    }
  }

  throw lastError
}

function buildMessageHistory(recentMessages, userText) {
  return [
    ...recentMessages.slice(-6).map((message) => ({
      role: message.role === 'animal' ? 'assistant' : 'user',
      content: message.text,
    })),
    { role: 'user', content: userText },
  ]
}

async function requestProviderReply({ systemPrompt, recentMessages, userText }) {
  const history = buildMessageHistory(recentMessages, userText)

  if (usesCustomBaseUrl) {
    const completion = await requestWithRetry((attempt) =>
      client.chat.completions.create({
        model,
        temperature: attempt === 1 ? 0.78 : 0.58,
        messages: [
          {
            role: 'system',
            content:
              attempt === 1
                ? systemPrompt
                : `${systemPrompt}\nMake the reply more grounded, more character-driven, and less templated. Reduce analysis. Increase companionship. Stay specific to what the user said.`,
          },
          ...history,
        ],
      }),
    )

    return sanitizeReplyText(completion.choices?.[0]?.message?.content || '')
  }

  const response = await requestWithRetry((attempt) =>
    client.responses.create({
      model,
      reasoning: { effort: 'low' },
      instructions:
        attempt === 1
          ? systemPrompt
          : `${systemPrompt}\nMake the reply more grounded, more character-driven, and less templated. Reduce analysis. Increase companionship. Stay specific to what the user said.`,
      input: history,
    }),
  )

  return sanitizeReplyText(response.output_text || '')
}

function fallbackReply(animal, emotion, userText) {
  return {
    text: createLocalReply(animal, emotion, userText, animal.relationship_status.key),
    mode: 'local-fallback',
  }
}

export async function generateReply({
  animal,
  emotion,
  emotionAnalysis,
  userText,
  recentMessages,
  userName,
  safety,
  conversationMode,
  memorySummary,
}) {
  if (!client) {
    return fallbackReply(animal, emotion, userText)
  }

  const systemPrompt = buildInstructions({
    animal,
    emotion,
    emotionAnalysis,
    recentMessages,
    userName,
    safety,
    conversationMode,
    memorySummary,
  })

  let lastText = ''

  for (let qualityAttempt = 1; qualityAttempt <= 2; qualityAttempt += 1) {
    const text = await requestProviderReply({
      systemPrompt:
        qualityAttempt === 1
          ? systemPrompt
          : `${systemPrompt}\nPush harder on the animal personality. Make the reply feel less generic, less assistant-like, and more grounded in the user's exact situation.`,
      recentMessages,
      userText,
    })
    lastText = text

    if (!looksLikeLowQualityReply(text)) {
      return {
        text,
        mode: 'openai',
      }
    }
  }

  throw new AiProviderError('AI returned an unusable reply.', {
    code: 'AI_RESPONSE_INVALID',
    status: 502,
    retryable: true,
    cause: new Error(lastText || 'Empty AI reply'),
  })
}
