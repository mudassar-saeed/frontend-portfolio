# Muhammad Mudassar Saeed - Portfolio

A single-page, dark-premium portfolio built with plain HTML, CSS, and JavaScript (no build step, no dependencies to install).

## Folder structure

```
frontend-wedev-portfolio/
├── index.html                            # all page content & structure
├── README.md
└── assets/
    ├── css/
    │   └── style.css                     # design tokens + all styling (dark & light theme)
    ├── js/
    │   └── script.js                     # loader, theme toggle, typing effect, reveal, etc.
    ├── icons/
    │   └── favicon.svg                   # initials-based favicon
    ├── Muhammad-Mudassar-Saeed-Resume.pdf # linked from the hero "Resume" button
    └── images/
        ├── profile.png                   # hero portrait
        ├── medicare.png                  # project screenshot
        ├── paswwordgenerator.png         # project screenshot
        ├── weather-app.png               # project screenshot
        ├── quiz-app.png                  # project screenshot
        ├── zenvo.png                     # project screenshot
        ├── peakified.png                 # project screenshot
        └── og-image.png                  # ← referenced in <head>, not yet added (see below)
```

## What's already done

- All 9 sections built: Hero, About, Skills, Work Process, Projects, Experience, Education/Certifications, Contact, Footer
- Dark/light theme toggle (saves preference)
- Typing animation, scroll reveal, animated counters, scroll progress bar, cursor spotlight glow, magnetic buttons, mobile nav
- Fully responsive (mobile, tablet, desktop)
- Accessible: visible focus states, semantic HTML, alt text, `prefers-reduced-motion` respected
- All 6 projects with live/GitHub links where available, and real screenshots for each
- Resume PDF added and wired to the hero "Resume" button (downloads `assets/Muhammad-Mudassar-Saeed-Resume.pdf`)
- SEO meta description + Open Graph tags in `<head>`

## What you still need to add

1. **Open Graph image**: `<head>` references `assets/images/og-image.png` for link previews on LinkedIn/social, but the file doesn't exist yet in `assets/images/` — add it or the share preview will fall back to no image.
2. **Certifications**: the section currently shows an empty state; send me names + files whenever you have them and I'll build the cards.

To add a screenshot for a new project card, open `index.html`, find the project's `.project-media` div, and replace:
```html
<div class="project-media"><div class="placeholder">Screenshot coming soon</div></div>
```
with:
```html
<div class="project-media"><img src="assets/images/your-screenshot.png" alt="Project name screenshot"></div>
```

## How to preview locally

Just open `index.html` in a browser. No server or build tools required.

## How to deploy to Netlify

1. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Deploy manually**
2. Drag the entire project folder (or a zip of it) into the drop zone
3. Netlify will give you a live URL immediately. You can add a custom domain from site settings afterward

## Colors & fonts used

- Background: `#0A0B0F` (dark) / `#FAFAF9` (light)
- Accent (primary): `#6C5CE7`, indigo, used for links, highlights, active states
- Signal (secondary): `#F0B429`, amber, used sparingly for tags/highlights
- Display font: **Space Grotesk**
- Body font: **Inter**
- Mono/labels font: **JetBrains Mono**

All of this lives in CSS custom properties at the top of `style.css`. Change a value there and it updates sitewide.
