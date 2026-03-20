import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const cwd = process.cwd()
const configPath = path.join(cwd, 'scripts', 'animal-image-jobs.json')
const templatePath = path.join(cwd, 'scripts', 'openai-image-request.template.json')

function resolveArg(name) {
  const index = process.argv.indexOf(name)
  return index >= 0 ? process.argv[index + 1] : null
}

function buildPrompt(config, animal, action) {
  return [
    config.stylePrompt,
    animal.characterPrompt,
    config.actionPrompts[action],
    'Output requirements:',
    '- keep exact same character identity',
    '- keep same color palette and body proportions',
    '- plain white background',
    '- no shadow on background',
    '- production-ready character sheet quality',
  ].join('\n\n')
}

async function main() {
  const animalId = resolveArg('--animal')
  const action = resolveArg('--action') || 'idle'

  if (!animalId) {
    throw new Error('Usage: node scripts/render-openai-image-body.mjs --animal panda --action idle')
  }

  const config = JSON.parse(await fs.readFile(configPath, 'utf8'))
  const template = JSON.parse(await fs.readFile(templatePath, 'utf8'))
  const animal = config.animals.find((entry) => entry.id === animalId)

  if (!animal) {
    throw new Error(`Unknown animal "${animalId}"`)
  }

  if (!config.actionPrompts[action]) {
    throw new Error(`Unknown action "${action}"`)
  }

  const body = {
    ...template,
    model: config.model,
    prompt: buildPrompt(config, animal, action),
    size: config.size,
    quality: config.quality,
    background: config.background,
    output_format: config.output_format,
  }

  process.stdout.write(`${JSON.stringify(body, null, 2)}\n`)
}

main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
