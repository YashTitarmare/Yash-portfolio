# Portfolio Website Specification

## Concept & Vision

A premium, futuristic personal portfolio that blends cutting-edge SaaS landing page aesthetics with developer portfolio functionality. The design evokes depth through 3D-inspired elements, soft glowing accents, and fluid animations—creating an experience that feels like visiting a high-end tech product page.

## Design Language

### Aesthetic Direction

Apple-meets-Framer aesthetic: deep space backgrounds with floating gradient orbs, glassmorphism panels, and depth through layered shadows. Every element feels tangible yet ethereal.

### Color Palette

- **Background Primary**: #050510 (deep space black)
- **Background Secondary**: #0A0F1F (midnight navy)
- **Surface**: rgba(255,255,255,0.03) (glass panels)
- **Accent Gradient 1**: #8B5CF6 → #3B82F6 (purple → blue)
- **Accent Gradient 2**: #06B6D4 → #6366F1 (cyan → indigo)
- **Neon Glow**: #A78BFA (soft violet glow)
- **Text Primary**: #FFFFFF
- **Text Secondary**: #94A3B8
- **Border Glow**: rgba(139, 92, 246, 0.3)

### Typography

- **Primary Font**: Inter (body, UI elements)
- **Display Font**: Space Grotesk (headings, hero text)
- **Scale**:
  - Hero: 72px / 800 weight
  - H1: 48px / 700 weight
  - H2: 36px / 600 weight
  - H3: 24px / 600 weight
  - Body: 16px / 400 weight
  - Small: 14px / 400 weight

### Spatial System

- Base unit: 8px
- Section padding: 120px vertical
- Card padding: 32px
- Grid gap: 24px
- Border radius: 16px (cards), 12px (buttons), 24px (large panels)

### Motion Philosophy

- Entrance: fade-up with 600ms ease-out, 100ms stagger
- Hover: 300ms cubic-bezier(0.4, 0, 0.2, 1)
- Scroll: intersection observer triggered reveals
- Background: continuous 20s floating animation for orbs
- All transitions feel weighty yet smooth

### Visual Assets

- Icons: Lucide React
- Gradient orbs: CSS radial gradients with blur
- Background patterns: subtle dot grid pattern
- Decorative: floating geometric shapes

## Layout & Structure

### Page Flow

1. **Navbar** - Sticky glassmorphism header
2. **Hero** - Full viewport with animated gradient orbs
3. **About** - Split layout with floating image
4. **Skills** - Categorized grid with animated progress
5. **Projects** - 3-column masonry grid
6. **Experience** - Centered timeline with alternating cards
7. **Certifications** - Framed card gallery
8. **Testimonials** - Horizontal carousel
9. **Blog** - Card grid with filters
10. **Contact** - Glassmorphism form
11. **Footer** - Minimal with glow separator

### Responsive Strategy

- Desktop: Full grid layouts, all animations
- Tablet (768px): 2-column grids, simplified parallax
- Mobile (480px): Single column, reduced motion option

## Features & Interactions

### Navigation

- Scroll-based active section highlighting
- Smooth scroll to sections
- Mobile hamburger with slide-in menu
- Blur backdrop on scroll

### Hero Section

- Animated text reveal on load
- Floating gradient orbs background
- Particle effect overlay
- CTA buttons with glow hover effect
- Scroll indicator animation

### Project Cards

- Image with gradient overlay on hover
- Tech stack badges
- Expand animation on hover
- Glow border effect

### Contact Form

- Glassmorphism container
- Floating label animation
- Animated submit button
- Success/error state feedback

### Loading Experience

- Initial page loader with animated logo
- Smooth fade-out transition
- Content stagger reveal

## Component Inventory

### Button

- States: default, hover (glow + lift), active (pressed), disabled (muted)
- Variants: primary (gradient), secondary (outline), ghost

### Card

- Glass surface with subtle border
- Hover: lift 8px, glow border, slight scale
- Shadow: multi-layer depth

### Navigation Link

- Default: text-secondary
- Hover: text-primary with underline animation
- Active: gradient text

### Form Input

- Glass background
- Focus: glowing border
- Error: red border with shake

### Section Header

- Gradient text option
- Decorative line elements
- Subtitle fade-in

## Technical Approach

### Stack

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Framer Motion for animations
- Lucide React for icons

### Architecture

- App Router with client components for interactivity
- Separate component files for each section
- CSS custom properties for theming
- Intersection Observer for scroll animations

### Performance

- Image optimization with next/image
- Font optimization with next/font
- Lazy loading for below-fold content
- Minimal bundle with tree-shaking
