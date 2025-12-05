// src/components/sections/Hero/Hero.jsx

import { useLanguage } from '../../../context/LanguageContext'
import { FiArrowDownRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import './Hero.css'

const Hero = () => {
  const { t } = useLanguage()

  const socials = [
    { icon: FiGithub, href: 'https://github.com/', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://linkedin.com/', label: 'LinkedIn' },
    { icon: FiMail, href: 'mailto:your@email.com', label: 'Email' }
  ]

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-greeting">{t.hero.greeting}</p>
            <h1 className="hero-name">{t.hero.name}</h1>
            <h2 className="hero-title">{t.hero.title}</h2>
            <p className="hero-subtitle">{t.hero.subtitle}</p>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              {t.hero.cta}
              <FiArrowDownRight />
            </a>
            <a href="#contact" className="btn btn-outline">
              {t.hero.contact}
            </a>
          </div>

          <div className="hero-socials">
            {socials.map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <social.icon />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-circle">
            <span>MH</span>
          </div>
          <div className="visual-orbit"></div>
        </div>
      </div>

      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}

export default Hero