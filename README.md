# Shri Anandrao Abitkar College of Engineering (AA COEP)

A world-class, premium engineering college website built with React, Vite, Tailwind CSS, GSAP, Framer Motion, Lenis, React Three Fiber, and Swiper.

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 4** — Glassmorphism, responsive design
- **Framer Motion** — Page transitions, micro-interactions
- **GSAP + ScrollTrigger** — Scroll reveals, parallax, timelines
- **Lenis** — Smooth scrolling
- **React Three Fiber** — Floating particle effects
- **Swiper** — Testimonial slider
- **React Router** — Multi-page routing
- **React Helmet Async** — SEO optimization

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── effects/       # Particles, mouse follower
│   ├── features/      # AI chat, news bar
│   ├── layout/        # Navbar, footer, loading screen
│   ├── sections/      # Homepage sections
│   └── ui/            # Reusable UI components
├── context/           # Theme provider
├── data/              # College data, departments
├── hooks/             # Lenis, GSAP hooks
└── pages/             # Route pages
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with all sections |
| `/about` | About, virtual tour, management |
| `/admissions` | Admission process, form, FAQ |
| `/contact` | Map, inquiry form, WhatsApp |
| `/gallery` | Photo gallery with lightbox |
| `/departments/:slug` | Department detail pages |

## Features

- Cinematic hero with video background
- Glassmorphism cards with animated borders
- GSAP scroll-triggered animations
- Magnetic buttons & 3D tilt cards
- Animated statistics counters
- Dark/light mode toggle
- AI chat assistant
- News bar with event countdown
- Lazy-loaded routes
- SEO meta tags
- Accessibility-compliant markup

## Contact

**AA COEP** — Pal, Gargoti, Maharashtra  
Phone: +91 9986823131 | +91 8600395252  
Email: aacoepal@gmail.com
