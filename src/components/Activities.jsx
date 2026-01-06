import React from 'react'
import './Activities.css'

const Activities = () => {
  const activities = [
    'Active member of Women Techmakers (WTM) Club of REC in the event management domain',
    'Hosted multiple school events, confidently addressing large audiences and managing stage proceedings',
  ]

  return (
    <section id="activities" className="activities">
      <div className="section-header">
        <h2 className="section-title">Activities & Experience</h2>
        <div className="section-divider"></div>
      </div>
      <div className="activities-content">
        <div className="activities-list">
          {activities.map((activity, index) => (
            <div key={index} className="activity-item">
              <div className="activity-icon">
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
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <p className="activity-text">{activity}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Activities

