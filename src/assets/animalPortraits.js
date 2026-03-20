const pngPortraitModules = import.meta.glob('./animal-portraits-transparent/*.png', {
  eager: true,
  import: 'default',
})

const webpPortraitModules = import.meta.glob('./animal-portraits-webp/*.webp', {
  eager: true,
  import: 'default',
})

export const animalPortraits = {}

for (const [path, asset] of Object.entries(pngPortraitModules)) {
  const fileName = path.split('/').pop() ?? ''
  const name = fileName.replace(/\.png$/i, '')
  animalPortraits[name] = asset
}

for (const [path, asset] of Object.entries(webpPortraitModules)) {
  const fileName = path.split('/').pop() ?? ''
  const name = fileName.replace(/\.webp$/i, '')
  animalPortraits[name] = asset
}

export function getAnimalPortrait(animalId) {
  return animalPortraits[animalId] ?? null
}

export function hasAnimalPortrait(animalId) {
  return Boolean(getAnimalPortrait(animalId))
}
