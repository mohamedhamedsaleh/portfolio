// src/components/layout/LanguageTransition/LanguageTransition.jsx

import { useLanguage } from '../../../context/LanguageContext'
import './LanguageTransition.css'

const LanguageTransition = () => {
  const { language, transitionPhase } = useLanguage()

  return (
    <div className={`lang-transition-overlay ${transitionPhase}`}>
      <div className="transition-circle"></div>
      <span className="transition-text">
        {language === 'en' ? 'English' : 'عربي'}
      </span>
    </div>
  )
}

export default LanguageTransition