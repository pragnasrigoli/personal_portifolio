# Personal Developer Portfolio (Standalone React + Vite)

A modern, responsive personal developer portfolio built with **React**, **HTML5**, **CSS3 (Tailwind CSS)**, **JavaScript**, **Framer Motion**, and **Lucide Icons**. Runs completely independently using static data with zero backend or database dependencies.

## Features

- **Home & Introduction**: Profile image, name, animated role tagline, introduction, resume download, and GitHub/LinkedIn/Email links.
- **About Me**: Personal background, career goals, location, availability, and highlight cards.
- **Education**: Vertical timeline of degrees, institutions, years, and academic honors.
- **Technical Skills**: Categorized skills with individual technology icons and animated proficiency bars.
- **My Projects**: Interactive project cards with search, technology filters, GitHub/live demo links, and a project details modal.
- **Achievements & Certifications**: Internships, hackathons, workshops, and verified certificates.
- **Resume Preview & Download**: Built-in PDF preview modal and one-click download (`public/resume.pdf`).
- **Contact Me**: Client-side validated contact form and direct contact links (no backend or API required).
- **Dark / Light Mode**: Theme toggle persisted in `localStorage`.

## Customization

1. Edit `portfolio/frontend/src/hooks/usePortfolioData.js` (`STATIC_PORTFOLIO` and `STATIC_PROJECTS`) to update your name, bio, skills, education, projects, achievements, certifications, and social links.
2. Replace `portfolio/frontend/public/resume.pdf` with your resume PDF and `portfolio/frontend/public/images/profile-placeholder.svg` (or `profileImage` path) with your photo.

## Run Locally

```bash
cd portfolio/frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Production Build

```bash
cd portfolio/frontend
npm run build
```

Deploy `portfolio/frontend/dist` (or connect `portfolio/frontend` directly) to **Vercel** or **Netlify**.
