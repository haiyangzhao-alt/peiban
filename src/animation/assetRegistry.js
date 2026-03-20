export const animationRuntimeConfig = {
  preferredProvider: 'lottie',
  providers: ['lottie', 'svg'],
  version: '2026.03.16-r1',
}

const assetCache = new Map()

function createLottieAsset(kind, owner, action, version, loader) {
  return {
    provider: 'lottie',
    kind,
    owner,
    action,
    version,
    cacheKey: `${kind}:${owner}:${action}:${version}`,
    loader,
  }
}

const characterLottieAssets = {
  panda: {
    idle: createLottieAsset('character', 'panda', 'idle', '1.0.0', () => import('../assets/animations/lottie/characters/panda-idle.json')),
    wave: createLottieAsset('character', 'panda', 'wave', '1.0.0', () => import('../assets/animations/lottie/characters/panda-wave.json')),
  },
  cat: {
    rest: createLottieAsset('character', 'cat', 'rest', '1.0.0', () => import('../assets/animations/lottie/characters/cat-rest.json')),
  },
}

const sceneLottieAssets = {
  studio: {
    idle: createLottieAsset('scene', 'studio', 'idle', '1.0.0', () => import('../assets/animations/lottie/events/studio-read.json')),
  },
  outdoor: {
    idle: createLottieAsset('scene', 'outdoor', 'idle', '1.0.0', () => import('../assets/animations/lottie/events/outdoor-play.json')),
  },
}

export const characterAnimationManifest = {
  panda: {
    svg: { available: true, version: '1.0.0' },
    lottie: {
      available: true,
      version: '1.0.0',
      idle: characterLottieAssets.panda.idle,
      wave: characterLottieAssets.panda.wave,
    },
  },
  dog: {
    svg: { available: true, version: '1.0.0' },
    lottie: { available: false, version: '0.0.0' },
  },
  owl: {
    svg: { available: true, version: '1.0.0' },
    lottie: { available: false, version: '0.0.0' },
  },
  fox: {
    svg: { available: true, version: '1.0.0' },
    lottie: { available: false, version: '0.0.0' },
  },
  tiger: {
    svg: { available: true, version: '1.0.0' },
    lottie: { available: false, version: '0.0.0' },
  },
  cat: {
    svg: { available: true, version: '1.0.0' },
    lottie: {
      available: true,
      version: '1.0.0',
      rest: characterLottieAssets.cat.rest,
    },
  },
  rabbit: {
    svg: { available: true, version: '1.0.0' },
    lottie: { available: false, version: '0.0.0' },
  },
  dolphin: {
    svg: { available: true, version: '1.0.0' },
    lottie: { available: false, version: '0.0.0' },
  },
}

export const sceneEventManifest = {
  lounge: {
    svg: { available: true, version: '1.0.0' },
    lottie: { available: false, version: '0.0.0' },
  },
  studio: {
    svg: { available: true, version: '1.0.0' },
    lottie: { available: true, version: '1.0.0', idle: sceneLottieAssets.studio.idle },
  },
  sleep: {
    svg: { available: true, version: '1.0.0' },
    lottie: { available: false, version: '0.0.0' },
  },
  outdoor: {
    svg: { available: true, version: '1.0.0' },
    lottie: { available: true, version: '1.0.0', idle: sceneLottieAssets.outdoor.idle },
  },
}

export function resolveAnimationProvider(entry, action = 'idle') {
  if (!entry) return 'svg'
  for (const provider of animationRuntimeConfig.providers) {
    if (provider === 'lottie' && entry.lottie?.available && (entry.lottie?.[action] || entry.lottie?.idle)) {
      return 'lottie'
    }
    if (provider === 'svg' && entry.svg?.available) {
      return 'svg'
    }
  }
  return 'svg'
}

export function getCharacterAnimationAsset(animalId, action = 'idle') {
  const entry = characterAnimationManifest[animalId]
  if (!entry) return null
  if (!entry.lottie?.available) return null
  if (action === 'idle') return entry.lottie?.idle || null
  return entry.lottie?.[action] || null
}

export function getSceneEventAsset(zone, action = 'idle') {
  const entry = sceneEventManifest[zone]
  if (!entry) return null
  if (resolveAnimationProvider(entry, action) !== 'lottie') return null
  return entry.lottie?.[action] || entry.lottie?.idle || null
}

export async function loadAnimationAsset(asset) {
  if (!asset?.loader) return null
  if (!assetCache.has(asset.cacheKey)) {
    assetCache.set(
      asset.cacheKey,
      asset.loader().then((module) => module.default),
    )
  }
  return assetCache.get(asset.cacheKey)
}

export async function preloadAnimationAssets({ animals = [], scenes = [] } = {}) {
  const jobs = []

  for (const animal of animals) {
    const entry = characterAnimationManifest[animal]
    if (!entry?.lottie?.available) continue
    for (const value of Object.values(entry.lottie)) {
      if (value?.loader) jobs.push(loadAnimationAsset(value))
    }
  }

  for (const scene of scenes) {
    const entry = sceneEventManifest[scene]
    if (!entry?.lottie?.available) continue
    for (const value of Object.values(entry.lottie)) {
      if (value?.loader) jobs.push(loadAnimationAsset(value))
    }
  }

  await Promise.allSettled(jobs)
}

export function getAnimationVersionMap() {
  return {
    runtime: animationRuntimeConfig.version,
    characters: Object.fromEntries(
      Object.entries(characterAnimationManifest).map(([animalId, entry]) => [
        animalId,
        { svg: entry.svg?.version || null, lottie: entry.lottie?.version || null },
      ]),
    ),
    scenes: Object.fromEntries(
      Object.entries(sceneEventManifest).map(([sceneId, entry]) => [
        sceneId,
        { svg: entry.svg?.version || null, lottie: entry.lottie?.version || null },
      ]),
    ),
  }
}
