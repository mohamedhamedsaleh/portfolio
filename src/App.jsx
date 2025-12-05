// src/App.jsx

import { LanguageProvider, useLanguage } from './context/LanguageContext'
import Navbar from './components/layout/Navbar/Navbar'
import CircularMenu from './components/layout/CircularMenu/CircularMenu'
import LanguageTransition from './components/layout/LanguageTransition/LanguageTransition'
import Footer from './components/layout/Footer/Footer'
import Hero from './components/sections/Hero/Hero'
import About from './components/sections/About/About'
import Skills from './components/sections/Skills/Skills'
import Projects from './components/sections/Projects/Projects'
import Contact from './components/sections/Contact/Contact'
import './App.css'

const AppContent = () => {
  const { transitionPhase } = useLanguage()

  return (
    <div className="app">
      <LanguageTransition />
      <Navbar />
      <CircularMenu />

      <main className={`main-content ${transitionPhase}`}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

const App = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

export default App