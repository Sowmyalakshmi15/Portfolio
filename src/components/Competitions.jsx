import React, { useState, useEffect, useRef } from 'react'
import './Competitions.css'

const Competitions = () => {
  const sliderRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const competitions = [
    {
      title: 'GenAI Buildathon Workshop',
      date: 'Aug 2025',
      organization: 'OpenAI Academy & NxtWave',
      description: 'Hands-on experience in GPT-based application development and AI integration fundamentals',
    },
    {
      title: 'Paper Presentation – Invente\'25',
      date: 'Sep 2025',
      organization: 'SSN College of Engineering',
      description: 'Presented a paper titled "AI Tool for Simplifying Terms of Service Agreements"',
    },
    {
      title: 'Smart India Hackathon',
      date: 'Sep 2025',
      organization: 'National-level hackathon participant',
      description: 'Developed a civic-tech web application for issue reporting',
    },
  ]

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % competitions.length)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + competitions.length) % competitions.length)
  }

  const goToCard = (index) => {
    setCurrentIndex(index)
  }

  useEffect(() => {
    if (sliderRef.current) {
      const cards = sliderRef.current.querySelectorAll('.competition-card')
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
    <section id="competitions" className="competitions">
      <div className="section-header">
        <h2 className="section-title">Competitions & Workshops</h2>
        <div className="section-divider"></div>
      </div>
      <div className="competitions-slider-container">
        <button className="nav-button nav-button-prev" onClick={goToPrevious} aria-label="Previous">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <div className="competitions-slider-wrapper">
          <div className="competitions-slider" ref={sliderRef}>
            {competitions.map((competition, index) => (
              <div key={index} className="competition-card">
                <div className="competition-header">
                  <h3 className="competition-title">{competition.title}</h3>
                  <span className="competition-date">{competition.date}</span>
                </div>
                <div className="competition-organization">{competition.organization}</div>
                <p className="competition-description">{competition.description}</p>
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
      <div className="competitions-dots">
        {competitions.map((_, index) => (
          <button
            key={index}
            className={`competition-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToCard(index)}
            aria-label={`Go to ${competitions[index].title}`}
          ></button>
        ))}
      </div>
    </section>
  )
}

export default Competitions
