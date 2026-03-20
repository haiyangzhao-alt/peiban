import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const cwd = process.cwd()
const configPath = path.join(cwd, 'scripts', 'animal-image-jobs.json')

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true })
}

async function copyIfExists(sourcePath, targetPath) {
  try {
    await fs.copyFile(sourcePath, targetPath)
    return true
  } catch (error) {
    if (error.code === 'ENOENT') return false
    throw error
  }
}

async function main() {
  const config = JSON.parse(await fs.readFile(configPath, 'utf8'))
  const sourceRoot = path.join(cwd, config.sourceOutputRoot)
  const assetRoot = path.join(cwd, config.assetOutputRoot)
  const manifest = {
    generatedAt: new Date().toISOString(),
    sourceRoot: path.relative(cwd, sourceRoot),
    assetRoot: path.relative(cwd, assetRoot),
    animals: {},
  }

  await ensureDir(assetRoot)

  for (const animal of config.animals) {
    const animalSourceDir = path.join(sourceRoot, animal.id)
    const animalAssetDir = path.join(assetRoot, animal.id)
    await ensureDir(animalAssetDir)

    const actions = {}

    for (const action of animal.actions) {
      const imageName = `${animal.id}-${action}.png`
      const sourceImagePath = path.join(animalSourceDir, imageName)
      const targetImagePath = path.join(animalAssetDir, `${action}.png`)
      const copied = await copyIfExists(sourceImagePath, targetImagePath)

      if (!copied) continue

      const metadataName = `${animal.id}-${action}.meta.json`
      const sourceMetadataPath = path.join(animalSourceDir, metadataName)
      const targetMetadataPath = path.join(animalAssetDir, `${action}.meta.json`)
      await copyIfExists(sourceMetadataPath, targetMetadataPath)

      actions[action] = {
        image: path.relative(cwd, targetImagePath),
        metadata: path.relative(cwd, targetMetadataPath),
      }
    }

    if (Object.keys(actions).length) {
      manifest.animals[animal.id] = actions
    }
  }

  await fs.writeFile(path.join(assetRoot, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
  console.log(`organized assets -> ${path.relative(cwd, assetRoot)}`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
