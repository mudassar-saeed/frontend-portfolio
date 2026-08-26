# Muhammad Mudassar Saeed - Portfolio

A single-page portfolio built with **React 19 + Vite + Tailwind CSS v4**.

## Folder structure

```
frontend-wedev-portfolio/
├── index.html                 # Vite entry HTML (head tags, fonts, root div)
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx                # React entry point
│   ├── App.jsx                 # assembles all sections
│   ├── index.css               # design tokens (CSS custom properties) + Tailwind import
│   ├── data/
│   │   └── content.js          # all copy/content: nav, projects, skills, experience, etc.
│   ├── hooks/                  # useTheme, useTypingEffect, useReveal, useCounter,
│   │                           # useMagnetic, useActiveSection, useScrollProgress,
│   │                           # usePrefersReducedMotion
│   └── components/
│       ├── Header.jsx, Hero.jsx, About.jsx, Skills.jsx, Process.jsx,
│       ├── Projects.jsx, Experience.jsx, Education.jsx, Contact.jsx, Footer.jsx
│       └── Button.jsx, Icon.jsx, Eyebrow.jsx, SectionHead.jsx, Reveal.jsx,
│           Loader.jsx, CursorGlow.jsx
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── Muhammad-Mudassar-Saeed-Resume.pdf
│       └── images/              # project screenshots + profile photo
│           └── og-image.png     # ← referenced in <head>, not yet added (see below)
```

To edit page content (project list, skills, experience, contact links), edit [`src/data/content.js`](src/data/content.js) — you rarely need to touch the component files themselves.

## Getting started

```bash
npm install
npm run dev       # starts the dev server at http://localhost:5173
npm run build     # production build to dist/
npm run preview   # preview the production build locally
```

## What's already done

- Full React port of all 9 sections: Hero, About, Skills, Work Process, Projects, Experience, Education/Certifications, Contact, Footer
- Dark/light theme toggle (persisted to localStorage, respects system preference on first visit)
- Typing animation, scroll reveal, animated stat counters, scroll progress bar, cursor spotlight glow, magnetic buttons, mobile nav — all as custom hooks, all gated behind `prefers-reduced-motion`
- Fully responsive (mobile, tablet, desktop)
- Accessible: visible focus states, semantic HTML, alt text, `inert` on background content while the mobile nav is open
- All 6 projects with live/GitHub links where available, and real screenshots for each
- Resume PDF wired to the hero "Resume" button
- SEO meta description + Open Graph tags in `<head>`
- Verified in a real browser: dark/light toggle, mobile nav open/close/navigate, scroll reveal, zero console errors

## What you still need to add

1. **Open Graph image**: `<head>` references `/assets/images/og-image.png` for link previews on LinkedIn/social, but the file doesn't exist yet in `public/assets/images/` — add it or the share preview will fall back to no image.
2. **Certifications**: the section currently shows an empty state; send names + files whenever you have them and I'll build the cards.

To add a screenshot for a new project card, edit the `projects` array in [`src/data/content.js`](src/data/content.js) — add an entry with `image: '/assets/images/your-screenshot.png'` and the project details, then drop the image into `public/assets/images/`.

## How to deploy to Netlify

1. Go to [app.netlify.com](https://app.netlify.com) → **Add new site**
2. Connect the repo, or drag a build of the `dist/` folder (after running `npm run build`) into the manual deploy drop zone
3. Build command: `npm run build` · Publish directory: `dist`

## Colors & fonts used

- Background: `#0A0B0F` (dark) / `#FAFAF9` (light)
- Accent (primary): `#6C5CE7`, indigo, used for links, highlights, active states
- Signal (secondary): `#F0B429`, amber, used sparingly for tags/highlights
- Display font: **Space Grotesk**
- Body font: **Inter**
- Mono/labels font: **JetBrains Mono**

All of this lives in CSS custom properties at the top of [`src/index.css`](src/index.css). Change a value there and it updates sitewide — components reference them via Tailwind's arbitrary-value syntax (e.g. `bg-[var(--bg)]`) so the runtime dark/light swap still works with a single `data-theme` attribute flip.
