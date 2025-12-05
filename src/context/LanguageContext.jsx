// src/context/LanguageContext.jsx

import { createContext, useContext, useState, useCallback } from 'react'
import { translations } from '../data/translations'

const LanguageContext = createContext(null)

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [transitionPhase, setTransitionPhase] = useState('idle')

  const toggleLanguage = useCallback(() => {
    if (isTransitioning) return

    setIsTransitioning(true)
    setTransitionPhase('out')

    setTimeout(() => {
      setTransitionPhase('changing')
      
      setLanguage(prev => {
        const newLang = prev === 'en' ? 'ar' : 'en'
        document.body.classList.toggle('rtl', newLang === 'ar')
        return newLang
      })

      setTimeout(() => {
        setTransitionPhase('in')
        
        setTimeout(() => {
          setTransitionPhase('idle')
          setIsTransitioning(false)
        }, 500)
      }, 100)
    }, 400)
  }, [isTransitioning])

  const value = {
    language,
    toggleLanguage,
    isTransitioning,
    transitionPhase,
    t: translations[language]
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}