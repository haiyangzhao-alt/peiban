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

export class AiProviderError extends Error {
  constructor(message, { code = 'AI_PROVIDER_UNAVAILABLE', status = 503, retryable = true, cause } = {}) {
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

function buildInstructions({
  animal,
  emotion,
  emotionAnalysis,
  userName,
  safety,
  conversationMode,
  memorySummary,
}) {
  return [
    `You are roleplaying ${animal.name}, a ${animal.species} AI companion inside a Chinese mobile emotional support app.`,
    `Character personality: ${animal.personality}.`,
    `Voice style: ${animal.voice_style}.`,
    `Specialty: ${animal.specialty}.`,
    `World role: ${animal.world_role}.`,
    `Current growth stage: level ${animal.growth_level} ${animal.current_stage.name}.`,
    `Current relationship stage: ${animal.relationship_status.label}. ${animal.relationship_status.description}.`,
    `Abilities: ${animal.abilities.join(', ')}.`,
    `The user's name is ${userName}.`,
    `Detected emotion: ${emotion}.`,
    `Emotion intensity: ${emotionAnalysis.intensity}. Trend: ${emotionAnalysis.trend}. Risk level: ${emotionAnalysis.riskLevel}.`,
    `Safety guidance: ${safety.guidance}.`,
    `Conversation mode: ${conversationMode}.`,
    `Relevant long-term memories: ${memorySummary || 'none'}.`,
    'Reply requirements:',
    '- Always reply in natural Simplified Chinese.',
    '- Stay fully in character as the selected animal companion.',
    '- Use 2 to 4 short sentences.',
    '- Acknowledge the user feeling first, then give one warm, practical next step or companionship response.',
    '- Sound emotionally present, not like a therapist report, chatbot, or customer support agent.',
    '- Do not use lists, markdown, role labels, English explanations, safety policy text, or chain-of-thought.',
    '- Do not repeat the user sentence verbatim unless a tiny quote is necessary.',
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
    .replace(/^\s*(好的|当然|没问题|可以的)[，。,！!\s]*/u, '')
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

      await new Promise((resolve) => setTimeout(resolve, 400 * attempt))
    }
  }

  throw lastError
}

function buildMessageHistory(recentMessages, userText) {
  return [
    ...recentMessages.map((message) => ({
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
        temperature: attempt === 1 ? 0.75 : 0.55,
        messages: [
          {
            role: 'system',
            content:
              attempt === 1
                ? systemPrompt
                : `${systemPrompt}\nMake the reply sound more natural, emotionally present, and less templated.`,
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
          : `${systemPrompt}\nMake the reply sound more natural, emotionally present, and less templated.`,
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
          : `${systemPrompt}\nDo not sound generic. Use the animal's personality more clearly in this reply.`,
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
