# Valu Soft UI Clone

A pixel-perfect UI clone of the Valu Soft website built with Next.js, React, Tailwind CSS, and shadcn/ui components.

## Tech Stack

- **Framework**: Next.js 15
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Language**: TypeScript

## Features

- Fully responsive design
- Sticky header with scroll detection
- Mobile-friendly navigation with hamburger menu
- Hero section with CTA buttons
- Feature cards with icon highlights
- Benefits section with feature lists
- "How it works" steps section
- Pricing plans with comparison
- FAQ accordion section
- Call-to-action section
- Footer with links and social icons
- Enterprise-grade design system

## Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   └── card.tsx
│   ├── navbar.tsx
│   ├── hero-section.tsx
│   ├── features-section.tsx
│   ├── benefits-section.tsx
│   ├── how-it-works-section.tsx
│   ├── pricing-section.tsx
│   ├── faq-section.tsx
│   ├── cta-section.tsx
│   └── footer.tsx
└── lib/
    └── utils.ts
```

## Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the site.

## Development

The project uses:

- **Tailwind CSS**: For utility-first styling
- **shadcn/ui**: For pre-built, customizable components
- **Lucide React**: For consistent icon library
- **TypeScript**: For type safety

### Building for Production

```bash
npm run build
npm start
```

## Design System

### Colors

- **Primary Blue**: `#3b82f6` (matches Valu Soft brand)
- **Background**: White (`#ffffff`)
- **Text**: Slate gray scale
- **Borders**: Subtle slate-200

### Typography

- **Font Family**: Inter (system fallback)
- **Font Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Spacing

- Uses standard Tailwind spacing scale
- Consistent padding and margins across sections

### Shadows

- Subtle, enterprise-grade shadows only
- No heavy or prominent shadows

## Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Features Implemented

- ✅ Sticky navigation with scroll detection
- ✅ Mobile menu toggle
- ✅ Hero section with two-column layout
- ✅ Feature cards (3-column grid)
- ✅ Benefits section with feature lists
- ✅ How it works section with numbered steps
- ✅ Pricing comparison (2 plans)
- ✅ FAQ accordion
- ✅ CTA section
- ✅ Footer with multiple columns and social links
- ✅ Fully responsive design
- ✅ Pixel-perfect styling

## License

This is a UI clone for educational/reference purposes.
