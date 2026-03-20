import Lottie from 'lottie-react'

export function LottieRenderer({ animationData, className = '' }) {
  return (
    <Lottie
      animationData={animationData}
      autoplay
      className={className}
      loop
      rendererSettings={{ preserveAspectRatio: 'xMidYMid meet' }}
    />
  )
}
