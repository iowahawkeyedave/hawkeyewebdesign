# Hawkeye Web Design

Professional web design and development services website built with modern technologies for optimal performance and user experience.

## 🎯 About

Hawkeye Web Design is a professional web design business website showcasing services, portfolio, and expertise in creating exceptional web experiences. The site features a stunning black and gold theme with responsive design and modern animations.

## ✨ Features

- **Responsive Design** - Mobile-first approach with seamless experience across all devices
- **Modern Animations** - Smooth transitions and engaging animations throughout
- **SEO Optimized** - Built-in sitemap, meta tags, and performance optimizations
- **Contact Forms** - Interactive contact forms with validation
- **Portfolio Showcase** - Filterable portfolio with client testimonials and results
- **Service Packages** - Detailed service offerings with pricing and processes
- **Performance** - Lightning-fast loading with Astro's static site generation

## 🛠️ Tech Stack

- **[Astro](https://astro.build/)** - Static site generator for optimal performance
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe development
- **[React](https://reactjs.org/)** - Interactive components
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - Modern component library
- **[Lucide React](https://lucide.dev/)** - Beautiful icons

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/iowahawkeyedave/hawkeyewebdesign.git
cd hawkeyewebdesign
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:4321`

## 📝 Available Scripts

| Command | Description |
| --- | --- |
| `npm install` | Install project dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run astro ...` | Run Astro CLI commands |

## 🏗️ Project Structure

```
/
├── public/           # Static assets (favicon, robots.txt)
├── src/
│   ├── components/   # Reusable UI components
│   │   └── ui/       # shadcn/ui components
│   ├── layouts/      # Page layouts
│   ├── lib/          # Utility functions
│   ├── pages/        # Website pages (routes)
│   └── styles/       # Global styles and Tailwind config
├── CLAUDE.md         # AI team configuration
└── tailwind.config.mjs
```

## 🎨 Design System

The website uses a custom black and gold color palette:

- **Primary Gold**: Various shades from `gold-400` to `gold-600`
- **Background Black**: From `black-900` to `black-950`
- **Accents**: Gradient combinations for visual impact

## 🚢 Deployment

This project can be deployed to various platforms:

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Vercel will auto-detect Astro and deploy instantly

### Netlify
1. Connect your GitHub repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

### GitHub Pages
```bash
npm run build
npx gh-pages -d dist
```

## 🤖 AI Development Team

This project is configured with specialized AI agents for development tasks. See `CLAUDE.md` for the complete team configuration.

## 📄 License

This project is proprietary software for Hawkeye Web Design.

## 📞 Contact

For inquiries about web design services:
- Email: hello@hawkeyewebdesign.com
- Phone: (555) 123-4567
- Website: [hawkeyewebdesign.com](https://hawkeyewebdesign.com)
