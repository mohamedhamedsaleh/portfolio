// src/components/sections/About/About.jsx

import { useLanguage } from '../../../context/LanguageContext'
import './About.css'

const About = () => {
  const { t } = useLanguage()

  const stats = [
    { value: '4+', label: t.about.experience },
    { value: '100%', label: t.about.satisfaction },
    { value: '24/7', label: t.about.support }
  ]

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-grid">
          {/* Left - Stats */}
          <div className="about-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Right - Content */}
          <div className="about-content">
            <div className="section-header">
              <span className="section-label">{t.about.label}</span>
              <h2 className="section-title">
                {t.about.title} <span className="highlight">{t.about.titleHighlight}</span>
              </h2>
            </div>
            <p className="about-description">{t.about.description}</p>
            
            <a href="#contact" className="about-link">
              Let's talk about your project
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
