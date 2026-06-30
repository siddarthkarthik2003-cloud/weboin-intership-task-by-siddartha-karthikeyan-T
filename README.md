# Luminary Studio

A modern, responsive portfolio website for a design agency, built with Next.js and Tailwind CSS. Features dark mode support, smooth animations, and a mobile-first design.

## Setup Instructions

### Prerequisites

- Node.js 18+ installed on your machine
- npm (comes with Node.js)

### Installation

1. Clone the repository or navigate to the project directory:

   ```bash
   cd luminary-studio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server (requires build first) |
| `npm run lint` | Run ESLint for code quality checks |

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16.2.9 | React framework with App Router and server-side rendering |
| **React** | 19.2.4 | UI library |
| **TypeScript** | 5.x | Type-safe JavaScript |
| **Tailwind CSS** | 4.x | Utility-first CSS framework for styling |
| **PostCSS** | - | CSS processing with `@tailwindcss/postcss` plugin |
| **ESLint** | 9.x | Code linting with `eslint-config-next` |

### Fonts

- **Syne** (700, 800) — Display/heading font
- **Inter** (400, 500) — Body text font

Both loaded via `next/font/google` for optimal performance.

## Project Structure

```
luminary-studio/
├── app/
│   ├── layout.tsx          # Root layout with fonts and Navbar
│   ├── page.tsx            # Home page composing all sections
│   └── globals.css         # Global styles, CSS variables, dark mode tokens
├── components/
│   ├── Navbar.tsx           # Fixed navigation bar with mobile menu
│   ├── DarkModeToggle.tsx   # Dark/light mode toggle button
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── PortfolioSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       ├── ServiceCard.tsx
│       └── PortfolioCard.tsx
├── lib/
│   └── constants.ts        # Services, portfolio, and contact data
├── public/
│   └── images/             # Portfolio project screenshots
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

## Additional Features

- **Dark Mode Toggle** — Persistent dark/light mode with `localStorage` support; works across both desktop and mobile views.
- **Responsive Navigation** — Collapsible hamburger menu on mobile with a smooth dropdown for nav links.
- **CSS Custom Properties for Theming** — All colors defined as CSS variables under `:root` and `.dark`, making it easy to customize the palette.
- **Smooth Scroll** — Anchor links (`#services`, `#work`, `#contact`) scroll smoothly to the corresponding section.
- **Fade-Up Animations** — Section headings and content animate in on page load using CSS keyframes with staggered delays.
- **Atmospheric Design** — Radial gradient orbs and animated gradient background in the hero section for visual depth.
- **Contact Form** — Client-side form with fields for name, email, and message.
- **Static Portfolio Grid** — Showcases six projects with category filters and image previews.

## Assumptions

- The site is a single-page application; all navigation links point to sections on the same page.
- Contact form is front-end only (no backend API integration).
- Portfolio images are stored locally in `public/images/`.
- The site is designed to be deployed as a static export or on platforms like Vercel.
