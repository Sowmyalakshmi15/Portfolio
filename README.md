# Portfolio Website - Sowmyalakshmi N

A modern, fully responsive personal portfolio website showcasing projects, skills, education, and professional experience.

## Features

- 🎨 Modern, clean UI with smooth animations
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🚀 Built with React and Vite
- 🎯 Smooth scroll navigation
- 🔗 All external links open in new tabs
- 📧 Contact form with email integration
- 🎭 Sticky navigation bar with active section highlighting

## Tech Stack

- React 18
- Vite
- CSS3 (Custom properties, Flexbox, Grid)
- JavaScript (ES6+)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio_project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Deployment

This portfolio is ready to be deployed on:

- **GitHub Pages**: Use the `dist` folder after building
- **Vercel**: Connect your repository and deploy
- **Netlify**: Drag and drop the `dist` folder or connect your repository

## Project Structure

```
portfolio_project/
├── public/
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Activities.jsx
│   │   ├── Competitions.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Exploring.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Sections

1. **Hero** - Introduction with CTA buttons
2. **About Me** - Professional summary
3. **Skills** - Technical and soft skills
4. **Education** - Academic qualifications
5. **Projects** - Portfolio projects with GitHub links
6. **Activities & Experience** - Professional activities
7. **Competitions & Workshops** - Participations and achievements
8. **Currently Exploring** - Learning interests
9. **Resume** - Download resume link
10. **Contact** - Contact form and information
11. **Footer** - Social links and copyright

## Customization

To customize the portfolio with your own information:

1. Update personal details in component files
2. Modify colors in `src/index.css` (CSS variables)
3. Replace resume link in `src/components/Resume.jsx`
4. Update social links in `src/components/Contact.jsx` and `src/components/Footer.jsx`

## License

This project is open source and available for personal use.

