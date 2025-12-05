// src/components/layout/Footer/Footer.jsx

import { useLanguage } from '../../../context/LanguageContext'
import './Footer.css'

const Footer = () => {
  const { transitionPhase } = useLanguage()

  return (
    <footer className={`footer ${transitionPhase}`}>
      <div className="container">
        <div className="footer-content">
          <p>© 2025 Muhammad Hamed Saleh</p>
          <p className="footer-tagline">Built with passion & AI</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer