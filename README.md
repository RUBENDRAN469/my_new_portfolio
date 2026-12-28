# Rubendran P — Developer Portfolio

An editorial, NEEV-inspired developer portfolio for **Rubendran P** (Full Stack Developer & AI Application Developer), featuring a custom SVG paintbrush animation engine, letter-by-letter Bebas Neue glyph painting, Polaroid portrait reveal, and a responsive project showcase.

## Technologies Used

- **React 19** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **GSAP** + **GSAP ScrollTrigger**
- **Lenis** smooth scrolling
- **Lucide React** icons
- **Python 3.10** (`fontTools`, `Pillow`, `NumPy`, `OpenCV`) for offline Bebas Neue centerline stroke extraction (`scripts/extract_bebas_strokes.py`)

## Features

- **Hero Composition**: Oversized letter-painted `PORTFOLIO` and `RUBENDRAN P.` typography, tilted cream Polaroid portrait with sketch-to-color paintbrush reveal, Sunstone Hackathon Winner badge, and animated achievement counters (`10+`, `5+`, `3+`, `1ST`).
- **SVG Paintbrush Engine**: Five miniature artist SVG paintbrushes (Burgundy, Dark Burgundy, Dusty Rose, Tan, Dark Ink), floating progress bar, and full Replay support.
- **Project Showcase**: Six real projects with original abstract interface mockups, working category filters (`All`, `AI Applications`, `Websites`, `E-commerce`, `Development`), and external links opening safely in new tabs.
- **About, Skills & Journey**: Editorial bio, six technical skill cards, Lunoware Pvt. Ltd. internship timeline, education vertical timeline, and Achievements & Recognition (`SUNSTONE HACKATHON WINNER` & `SYNALTICA – PROMPT BATTLE RUNNER`).
- **Accessibility & SEO**: `prefers-reduced-motion` support, skip-to-content link, keyboard-accessible mobile drawer, WebP image optimization, Open Graph/Twitter cards, `sitemap.xml`, `robots.txt`, and `Person` + `WebSite` JSON-LD.

## Installation

```bash
npm install
```

## Local Development

```bash
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Optional: Regenerate Bebas Neue Glyph Strokes

```bash
python scripts/extract_bebas_strokes.py
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Deployment (Vercel)

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**: None required for the current static portfolio.
- **Custom Domain Note**: Update the canonical URL in `index.html`, `public/robots.txt`, and `public/sitemap.xml` if deploying to a custom domain other than `https://rubendran-portfolio.vercel.app/`.

## Contact & Social Links

- **GitHub**: https://github.com/RUBENDRAN469
- **Developer Repository**: https://github.com/RUBENDRAN469/-Reuben_Vedanayagam
