import React from 'react'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'ToS Decoder – AI-Powered Terms of Service Analyzer',
      category: 'AI | NLP | Web Application',
      status: 'Completed',
      complexity: '●●●●○',
      description:
        'Developed an AI-driven web application that simplifies complex Terms of Service documents into plain-English summaries, reducing manual review time by approximately 80%.',
      highlights: [
        'Supports PDFs, images using OCR, and raw text input',
        'Extracts key insights and flags legal risks with severity levels',
        'Document-level question answering',
        'Real-time processing indicators',
      ],
      techStack: ['Python', 'Streamlit', 'Google Gemini API', 'OCR', 'NLP', 'HTML', 'CSS'],
      githubLink: 'https://github.com/Sowmyalakshmi15/tos-decoder',
    },
    {
      title: 'Scholarship Eligibility Finder',
      category: 'DBMS | Full-Stack Web Application',
      status: 'Completed',
      complexity: '●●●○○',
      description:
        'Developed a full-stack web application to match students with eligible scholarships using optimized SQL queries and a structured MySQL database.',
      highlights: [
        'Secure authentication and backend validation',
        'Automated email communication using Nodemailer',
        'Responsive and user-friendly UI',
      ],
      techStack: [
        'HTML',
        'CSS',
        'JavaScript',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MySQL',
        'SQL',
        'JWT',
        'Nodemailer',
      ],
      githubLink: 'https://github.com/Sowmyalakshmi15/DBMS_project',
    },
    {
      title: 'Crowdsourced Civic Issue Reporting System',
      category: 'Web Application | Hackathon Project',
      status: 'In Progress',
      complexity: '●●○○○',
      description:
        'Developing a web application that enables citizens to report, track, and upvote civic issues through crowdsourced public inputs as part of Smart India Hackathon (SIH).',
      highlights: [],
      techStack: [],
      githubLink: null,
    },
  ]

  return (
    <section id="projects" className="projects">
      <div className="section-header">
        <h2 className="section-title">Projects</h2>
        <div className="section-divider"></div>
      </div>
      <div className="projects-content">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-header">
              <div className="project-title-section">
                <h3 className="project-title">{project.title}</h3>
                <div className="project-category">{project.category}</div>
              </div>
              <div className="project-meta">
                <span className="project-complexity code-font">{project.complexity}</span>
                <span
                  className={`project-status ${project.status === 'Completed' ? 'completed' : 'in-progress'}`}
                >
                  {project.status}
                </span>
              </div>
            </div>
            <p className="project-description">{project.description}</p>
            {project.highlights && project.highlights.length > 0 && (
              <div className="project-highlights">
                <div className="highlights-label">Key Highlights:</div>
                <ul className="highlights-list">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              </div>
            )}
            {project.techStack && project.techStack.length > 0 && (
              <div className="project-tech">
                <div className="tech-label">Tech Stack:</div>
                <div className="tech-tags">
                  {project.techStack.map((tech, idx) => (
                    <span key={idx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Source Code
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects

