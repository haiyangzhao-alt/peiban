import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import { defaultUser } from '../shared/mvpData.js'
import {
  applyCheckIn,
  claimGrowthMilestone,
  getAnimalForPrompt,
  getCurrentUserId,
  getBootstrap,
  getEmotionRecords,
  getRecentMessages,
  getUserMemories,
  hasDatabase,
  initStore,
  loginUser,
  placeHomeFurniture,
  purchaseHomeFurniture,
  registerUser,
  saveEmotionRecord,
  saveChatTurn,
  saveChatAnalytics,
  switchHomeThemeForUser,
  upsertUserMemories,
  updateUserProfile,
} from './db.js'
import { AiProviderError, getOpenAIBaseUrl, getOpenAIModel, hasOpenAI } from './openai.js'
import { processChat } from './chatEngine.js'

const app = express()
const port = Number(process.env.PORT || 8787)
const host = process.env.HOST || '0.0.0.0'
const corsOrigin = process.env.CORS_ORIGIN?.trim()

app.use(
  cors(
    corsOrigin
      ? {
          origin: corsOrigin.split(',').map((item) => item.trim()),
        }
      : undefined,
  ),
)
app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.json({
    ok: true,
    database: hasDatabase() ? 'postgres' : 'memory',
    openai: hasOpenAI(),
    model: getOpenAIModel(),
    baseUrl: getOpenAIBaseUrl(),
  })
})

app.get('/api/bootstrap', async (request, response, next) => {
  try {
    const selectedAnimalId =
      request.query.animalId?.toString() || defaultUser.preferred_animal
    const payload = await getBootstrap(getCurrentUserId(), selectedAnimalId)
    response.json(payload)
  } catch (error) {
    next(error)
  }
})

app.post('/api/auth/register', async (request, response, next) => {
  try {
    const payload = await registerUser(request.body)
    response.status(201).json(payload)
  } catch (error) {
    next(error)
  }
})

app.post('/api/auth/login', async (request, response, _next) => {
  try {
    const payload = await loginUser(request.body)
    response.json(payload)
  } catch (error) {
    response.status(401).json({ error: error.message })
  }
})

app.put('/api/user/profile', async (request, response, _next) => {
  try {
    const payload = await updateUserProfile(getCurrentUserId(), request.body)
    response.json(payload)
  } catch (error) {
    _next(error)
  }
})

app.post('/api/chat', async (request, response, next) => {
  try {
    const { animalId, message } = request.body

    if (!animalId || !message?.trim()) {
      return response.status(400).json({ error: 'animalId and message are required.' })
    }

    const currentUserId = getCurrentUserId()
    const recentMessages = await getRecentMessages(currentUserId, animalId)
    const animal = await getAnimalForPrompt(animalId, currentUserId)
    const memories = await getUserMemories(currentUserId, animalId)
    const previousEmotionRecords = await getEmotionRecords(currentUserId, 12)
    const result = await processChat({
      animal,
      userText: message.trim(),
      userProfile: request.body.userProfile || defaultUser.emotional_profile,
      recentMessages,
      memories,
      userName: request.body.userName || defaultUser.name,
      previousEmotionRecords,
    })

    await upsertUserMemories(currentUserId, result.extractedMemories)
    await saveEmotionRecord(currentUserId, {
      animal_id: animalId,
      primary_emotion: result.emotionAnalysis.primaryEmotion,
      sub_emotions: result.emotionAnalysis.subEmotions,
      intensity: result.emotionAnalysis.intensity,
      valence: result.emotionAnalysis.valence,
      arousal: result.emotionAnalysis.arousal,
      trend: result.emotionAnalysis.trend,
      risk_level: result.emotionAnalysis.riskLevel,
      recommended_animal_id: result.emotionAnalysis.recommendedAnimalId,
      intervention_plan: result.emotionAnalysis.interventionPlan,
      source_message: message.trim(),
    })
    await saveChatAnalytics(currentUserId, {
      animal_id: animalId,
      emotion: result.emotion,
      safety_level: result.safety.level,
      conversation_mode: result.conversationMode,
      memory_hits: [...memories, ...result.extractedMemories]
        .map((memory) => memory.content)
        .slice(0, 5),
      reply_mode: result.replyMode,
    })

    const session = await saveChatTurn({
      userId: currentUserId,
      animalId,
      userText: message.trim(),
      emotion: result.emotion,
      assistantText: result.reply,
    })

    return response.json({
      emotion: result.emotion,
      reply: result.reply,
      chatMeta: {
        safety: result.safety,
        conversationMode: result.conversationMode,
        extractedMemories: result.extractedMemories,
        replyMode: result.replyMode,
        emotionAnalysis: result.emotionAnalysis,
      },
      selectedAnimal: animal,
      session,
    })
  } catch (error) {
    if (error instanceof AiProviderError) {
      return response.status(error.status).json({
        error: error.message,
        code: error.code,
        retryable: error.retryable,
      })
    }
    return next(error)
  }
})

app.post('/api/checkin', async (request, response, next) => {
  try {
    const animalId = request.body.animalId || defaultUser.preferred_animal
    const session = await applyCheckIn(getCurrentUserId(), animalId)
    response.json(session)
  } catch (error) {
    next(error)
  }
})

app.post('/api/home/purchase', async (request, response, next) => {
  try {
    const animalId = request.body.animalId || defaultUser.preferred_animal
    const session = await purchaseHomeFurniture(getCurrentUserId(), animalId, request.body.itemId)
    response.json(session)
  } catch (error) {
    next(error)
  }
})

app.post('/api/home/place', async (request, response, next) => {
  try {
    const animalId = request.body.animalId || defaultUser.preferred_animal
    const session = await placeHomeFurniture(
      getCurrentUserId(),
      animalId,
      request.body.itemId,
      request.body.zone,
    )
    response.json(session)
  } catch (error) {
    next(error)
  }
})

app.post('/api/home/theme', async (request, response, next) => {
  try {
    const animalId = request.body.animalId || defaultUser.preferred_animal
    const session = await switchHomeThemeForUser(getCurrentUserId(), animalId, request.body.themeId)
    response.json(session)
  } catch (error) {
    next(error)
  }
})

app.post('/api/growth/claim', async (request, response, next) => {
  try {
    const animalId = request.body.animalId || defaultUser.preferred_animal
    const session = await claimGrowthMilestone(
      getCurrentUserId(),
      animalId,
      request.body.milestoneKey,
    )
    response.json(session)
  } catch (error) {
    next(error)
  }
})

app.use((error, _request, response, _next) => {
  console.error(error)
  if (error instanceof AiProviderError) {
    return response.status(error.status).json({
      error: error.message,
      code: error.code,
      retryable: error.retryable,
    })
  }
  response.status(500).json({
    error: 'Internal server error.',
    details: error.message,
  })
})

initStore()
  .then(() => {
    app.listen(port, host, () => {
      console.log(`PeiBan server listening on http://${host}:${port}`)
    })
  })
  .catch((error) => {
    console.error('Failed to initialize store:', error)
    process.exit(1)
  })
