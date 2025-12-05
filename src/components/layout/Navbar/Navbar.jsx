// src/components/layout/Navbar/Navbar.jsx

import { useLanguage } from '../../../context/LanguageContext'
import { useScrollDirection } from '../../../hooks/useScrollDirection'
import './Navbar.css'

const Navbar = () => {
  const { language, toggleLanguage, isTransitioning, t } = useLanguage()
  const isVisible = useScrollDirection()

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#contact', label: t.nav.contact }
  ]

  return (
    <nav className={`navbar ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="nav-content">
        <a href="#home" className="logo">
          MH<span>.</span>
        </a>

        <div className="nav-links">
          {navLinks.map((link, i) => (
            <a key={i} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </div>

        <button
          className={`lang-btn ${isTransitioning ? 'disabled' : ''}`}
          onClick={toggleLanguage}
          disabled={isTransitioning}
        >
          <span className="lang-btn-text">
            {language === 'en' ? 'عربي' : 'EN'}
          </span>
          <svg className="lang-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        </button>
      </div>
    </nav>
  )
}

export default Navbar