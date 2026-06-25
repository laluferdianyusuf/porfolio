# Lalu Ferdian Yusuf - Portfolio Website

A modern, professional, and responsive portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React Icons**
- **next-themes** (Dark/Light mode)

## Features

- Premium SaaS-style design with glassmorphism and gradient effects
- Smooth scroll animations and page transitions
- Dark/Light mode toggle
- Fully responsive (mobile-first)
- SEO optimized with Open Graph metadata
- Animated statistics counters
- Interactive project cards
- Professional contact form
- Loading animation

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

Add your profile photo to `public/profile.jpg` (recommended: square, min. 800×800px).

Add your CV PDF to `public/cv.pdf` for the Download CV button to work.

## Project Structure

```
src/
├── app/                  # Next.js App Router
│   ├── globals.css       # Global styles & CSS variables
│   ├── layout.tsx        # Root layout with SEO metadata
│   └── page.tsx          # Home page
├── components/
│   ├── layout/           # Navbar, Footer, Theme, Background
│   ├── sections/         # Page sections (Hero, About, etc.)
│   └── ui/               # Reusable UI components
└── lib/
    ├── data.ts           # Portfolio content & configuration
    └── utils.ts          # Utility functions & animations
```

## Sections

1. Hero - Introduction with CTA buttons
2. About Me - Professional summary
3. Statistics - Animated counters
4. Skills - Technology expertise cards
5. Experience - Timeline of work history
6. Education - Academic background
7. Projects - Featured project showcase
8. Tech Stack - Interactive technology grid
9. Contact - Contact form and info
10. Footer - Social links and copyright

## Author

**Lalu Ferdian Yusuf**
- GitHub: [laluferdianyusuf](https://github.com/laluferdianyusuf)
- LinkedIn: [lalu-ferdian-yusuf](https://www.linkedin.com/in/lalu-ferdian-yusuf-670687232/)
- Email: lferdianyusuf@gmail.com
