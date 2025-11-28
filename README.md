# Cinematic Landing Page - React + TypeScript + Framer Motion

A luxurious, cinematic landing page with smooth animations, 3D cube transformations, and parallax effects.

## 🎬 Features

- **Section 1 - Hero**: Geometric icon fade-in, headline with elegant timing, 3D cubes explosion animation with blur effects
- **Section 2 - Innovation**: Centered text with 8 floating abstract images sliding in from different directions with parallax
- **Section 3 - Finale**: Clean light beige section with smooth scroll transitions
- **Framer Motion**: Professional animations with easeInOut timing (1.5s duration)
- **Responsive Design**: Fully responsive with Tailwind CSS
- **TypeScript**: Type-safe components

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── HeroSection.tsx       # Section 1: Icon + Headline + Cubes
│   ├── FloatingCubes.tsx     # 3D Cube explosion animation
│   ├── SectionTwo.tsx        # Section 2: Innovation with images
│   ├── MiddleSection.tsx     # Section 3: Final section
│   ├── Footer.tsx            # Footer component
│   └── Layout.tsx            # Main layout wrapper
├── hooks/
│   ├── useInViewAnimation.ts # Intersection Observer hook
│   └── useScrollBlur.ts      # Scroll-based blur effect
├── App.tsx                   # Main app component
├── main.tsx                  # Entry point
├── index.css                 # Global styles
└── App.css                   # App-specific styles

public/
├── cube1.png - cube6.png     # 3D cube images
└── img1.png - img6.png       # Abstract artwork images
```

## 🎨 Color Palette

- **Deep Brown**: `#3A1F16` (Hero & Section 2 background)
- **Light Beige**: `#E7D0C0` (Section 3 background)
- **Cream**: `#E8D5C4` (Icon color)
- **White**: Text on dark backgrounds
- **Gray**: `#D1D5DB` (Secondary text)

## 🎭 Animation Details

### Hero Section
- Icon: Fade-in with scale (1.2s)
- Headline: Fade-in with slide-up (1.5s, 0.5s delay)
- Cubes: Scale explosion (1.5s, staggered 0.15s)
- Scroll-based blur on headline
- Cubes float upward and dissolve

### Section Two
- Title: Fade-in with slide-up (1.2s)
- Images: Slide-in from edges (1.5s, staggered)
- Continuous floating animation (3-4s loop)
- Mouse parallax effect

### Section Three
- Fade-in with slide-up (1.5s)
- Smooth scroll transition

## 🛠️ Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Framer Motion** - Animation library
- **Tailwind CSS** - Styling
- **ESLint** - Code linting

## 📦 Dependencies

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "framer-motion": "^11.x",
  "tailwindcss": "^3.x"
}
```

## 🎯 Key Components

### HeroSection
Main hero with icon, headline, and floating cubes that respond to scroll.

### FloatingCubes
Reusable component for 3D cube animations with complex rotation transformations.

### SectionTwo
Innovation section with 8 abstract images featuring slide-in animations and parallax.

### MiddleSection
Clean finale section with smooth transitions.

## 🎨 Customization

### Change Colors
Edit the color values in component files:
- `bg-[#3A1F16]` - Deep brown
- `bg-[#E7D0C0]` - Light beige

### Adjust Animation Timing
Modify `duration` and `delay` values in Framer Motion props:
```tsx
transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
```

### Update Images
Replace images in the `public/` folder:
- `cube1.png` to `cube6.png` - 3D cubes
- `img1.png` to `img6.png` - Abstract artworks

## 📝 License

MIT

## 🤝 Contributing

Feel free to submit issues and enhancement requests!
