// src/components/sections/Projects/Projects.jsx

import { useState } from 'react'
import { useLanguage } from '../../../context/LanguageContext'
import { getProjects } from '../../../data/projects'
import { 
  FiPlay, 
  FiX, 
  FiChevronLeft, 
  FiChevronRight 
} from 'react-icons/fi'
import './Projects.css'

const Projects = () => {
  const { t, language } = useLanguage()
  const [activeVideo, setActiveVideo] = useState(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [slideDirection, setSlideDirection] = useState('next')

  const projects = getProjects(language)

  // Gallery Navigation
  const goToSlide = (index, direction) => {
    if (isAnimating || index === currentSlide) return
    setSlideDirection(direction)
    setIsAnimating(true)

    setTimeout(() => {
      setCurrentSlide(index)
      setTimeout(() => setIsAnimating(false), 50)
    }, 200)
  }

  const nextSlide = () => {
    const newIndex = currentSlide === projects.length - 1 ? 0 : currentSlide + 1
    goToSlide(newIndex, 'next')
  }

  const prevSlide = () => {
    const newIndex = currentSlide === 0 ? projects.length - 1 : currentSlide - 1
    goToSlide(newIndex, 'prev')
  }

  const currentProject = projects[currentSlide]

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{t.projects.label}</span>
          <h2 className="section-title">
            {t.projects.title} <span className="highlight">{t.projects.titleHighlight}</span>
          </h2>
        </div>

        {/* ============ Main Screenshot Gallery ============ */}
        <div className="projects-gallery">
          <div className="gallery-container">
            {/* Navigation Arrow - Left */}
            <button className="gallery-nav gallery-nav-left" onClick={prevSlide}>
              <FiChevronLeft />
            </button>

            {/* Main Image */}
            <div className="gallery-showcase">
              <div className={`gallery-slide ${isAnimating ? `slide-${slideDirection}` : ''}`}>
                {currentProject.screenshot ? (
                  <img 
                    src={currentProject.screenshot} 
                    alt={currentProject.title}
                    className="gallery-image"
                  />
                ) : (
                  <div className="gallery-placeholder">
                    <span>{currentProject.title.charAt(0)}</span>
                  </div>
                )}
              </div>

              {/* Project Info Overlay */}
              <div className="gallery-info">
                <span className="gallery-index">0{currentSlide + 1}</span>
                <h3 className="gallery-title">{currentProject.title}</h3>
                <p className="gallery-description">{currentProject.description}</p>
                <div className="gallery-tech">
                  {currentProject.tech.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>
              </div>

              {/* Play Video Button */}
              <div className="gallery-actions">
                <button className="gallery-action play" onClick={() => setActiveVideo(currentProject.videoId)} title="Watch Video">
                  <FiPlay />
                </button>
              </div>
            </div>

            {/* Navigation Arrow - Right */}
            <button className="gallery-nav gallery-nav-right" onClick={nextSlide}>
              <FiChevronRight />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="gallery-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`gallery-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index, index > currentSlide ? 'next' : 'prev')}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div className="video-modal" onClick={() => setActiveVideo(null)}>
          <button className="modal-close" onClick={() => setActiveVideo(null)}>
            <FiX />
          </button>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
              title="Project Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects