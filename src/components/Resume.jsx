import React from 'react'
import './Resume.css'

const Resume = () => {
  const handleDownloadResume = () => {
    window.open(
      'https://drive.google.com/file/d/1axEGkKG-pt2K2YbjK80eMdiH6zoB6eaJ/view?usp=drivesdk',
      '_blank'
    )
  }

  return (
    <section id="resume" className="resume">
      <div className="section-header">
        <h2 className="section-title">Resume</h2>
        <div className="section-divider"></div>
      </div>
      <div className="resume-content">
        <p className="resume-description">
          Download my resume to view my complete professional profile, including detailed 
          experience, skills, and achievements.
        </p>
        <button className="resume-download-btn" onClick={handleDownloadResume}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Download Resume
        </button>
      </div>
    </section>
  )
}

export default Resume

