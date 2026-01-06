import React, { useState, useEffect, useRef } from 'react'
import './Avatar.css'

const Avatar = () => {
  const svgRef = useRef(null)
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 })
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!svgRef.current) return

      const rect = svgRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const deltaX = (e.clientX - centerX) / rect.width
      const deltaY = (e.clientY - centerY) / rect.height

      // Limit eye movement to subtle range
      const maxMove = 2
      setEyePosition({
        x: Math.max(-maxMove, Math.min(maxMove, deltaX * maxMove)),
        y: Math.max(-maxMove, Math.min(maxMove, deltaY * maxMove)),
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const projectCards = document.querySelectorAll('.project-card')
    
    const handleMouseEnter = () => setIsFocused(true)
    const handleMouseLeave = () => setIsFocused(false)

    projectCards.forEach((card) => {
      card.addEventListener('mouseenter', handleMouseEnter)
      card.addEventListener('mouseleave', handleMouseLeave)
    })

    return () => {
      projectCards.forEach((card) => {
        card.removeEventListener('mouseenter', handleMouseEnter)
        card.removeEventListener('mouseleave', handleMouseLeave)
      })
    }
  }, [])

  return (
    <div className="avatar-container">
      <svg
        ref={svgRef}
        width="400"
        height="400"
        viewBox="0 0 200 200"
        className={`avatar-svg ${isFocused ? 'focused' : ''}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="head">
          <rect
            x="30"
            y="40"
            width="140"
            height="140"
            rx="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <g id="hair">
          <rect
            x="40"
            y="30"
            width="120"
            height="30"
            rx="8"
            fill="currentColor"
          />
        </g>
        <g id="glasses">
          <rect
            x="50"
            y="80"
            width="50"
            height="40"
            rx="6"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="100"
            y="80"
            width="50"
            height="40"
            rx="6"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="100"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
        <g id="eyes" transform={`translate(${eyePosition.x}, ${eyePosition.y})`}>
          <circle cx="75" cy="100" r="6" fill="currentColor" />
          <circle cx="125" cy="100" r="6" fill="currentColor" />
        </g>
        <g id="mouth">
          <path
            d="M 70 150 Q 100 165 130 150"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  )
}

export default Avatar

