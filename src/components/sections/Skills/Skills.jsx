// src/components/sections/Skills/Skills.jsx

import { useLanguage } from '../../../context/LanguageContext'
import { 
  FaReact, FaHtml5, FaCss3Alt, FaJs 
} from 'react-icons/fa'
import { 
  SiTypescript, SiVite, SiTailwindcss, SiNextdotjs, SiFramer 
} from 'react-icons/si'
import { TbApi } from 'react-icons/tb'
import './Skills.css'

const Skills = () => {
  const { t } = useLanguage()

  const skills = [
    { name: 'React', icon: <FaReact /> },
    { name: 'TypeScript', icon: <SiTypescript /> },
    { name: 'JavaScript', icon: <FaJs /> },
    { name: 'HTML5', icon: <FaHtml5 /> },
    { name: 'CSS3', icon: <FaCss3Alt /> },
    { name: 'Vite', icon: <SiVite /> },
    { name: 'Tailwind', icon: <SiTailwindcss /> },
    { name: 'Next.js', icon: <SiNextdotjs /> },
    { name: 'REST API', icon: <TbApi /> },
    { name: 'Framer Motion', icon: <SiFramer /> }
  ]

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{t.skills.label}</span>
          <h2 className="section-title">
            {t.skills.title} <span className="highlight">{t.skills.titleHighlight}</span>
          </h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-icon">{skill.icon}</div>
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills