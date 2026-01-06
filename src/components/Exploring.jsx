import React from 'react'
import './Exploring.css'

const Exploring = () => {
  const exploring = [
    'Scalable full stack system design and architecture',
    'Cloud platforms and services for deployment and scalability',
    'Generative AI concepts and AI-powered application development',
  ]

  return (
    <section id="exploring" className="exploring">
      <div className="section-header">
        <h2 className="section-title">Currently Exploring</h2>
        <div className="section-divider"></div>
      </div>
      <div className="exploring-content">
        <div className="exploring-grid">
          {exploring.map((item, index) => (
            <div key={index} className="exploring-card">
              <div className="exploring-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="6" x2="12" y2="12"></line>
                  <line x1="16" y1="10" x2="12" y2="12"></line>
                </svg>
              </div>
              <p className="exploring-text">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Exploring

