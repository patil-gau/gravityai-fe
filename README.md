# Gravity AI Landing Page

A production-grade Next.js 15 landing page for Gravity AI, an AI-powered WhatsApp personal assistant.

## Features

- 🚀 Next.js 15 with App Router
- 🎨 TailwindCSS with custom design system
- ⚡ Framer Motion animations
- 🔍 SEO optimized (next-seo, Schema.org JSON-LD)
- 📱 Fully responsive
- ♿ Accessible components
- 🎯 High Lighthouse score target (95+)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Update `.env` with your site URL:
```
SITE_URL=https://gravityai.app
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Project Structure

```
gravityai-fe/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── (marketing)/  # Marketing pages
│   │   ├── api/         # API routes
│   │   └── layout.tsx   # Root layout
│   ├── components/       # React components
│   │   ├── ui/          # shadcn/ui components
│   │   ├── hero.tsx
│   │   ├── how-it-works.tsx
│   │   ├── features-grid.tsx
│   │   ├── use-cases.tsx
│   │   ├── pricing.tsx
│   │   ├── faq.tsx
│   │   └── footer.tsx
│   ├── lib/             # Utilities
│   │   ├── seo.ts       # SEO helpers
│   │   └── utils.ts     # Utility functions
│   └── styles/          # Global styles
│       └── globals.css
├── public/              # Static assets
└── ...config files
```

## Design System

- **Primary Color**: `#F7F7F9` (very light grey)
- **Text Color**: `#0F0F12` (dark grey)
- **Gradient**: `linear-gradient(90deg, #6E46FF, #8A5CFF, #C08CFF)`
- **Border Radius**: `2xl` (1rem)
- **Shadows**: Soft shadows (`shadow-lg/10`)

## SEO

- Metadata API for SEO
- Schema.org JSON-LD for Organization, Product, and Website
- Dynamic sitemap generation
- Dynamic robots.txt
- Open Graph and Twitter Card support

## Next Steps

1. Replace placeholder images (`public/favicon.ico`, `public/og-default.png`)
2. Add actual WhatsApp integration links
3. Configure analytics IDs
4. Customize content and branding
5. Add more pages as needed

## License

MIT
