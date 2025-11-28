# Cinematic Landing Page

A modern, animated landing page with 3D fragrance bottle effects built with React, TypeScript, Vite, and Framer Motion.

## Features

- **Hero Section**: Animated logo icon with 6 squares and elegant heading that fades on scroll
- **Section Two**: 6 fragrance bottles that fly from the icon position and land around centered text with 3D rotation effects
- **Middle Section**: Clean beige section for additional content
- **Smooth Animations**: Framer Motion powered animations with scroll-based triggers
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop
- **TypeScript**: Type-safe code for better development experience

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd <project-folder>
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## Project Structure

```
├── public/
│   └── bottle1.jpg - bottle6.jpg    # Fragrance bottle images
├── src/
│   ├── App.tsx                      # Main app with all sections
│   ├── App.css                      # App styles
│   ├── index.css                    # Global styles with Tailwind
│   └── main.tsx                     # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Customization

### Update Images

Replace the bottle images in the `public/` folder:
- `bottle1.jpg` through `bottle6.jpg` - Your fragrance bottle images

### Modify Text Content

Edit the text in `src/App.tsx`:
- **HeroSection**: Main heading text
- **SectionTwo**: "Where innovation meets precision" heading and paragraph
- **MiddleSection**: Final section content

### Adjust Animations

Modify animation parameters in `src/App.tsx`:
- `duration`: Animation speed
- `delay`: Stagger timing between bottles
- `ease`: Easing function for smoothness
- Bottle positions: `startTop`, `startLeft`, `endTop`, `endLeft`

## Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## Deploy

Deploy the `dist/` folder to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Cloudflare Pages

## License

MIT

## Author

Your Name
