# El Cuartito - AI Coding Instructions

## Project Overview
Single-page restaurant website for "El Cuartito", an Argentine pizzeria. Built with Next.js 16 (App Router), React 19, Tailwind CSS v4, and shadcn/ui components. Optimized for Netlify deployment.

## Architecture

### Page Structure (Single-Page App)
- `app/page.tsx` - Main client component rendering all sections sequentially
- Sections: Header → Hero → About → Gallery → Menu → Footer
- No routing needed - all navigation is smooth-scroll to section IDs

### Component Organization
- **Page sections**: `components/{header,hero,about,gallery,menu,footer}.tsx`
- **Global widgets**: `components/whatsapp-button.tsx` (fixed floating button)
- **UI primitives**: `components/ui/*` (shadcn/ui - DO NOT manually edit)
- All page components are `"use client"` directives (required for smooth scroll)

### Styling System
- **Tailwind CSS v4** with `@import` syntax in `app/globals.css`
- **Custom color scheme** via CSS variables (oklch format):
  - `--primary`: White (#FFFFFF) - main text on colored backgrounds
  - `--secondary`: Red (#D32E2F) - buttons, accents
  - `--background`: Light blue (#A7D0E5) - page background
- **Typography**: Montserrat (sans) and Playfair Display (serif) from Google Fonts
- **Headings use serif font** (h1-h6 have `@apply font-serif` in globals.css)
- Use `cn()` utility from `lib/utils.ts` for className merging

## Key Patterns

### Content & Localization
- **Spanish (Argentina)** with voseo: Use "vos" forms ("saboreá", "preguntá", "hacé")
- **Prices in Argentine Pesos**: Format as "$8.500" with period separator
- **Brand voice**: Traditional, warm, emphasizing heritage ("Tradición Argentina desde 1934")

### Component Data Pattern
Data is **co-located** in components as const arrays (see `menu.tsx`):
```tsx
const menuItems = [
  {
    category: "Pizzas Clásicas",
    items: [{ name: "Muzzarella", price: "$8.500", description: "..." }]
  }
]
```
No API calls, database, or external data sources. Update content directly in component files.

### Navigation
Smooth scroll implementation in every section component:
```tsx
const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}
```

### Images
- Located in `public/images/`
- Use Next.js `<Image>` component with `fill` + `object-cover` for backgrounds
- `next.config.mjs` has `images: { unoptimized: true }` for static export compatibility

### WhatsApp Integration
Fixed button (bottom-right) linking to `wa.me/5491170061908` with pre-filled message. Uses WhatsApp green (#25D366) and lucide-react icon.

## Development Workflow

### Commands
```bash
pnpm dev          # Local dev server (port 3000)
pnpm build        # Production build (checks TypeScript but ignores errors via config)
pnpm start        # Serve production build locally
```

### Adding shadcn/ui Components
Use the CLI (configured in `components.json`):
```bash
npx shadcn@latest add [component-name]
```
Style: `new-york`, Base color: `neutral`, RSC: enabled

### TypeScript Configuration
- `typescript.ignoreBuildErrors: true` in next.config.mjs
- Allows deployment even with type errors (intentional for rapid iteration)

## Deployment

### Netlify Configuration
- Build command: `npm run build`
- Publish directory: `.next`
- Uses `@netlify/plugin-nextjs` (defined in `netlify.toml`)
- Supports drag-and-drop deployment of entire `code/` folder to https://app.netlify.com/drop

### Pre-deployment Checklist
See `START-HERE.txt` and `LISTO-PARA-NETLIFY.md` for verification steps.

## Design Guidelines

### Mobile-First
- Touch targets minimum 44px (WhatsApp button is 56px)
- Responsive breakpoints using Tailwind's `md:` (768px) and `sm:` (640px)
- Stacked layouts on mobile with `flex-col sm:flex-row`

### Color Usage
- Hero section: Dark overlay (`bg-foreground/60`) over image with white text
- Alternating sections: `bg-card` (white-ish) and `bg-background` (light blue)
- CTAs use `bg-secondary` (red) with `hover:opacity-90`

### Accessibility
- Semantic HTML (section, nav, main)
- Alt text on all images
- aria-labels on icon-only buttons (WhatsApp)

## Common Tasks

### Adding Menu Items
Edit `components/menu.tsx` - add objects to `menuItems` array under appropriate category.

### Changing Contact Info
WhatsApp number in `components/whatsapp-button.tsx` (line 5).
Footer contact details in `components/footer.tsx`.

### Adding New Sections
1. Create `components/new-section.tsx` with `"use client"` and `id="section-name"`
2. Import and render in `app/page.tsx`
3. Add navigation link in `components/header.tsx`
