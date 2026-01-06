import React, { useState, useEffect, useRef } from 'react'
import './Education.css'

const Education = () => {
  const sliderRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const education = [
    {
      degree: 'B.E Computer Science and Engineering',
      institution: 'Rajalakshmi Engineering College, Chennai, India',
      cgpa: 'CGPA: 8.75',
      graduation: 'Expected Graduation: May 2028',
      achievements: null,
    },
    {
      degree: 'HSE – Mathematics and Computer Science',
      institution: 'M.L.M. Mamallan Matric Higher Secondary School, Kanchipuram',
      percentage: 'Percentage: 97.8',
      year: 'Year: March 2024',
      achievements: ['Centum in Computer Science', 'First in Physics'],
    },
    {
      degree: 'SSLC',
      institution: 'M.L.M. Mamallan Matric Higher Secondary School, Kanchipuram',
      percentage: 'Percentage: 98.4',
      year: 'Year: March 2022',
      achievements: ['Centum in Mathematics and Social Science'],
    },
  ]

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % education.length)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + education.length) % education.length)
  }

  const goToCard = (index) => {
    setCurrentIndex(index)
  }

  useEffect(() => {
    if (sliderRef.current) {
      const cards = sliderRef.current.querySelectorAll('.education-card')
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
    <section id="education" className="education">
      <div className="section-header">
        <h2 className="section-title">Education</h2>
        <div className="section-divider"></div>
      </div>
      <div className="education-slider-container">
        <button className="nav-button nav-button-prev" onClick={goToPrevious} aria-label="Previous">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <div className="education-slider-wrapper">
          <div className="education-slider" ref={sliderRef}>
            {education.map((edu, index) => (
              <div key={index} className="education-card">
                <div className="education-header">
                  <h3 className="education-degree">{edu.degree}</h3>
                  <div className="education-institution">{edu.institution}</div>
                </div>
                <div className="education-details">
                  {edu.cgpa && <div className="education-metric">{edu.cgpa}</div>}
                  {edu.percentage && <div className="education-metric">{edu.percentage}</div>}
                  {edu.graduation && <div className="education-metric">{edu.graduation}</div>}
                  {edu.year && <div className="education-metric">{edu.year}</div>}
                </div>
                {edu.achievements && edu.achievements.length > 0 && (
                  <div className="education-achievements">
                    <div className="achievements-label">Achievements:</div>
                    <ul className="achievements-list">
                      {edu.achievements.map((achievement, idx) => (
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                )}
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
      <div className="education-dots">
        {education.map((_, index) => (
          <button
            key={index}
            className={`education-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToCard(index)}
            aria-label={`Go to education ${index + 1}`}
          ></button>
        ))}
      </div>
    </section>
  )
}

export default Education
