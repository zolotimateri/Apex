# Design Guidelines: Luxury Survival Preparedness MVP

## Design Approach

**Reference-Based Design** drawing inspiration from premium outdoor and lifestyle brands:
- **Aether Apparel** - Minimalist luxury aesthetic
- **Snow Peak** - Refined outdoor equipment presentation
- **Huckberry** - Adventure-oriented storytelling
- **Apple Product Pages** - Clean product showcases
- **Yeti** - Premium, confidence-inspiring brand presence
- **Patagonia** - Purpose-driven, high-quality design

**Core Principle**: Minimalist luxury meets tactical functionality. This is preparedness as lifestyle aspiration, not fear-driven survival.

## Typography System

**Headline Font**: Modern serif (Playfair Display, Cormorant Garamond, or DM Serif Display)
- Hero headlines: 4xl to 6xl (64-96px desktop)
- Section headlines: 3xl to 4xl (48-64px desktop)
- Product titles: 2xl to 3xl (32-48px desktop)

**Body Font**: Clean sans-serif (Inter, Outfit, or Work Sans)
- Body text: base to lg (16-18px)
- Product descriptions: sm to base (14-16px)
- Navigation: sm (14px), medium weight

**Font Weights**:
- Headlines: 400-500 (elegant, not bold)
- Body: 300-400 (light, refined)
- Emphasis: 500-600 (strategic use only)

## Color Palette

**Primary Colors**:
- Matte Black: `#1a1a1a` (primary text, headers)
- Sand: `#d4c5b0` (accents, highlights)
- Muted Olive: `#6b7556` (secondary elements)
- Slate Gray: `#4a5568` (body text, borders)

**Neutrals**:
- Off-White: `#faf9f7` (backgrounds)
- Light Gray: `#e8e6e3` (dividers, subtle backgrounds)
- Dark Charcoal: `#2d2d2d` (navigation, footers)

**Usage Philosophy**: Predominantly neutral with strategic color accents. Generous white space is essential.

## Layout System

**Spacing Primitives**: Use Tailwind units of **4, 8, 12, 16, 20, 24, 32**
- Component padding: p-8 to p-12
- Section padding: py-20 to py-32 (desktop), py-12 to py-16 (mobile)
- Element gaps: gap-8 to gap-12
- Card spacing: space-y-8

**Container Widths**:
- Max content width: `max-w-7xl` (1280px)
- Text content: `max-w-4xl` (896px)
- Product grids: `max-w-6xl` (1152px)

**Grid Systems**:
- Product cards: 3 columns desktop (lg:grid-cols-3), 2 tablet (md:grid-cols-2), 1 mobile
- Brand pillars: 3 columns desktop, stack mobile
- Feature sections: 2-column layouts with generous spacing

## Component Library

### Hero Section
- Full-width cinematic background image (wilderness, minimal camp, elegant kitchen setting)
- Height: 85vh to 95vh
- Centered content with max-w-4xl
- Headline + subheadline + single primary CTA
- Subtle dark overlay (bg-black/40) for text readability
- CTA button with blurred background (backdrop-blur-md)

### Navigation
- Fixed header with subtle backdrop blur
- Minimal links: Home, Products, About, Contact
- Right-aligned CTA: "Join Waitlist"
- Clean, spacious layout (py-6)

### Product Cards
- Aspect ratio: 4:3 for product images
- Clean white or off-white backgrounds
- Minimal drop shadow or border
- Product name, brief tagline, "Add to Waitlist" link
- Hover: subtle scale transform (scale-105), smooth transition

### Brand Pillars Section
- 3-column grid with ample spacing (gap-12)
- Simple line icons or minimalist illustrations
- Short headline + 2-3 sentence description
- Centered alignment

### Credibility Section
- Logo grid or single-row marquee
- Grayscale partner logos
- Testimonial quote with elegant typography
- Author attribution with title/credential

### Lead Capture Form
- Centered layout, max-w-xl
- Single email input with inline CTA button
- Refined form styling (rounded-lg, subtle border)
- Clear value proposition above form
- Privacy note below

### Footer
- Multi-column layout (4 columns desktop, 2 tablet, 1 mobile)
- Sections: About, Products, Support, Connect
- Social icons (subtle, monochrome)
- Copyright and legal links
- Background: dark charcoal with light text

## Images Strategy

**Hero Section**: Large, cinematic background image
- Subjects: Mountain ranges at golden hour, minimalist outdoor camp, premium kitchen with survival gear
- Treatment: Subtle desaturation, high contrast
- Overlay: Dark gradient for text legibility

**Product Images**: High-quality, studio-lit product photography
- Clean backgrounds (white/off-white)
- Multiple angles for product detail pages
- Lifestyle context images showing gear in use

**Brand Story Page**: Mix of wilderness photography and craftsmanship close-ups
- Outdoor adventure scenes
- Food preparation/plating shots
- Gear detail macro shots

**Credibility Section**: Professional headshots for testimonials, workspace/field photography

## Animations & Interactions

**Scroll Animations** (use sparingly):
- Fade-in on scroll for section reveals
- Subtle parallax on hero background (0.5x scroll speed)
- Stagger animation for product cards appearing

**Hover States**:
- Product cards: Subtle lift (translateY(-4px)) + shadow increase
- Buttons: Slight opacity change (0.9)
- Links: Underline animation

**Transitions**: All transitions use 300ms ease-in-out

**Performance**: Animations only on desktop (reduced motion on mobile)

## Page-Specific Guidelines

### Home Page
- Hero (85vh) → Brand Pillars (py-24) → Featured Products Grid (py-24) → Credibility (py-20) → Lead Capture (py-24) → Footer
- Generous vertical rhythm between sections
- Full-width sections with centered max-width containers

### Product Detail Page
- Large hero image (60vh)
- 2-column layout: Image gallery (60%) + Product info (40%)
- Specs presented in clean, scannable list
- Lifestyle image gallery below fold

### About Page
- Narrative-driven, story-focused layout
- Large text blocks with max-w-3xl
- Full-width imagery breaks between text sections
- Optional video embed area (16:9 aspect ratio)

## Accessibility Standards

- Maintain WCAG AA contrast ratios (4.5:1 for body text)
- Focus states: 2px outline with brand color
- Skip navigation links
- Semantic HTML throughout
- Alt text for all imagery
- Form labels clearly associated

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px (stack all columns)
- Tablet: 768px - 1024px (2-column max)
- Desktop: > 1024px (full layouts)

**Mobile Optimizations**:
- Hero height reduced to 70vh
- Section padding: py-12 instead of py-24
- Typography scales down one size
- Single-column layouts throughout
- Simplified navigation (hamburger menu)

This design system creates a cohesive, premium experience that positions preparedness as an aspirational lifestyle choice rather than a fear response. Every element should communicate craftsmanship, reliability, and refined taste.