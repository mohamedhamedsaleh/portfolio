// src/components/layout/CircularMenu/CircularMenu.jsx

import { useState } from 'react'
import { useLanguage } from '../../../context/LanguageContext'
import './CircularMenu.css'

const CircularMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { language, toggleLanguage, isTransitioning, t } = useLanguage()

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#contact', label: t.nav.contact }
  ]

  const handleLinkClick = () => {
    setIsOpen(false)
  }

  const handleLanguageToggle = () => {
    toggleLanguage()
    setIsOpen(false)
  }

  return (
    <div className={`circular-menu ${isOpen ? 'open' : ''}`}>
      <button
        className="menu-trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <span className="trigger-line"></span>
        <span className="trigger-line"></span>
      </button>

      <div className="menu-circle"></div>

      <div className="menu-items">
        {navLinks.map((link, i) => (
          <a
            key={i}
            href={link.href}
            onClick={handleLinkClick}
            style={{ '--delay': `${0.3 + i * 0.05}s` }}
          >
            {link.label}
          </a>
        ))}
        <button
          className={`menu-lang-btn ${isTransitioning ? 'disabled' : ''}`}
          onClick={handleLanguageToggle}
          disabled={isTransitioning}
          style={{ '--delay': `${0.3 + navLinks.length * 0.05}s` }}
        >
          {language === 'en' ? 'عربي' : 'English'}
        </button>
      </div>
    </div>
  )
}

export default CircularMenu