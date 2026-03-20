import { Component, lazy, Suspense, useEffect, useState } from 'react'
import { CharacterSprite } from '../assets/characterPack.jsx'
import {
  getCharacterAnimationAsset,
  getSceneEventAsset,
  loadAnimationAsset,
} from './assetRegistry.js'

const LazyLottieRenderer = lazy(() => import('./LottieRenderer.jsx').then((module) => ({ default: module.LottieRenderer })))

class AnimationErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.warn('Animation renderer fallback', error)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }

    return this.props.children
  }
}

export function CharacterAnimation({ animalId, color, label, pose = 'idle', className = '', preferSvg = false }) {
  const asset = preferSvg ? null : getCharacterAnimationAsset(animalId, pose)
  const [loadedAsset, setLoadedAsset] = useState(null)

  useEffect(() => {
    let cancelled = false

    if (!asset) return () => {
      cancelled = true
    }

    void loadAnimationAsset(asset).then((animationData) => {
      if (!cancelled) setLoadedAsset({ cacheKey: asset.cacheKey, animationData })
    })

    return () => {
      cancelled = true
    }
  }, [asset])

  const animationData = asset && loadedAsset?.cacheKey === asset.cacheKey ? loadedAsset.animationData : null

  if (asset && animationData) {
    return (
      <AnimationErrorBoundary fallback={<CharacterSprite animalId={animalId} className={className} color={color} label={label} pose={pose} />}>
        <Suspense fallback={<CharacterSprite animalId={animalId} className={className} color={color} label={label} pose={pose} />}>
          <LazyLottieRenderer animationData={animationData} className={`lottie-character ${className}`.trim()} />
        </Suspense>
      </AnimationErrorBoundary>
    )
  }

  return <CharacterSprite animalId={animalId} className={className} color={color} label={label} pose={pose} />
}

export function SceneEventAnimation({ zone, children, className = '' }) {
  const asset = getSceneEventAsset(zone)
  const [loadedAsset, setLoadedAsset] = useState(null)

  useEffect(() => {
    let cancelled = false

    if (!asset) return () => {
      cancelled = true
    }

    void loadAnimationAsset(asset).then((animationData) => {
      if (!cancelled) setLoadedAsset({ cacheKey: asset.cacheKey, animationData })
    })

    return () => {
      cancelled = true
    }
  }, [asset])

  const animationData = asset && loadedAsset?.cacheKey === asset.cacheKey ? loadedAsset.animationData : null

  if (asset && animationData) {
    return (
      <AnimationErrorBoundary fallback={children}>
        <Suspense fallback={children}>
          <LazyLottieRenderer animationData={animationData} className={`lottie-scene-event ${className}`.trim()} />
        </Suspense>
      </AnimationErrorBoundary>
    )
  }

  return children
}
