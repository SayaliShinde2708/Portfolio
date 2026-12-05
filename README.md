# Sayali Shinde — Developer Portfolio

Responsive personal portfolio built with **React**, **React-Bootstrap (Bootstrap 5)**, **Bootstrap Icons**, and **Framer Motion**, showcasing cross-platform React Native mobile applications, responsive React.js web apps, technical skills, education, awards, and direct contact channels.

## Tech Stack

- **Framework:** React 19 + Vite 8
- **UI & Layout:** Bootstrap 5 + React-Bootstrap + Bootstrap Icons
- **Animations:** Framer Motion (scroll-triggered directional reveals, spring scroll progress, hover micro-interactions, `prefers-reduced-motion` support)
- **Linting:** ESLint (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Features

- **Hero & Portrait Showcase:** Dynamic role cycler, availability badge, direct resume PDF link, and framed portrait.
- **Technical Skills Grid:** Categorized interactive skill cards across Mobile & Frontend, Real-Time & Native, and API, Payments & Tooling.
- **Featured Projects Showcase:**
  - Alternating left/right mobile app rows featuring uncropped `.mp4` demos inside smartphone bezel mockups (**MAXUNO** and **Real-Time Dating & Social Networking Mobile App**) plus a sequential 4-screen onboarding gallery.
  - Alternating dual-screenshot web app rows inside browser window mockups (**Dating App Admin Panel** with live Vercel demo link and **Tomato — Food Delivery Web App**).
  - Interactive modal (`ProjectModal`) for enlarged media playback and detailed technical highlights.
- **Background & Resume:** Experience at Walstar Technologies Pvt. Ltd., academic timeline, awards & certifications, and one-click View/Download Resume PDF.
- **Direct Contact Hub:** Backend-free `mailto:`, `tel:`, LinkedIn links, and clipboard copy notifications.

## Project Structure

```text
src/
├── assets/                          # Portrait, project screenshots, demo videos, resume PDF
├── components/
│   ├── common/
│   │   ├── DeviceMockup.jsx         # PhoneMockup & BrowserMockup frames
│   │   ├── Reveal.jsx               # Directional Framer Motion scroll-reveal wrapper
│   │   └── SectionHeader.jsx        # Consistent section titles & eyebrows
│   ├── layout/
│   │   ├── Footer.jsx               # Responsive footer with quick links & social icons
│   │   └── SiteNavbar.jsx           # Sticky responsive Bootstrap navbar
│   └── sections/
│       ├── AboutSection.jsx
│       ├── ContactSection.jsx
│       ├── ExperienceEducationSection.jsx
│       ├── HeroSection.jsx
│       ├── ProjectModal.jsx
│       ├── ProjectsSection.jsx
│       └── SkillsSection.jsx
├── data/
│   └── portfolioData.js             # Centralized profile, skills, projects, and education data
├── hooks/
│   └── useActiveSection.js          # IntersectionObserver active section tracker
├── styles/
│   └── custom.css                   # Theme tokens, device frames, animations & responsive rules
├── App.jsx
└── main.jsx
```

## Available Scripts

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run ESLint checks
npm run lint

# Build production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository at [vercel.com](https://vercel.com).
3. Use the default Vite settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy.
