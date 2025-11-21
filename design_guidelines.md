# Takoyakoi Website Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Japanese food culture websites and modern restaurant sites like Chipotle, Sweetgreen, and authentic Japanese izakaya sites. The design celebrates warmth, approachability, and the craft of takoyaki-making.

## Core Design Principles
1. **Warm Hospitality**: Create an inviting, appetite-inducing atmosphere
2. **Japanese Simplicity**: Clean layouts with purposeful negative space
3. **Tactile Warmth**: Rounded elements that echo takoyaki's shape
4. **Authentic Charm**: Balance modern web design with traditional Japanese aesthetics

## Typography

**Primary Font**: 'Poppins' (via Google Fonts) - Modern, friendly, rounded
- Hero Headline: 4xl-6xl, Bold (700), tracking tight
- Section Headers: 3xl-4xl, Semibold (600)
- Subheadings: xl-2xl, Medium (500)
- Body Text: base-lg, Regular (400), leading relaxed
- Price/Labels: base, Semibold (600)

**Accent Font**: 'Noto Sans JP' (via Google Fonts) - For Japanese text elements and subtle cultural touches
- Use sparingly for decorative Japanese characters or authentic naming

## Color Palette (Warm Japanese-Inspired)

**Primary Colors**:
- Takoyaki Red: #D84315 (burnt orange-red, like takoyaki sauce)
- Cream: #FFF8E7 (soft cream, like batter)
- Rich Brown: #5D4037 (warm brown, like bonito flakes)

**Supporting Colors**:
- Deep Red: #BF360C (darker accent)
- Light Cream: #FFFBF0 (backgrounds)
- Charcoal: #3E2723 (text, footer)
- Warm White: #FFFFFF

**Semantic Colors**:
- Success/Active: #D84315
- Hover States: Lighten primary by 10%
- Disabled: 40% opacity

## Layout System

**Spacing Units**: Tailwind scale - primarily using 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: gap-6 to gap-12
- Container max-width: max-w-7xl
- Content max-width: max-w-4xl (for text-heavy sections)

**Grid Strategy**:
- Menu items: 1 column mobile, 2-3 columns tablet/desktop
- Features/benefits: 1-2-3 column progression
- Single column for About Us narrative

## Component Library

### Navigation Bar
- Fixed/sticky on scroll with subtle shadow
- Logo left, nav links center/right
- Rounded corners on nav items
- CTA button (Order Now) with primary color, white text
- Mobile: Hamburger menu with slide-in drawer
- Background: Cream with slight transparency blur when scrolling

### Hero Section
- Full viewport height (min-h-screen)
- Large, appetizing takoyaki image as background
- Dark overlay (30-40% opacity) for text readability
- Centered content with tagline "Takoyakoi – Love at First Bite"
- Primary CTA button with backdrop blur effect
- Rounded button corners (rounded-full)

### Menu Cards
- Rounded cards (rounded-2xl) with subtle shadow
- Image at top (aspect-ratio-square or 4:3)
- Padding: p-6
- Title, description, price layout
- Hover: Lift effect (slight scale and deeper shadow)
- Price badge in primary color

### About Us Section
- Asymmetric layout with text on one side, decorative element/image on other
- Warm background (light cream)
- Flowing narrative with generous line-height

### Location & Hours
- Two-column on desktop (map placeholder + info card)
- Info card with rounded borders, warm background
- Icon + text pairs for address, phone, hours

### Contact/Order Section
- Prominent CTA button
- Contact info in clean, scannable format
- Background: Primary color with white text, or white with primary accents

### Footer
- Dark background (charcoal)
- Cream text
- Multi-column on desktop: About, Quick Links, Social, Contact
- Rounded social icons
- Copyright and love note at bottom

## Animations & Interactions

**Scroll Animations** (use sparingly):
- Fade-up on section entry (opacity + translateY)
- Stagger menu cards with 100ms delays

**Hover States**:
- Buttons: Slight scale (1.05) + brightness increase
- Cards: translateY(-4px) + enhanced shadow
- Nav links: Underline slide-in effect

**Transitions**: 
- Default: 300ms ease-in-out
- No distracting or excessive motion

## Images

### Hero Image
**Large, high-quality takoyaki hero image**
- Full-width background image showing golden-brown takoyaki balls with toppings
- Drizzled with sauce, garnished with bonito flakes and green onions
- Warm, appetizing lighting
- Professional food photography style
- Image should evoke warmth and deliciousness

### About Us Section
**Supporting imagery**
- Takoyaki being prepared (cooking process shots)
- Shop interior or chef preparing food
- Authentic, warm photography

### Menu Section
**Individual takoyaki flavor images**
- One professional photo per menu item
- Consistent framing (top-down or 45-degree angle)
- Each showing unique toppings/variations
- Square or 4:3 aspect ratio

### Decorative Elements
- Subtle Japanese pattern backgrounds (seigaiha waves, asanoha) in cream sections
- Circular motifs echoing takoyaki shape throughout design

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px (single column, stacked navigation)
- Tablet: 768px - 1024px (2 columns for menu)
- Desktop: > 1024px (full multi-column layouts)

**Mobile-Specific**:
- Larger touch targets (min 44px)
- Simplified navigation (hamburger)
- Stacked sections with generous vertical spacing
- Hero height: 70vh on mobile

## Accessibility
- WCAG AA contrast ratios (especially cream on red)
- Focus states on all interactive elements
- Semantic HTML structure
- Alt text for all food images

This design creates a warm, inviting digital experience that celebrates the craft and joy of takoyaki while maintaining modern web standards and usability.