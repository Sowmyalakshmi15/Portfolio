import React from 'react'
import Avatar from './Avatar'
import './Hero.css'

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  const handleDownloadResume = () => {
    window.open(
      'https://drive.google.com/file/d/1axEGkKG-pt2K2YbjK80eMdiH6zoB6eaJ/view?usp=drivesdk',
      '_blank'
    )
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-left">
          <Avatar />
        </div>
        <div className="hero-right">
          <h1 className="hero-name">Sowmyalakshmi N</h1>
          <h2 className="hero-title">
            Full Stack Developer & AI Enthusiast
          </h2>
          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
            >
              View Projects
            </button>
            <button
              className="btn btn-outline"
              onClick={() => scrollToSection('contact')}
            >
              Contact
            </button>
          </div>
        </div>
      </div>
      <div className="hero-comment code-font">
        <pre>{`/*
 * Built by Sowmyalakshmi N
 * Turning ideas into working systems
 */`}</pre>
      </div>
    </section>
  )
}

export default Hero

