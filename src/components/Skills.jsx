import React, { useState, useRef, useEffect } from 'react'
import './Skills.css'

const Skills = () => {
  const sliderRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['Java', 'C', 'Python', 'HTML', 'CSS'],
    },
    {
      title: 'Databases',
      skills: ['SQL', 'MySQL', 'MongoDB'],
    },
    {
      title: 'Web & Backend',
      skills: ['JavaScript', 'Node.js', 'Express.js', 'Streamlit'],
    },
    {
      title: 'Other Technical Skills',
      skills: ['UI/UX Basics', 'RESTful APIs', 'JWT Authentication', 'OCR Integration', 'NLP Concepts'],
    },
    {
      title: 'Soft Skills',
      skills: ['Leadership', 'Public Speaking', 'Problem Solving', 'Critical Thinking', 'Event Management'],
    },
  ]

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % skillCategories.length)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + skillCategories.length) % skillCategories.length)
  }

  const goToCard = (index) => {
    setCurrentIndex(index)
  }

  useEffect(() => {
    if (sliderRef.current) {
      const cards = sliderRef.current.querySelectorAll('.skill-card')
      if (cards[currentIndex]) {
        const card = cards[currentIndex]
        card.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        })
      }
    }
  }, [currentIndex])

  return (
    <section id="skills" className="skills">
      <div className="section-header">
        <h2 className="section-title">Technical Skills</h2>
        <div className="section-divider"></div>
      </div>
      <div className="skills-slider-container">
        <button className="nav-button nav-button-prev" onClick={goToPrevious} aria-label="Previous">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <div className="skills-slider-wrapper">
          <div className="skills-slider" ref={sliderRef}>
            {skillCategories.map((category, index) => (
              <div key={index} className="skill-card">
                <h3 className="skill-category-title">{category.title}</h3>
                <div className="skill-tags">
                  {category.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <button className="nav-button nav-button-next" onClick={goToNext} aria-label="Next">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
      <div className="skills-dots">
        {skillCategories.map((_, index) => (
          <button
            key={index}
            className={`skill-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToCard(index)}
            aria-label={`Go to ${skillCategories[index].title}`}
          ></button>
        ))}
      </div>
    </section>
  )
}

export default Skills
