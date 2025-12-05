// src/hooks/useLanguageTransition.js

import { useState } from 'react'

export const useLanguageTransition = (onLanguageChange) => {
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [transitionPhase, setTransitionPhase] = useState('idle') // idle, out, changing, in

  const startTransition = () => {
    if (isTransitioning) return // Prevent double clicks

    setIsTransitioning(true)
    setTransitionPhase('out')

    // Phase 1: Fade out content
    setTimeout(() => {
      setTransitionPhase('changing')

      // Phase 2: Change language
      onLanguageChange()

      // Phase 3: Fade in content
      setTimeout(() => {
        setTransitionPhase('in')

        // Phase 4: Complete
        setTimeout(() => {
          setTransitionPhase('idle')
          setIsTransitioning(false)
        }, 500)
      }, 100)
    }, 400)
  }

  return { isTransitioning, transitionPhase, startTransition }
}
