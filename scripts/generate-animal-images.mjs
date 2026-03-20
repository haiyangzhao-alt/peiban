import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import dotenv from 'dotenv'
import OpenAI from 'openai'

dotenv.config()

const cwd = process.cwd()
const configPath = path.join(cwd, 'scripts', 'animal-image-jobs.json')
const templatePath = path.join(cwd, 'scripts', 'openai-image-request.template.json')

function resolveArg(name) {
  const index = process.argv.indexOf(name)
  return index >= 0 ? process.argv[index + 1] : null
}

function buildPrompt(config, animal, action) {
  const actionPrompt = config.actionPrompts[action]
  if (!actionPrompt) {
    throw new Error(`Unknown action "${action}" for ${animal.id}`)
  }

  return [
    config.stylePrompt,
    animal.characterPrompt,
    actionPrompt,
    'Output requirements:',
    '- keep exact same character identity',
    '- keep same color palette and body proportions',
    '- plain white background',
    '- no shadow on background',
    '- production-ready character sheet quality',
  ].join('\n\n')
}

function buildRequestBody(config, animal, action) {
  return {
    model: process.env.OPENAI_IMAGE_MODEL || config.model,
    prompt: buildPrompt(config, animal, action),
    size: config.size,
    quality: config.quality,
    background: config.background,
    output_format: config.output_format,
  }
}

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true })
}

async function writeJson(filePath, data) {
  await fs.writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8')
}

async function main() {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is required before generating images.')
  }

  const config = JSON.parse(await fs.readFile(configPath, 'utf8'))
  const template = JSON.parse(await fs.readFile(templatePath, 'utf8'))
  const client = new OpenAI({ apiKey })
  const animalFilter = resolveArg('--animal')
  const actionFilter = resolveArg('--action')
  const limit = Number(resolveArg('--limit') || 0)

  const outputRoot = path.join(cwd, config.sourceOutputRoot)
  await ensureDir(outputRoot)

  const jobs = []

  for (const animal of config.animals) {
    if (animalFilter && animal.id !== animalFilter) continue
    for (const action of animal.actions) {
      if (actionFilter && action !== actionFilter) continue
      jobs.push({ animal, action })
    }
  }

  const selectedJobs = limit > 0 ? jobs.slice(0, limit) : jobs
  if (!selectedJobs.length) {
    throw new Error('No generation jobs matched the provided filters.')
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    model: process.env.OPENAI_IMAGE_MODEL || config.model,
    jobs: [],
  }

  for (const job of selectedJobs) {
    const body = {
      ...template,
      ...buildRequestBody(config, job.animal, job.action),
    }

    const animalDir = path.join(outputRoot, job.animal.id)
    await ensureDir(animalDir)

    const imageFilename = `${job.animal.id}-${job.action}.png`
    const bodyFilename = `${job.animal.id}-${job.action}.request.json`
    const metadataFilename = `${job.animal.id}-${job.action}.meta.json`
    const imagePath = path.join(animalDir, imageFilename)
    const bodyPath = path.join(animalDir, bodyFilename)
    const metadataPath = path.join(animalDir, metadataFilename)

    await writeJson(bodyPath, body)

    const result = await client.images.generate(body)
    const imageBase64 = result.data?.[0]?.b64_json

    if (!imageBase64) {
      throw new Error(`Image API returned no base64 data for ${job.animal.id}/${job.action}`)
    }

    await fs.writeFile(imagePath, Buffer.from(imageBase64, 'base64'))

    const metadata = {
      animalId: job.animal.id,
      action: job.action,
      imagePath: path.relative(cwd, imagePath),
      requestPath: path.relative(cwd, bodyPath),
      createdAt: new Date().toISOString(),
      revisedPrompt: result.data?.[0]?.revised_prompt || null,
      model: body.model,
      size: body.size,
      quality: body.quality,
      background: body.background,
      output_format: body.output_format,
    }

    await writeJson(metadataPath, metadata)
    manifest.jobs.push(metadata)
    console.log(`generated ${job.animal.id}/${job.action} -> ${path.relative(cwd, imagePath)}`)
  }

  await writeJson(path.join(outputRoot, 'manifest.json'), manifest)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
