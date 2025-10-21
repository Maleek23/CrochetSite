# Design Guidelines: Crochet Brand E-Commerce Website

## Design Approach

**Selected Approach:** Reference-Based with Creative Custom Elements  
**Primary Inspiration:** Airbnb (card aesthetics) + Modern e-commerce sites like Glossier (playful, feminine) + Portfolio sites (creative scroll storytelling)  
**Rationale:** This is an experience-focused, visual-rich brand that requires a unique identity. The handmade, artistic nature demands custom design elements beyond standard patterns while maintaining e-commerce usability.

**Core Design Principles:**
- Craft meets digital polish: handmade textures with modern, clean execution
- Playful whimsy without sacrificing usability
- Scroll-driven storytelling that reveals brand personality progressively
- Authentic, warm, artistic brand voice throughout

---

## Core Design Elements

### A. Color Palette

**Primary Colors (Dark Mode):**
- Blush Pink: 340 70% 85%
- Rose: 345 65% 75%
- Fuchsia Accent: 330 80% 70%

**Primary Colors (Light Mode):**
- Blush Pink: 340 70% 95%
- Soft Rose: 345 60% 88%
- Fuchsia Accent: 330 75% 65%

**Neutral Foundation:**
- Cream: 30 20% 96%
- Warm Beige: 35 25% 88%
- Deep Rose (text): 340 50% 25%

**Accent Colors:**
- Gold Thread: 45 55% 75% (use sparingly for highlights, CTAs)
- Soft Lavender: 280 40% 85% (secondary product categories)

### B. Typography

**Primary Font Family:** 'DM Sans' or 'Plus Jakarta Sans' (rounded, friendly sans-serif)  
**Accent Font:** 'Caveat' or 'Dancing Script' (hand-drawn feel for headers and special text)

**Type Scale:**
- Hero Headline: text-6xl to text-8xl, font-bold, accent font
- Section Headers: text-4xl to text-5xl, font-semibold, accent font
- Subheadings: text-2xl to text-3xl, font-medium
- Body Text: text-base to text-lg, font-normal
- Buttons/CTAs: text-sm to text-base, font-semibold, uppercase tracking

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 4, 8, 12, 16, 20, 24, 32  
- Section padding: py-20 to py-32 (desktop), py-12 to py-16 (mobile)
- Component spacing: gap-8 to gap-12 for grids
- Element margins: mb-4, mb-8, mb-12 for content hierarchy

**Container Strategy:**
- Hero sections: Full-width with inner max-w-7xl
- Content sections: max-w-6xl centered
- Product grids: max-w-7xl with responsive columns

**Responsive Grid:**
- Mobile: Single column
- Tablet: 2 columns for products, features
- Desktop: 3-4 columns for product gallery

### D. Component Library

**Navigation:**
- Floating header with blurred background (backdrop-blur-lg)
- Logo: animated yarn threads that form brand mark
- Sticky "yarn ball" cart button (bottom-right, pink with number badge)

**Hero Section:**
- Full viewport height with animated yarn thread reveals
- Gradient background that shifts hue on scroll (pink to rose)
- Featured product showcase with macro stitch detail
- Primary CTA: "Explore Collection" (gold accent button)

**Scroll Story Sections:**
- Parallax layered elements with yarn weaving across screen
- Category reveals: "Toys," "Home Decor," "Wearables" emerge as if stitched
- Text animations: fade-in with slight upward motion
- Fabric texture overlays for depth

**Product Gallery:**
- Card-based grid with rounded corners (rounded-2xl)
- Hover effect: subtle scale (hover:scale-105) + yarn loop expansion animation
- Product card includes: image, title, price, quick-add button
- Loading indicators: spinning crochet hook or yarn loop animations

**Product Cards Design:**
- Large product image with hover zoom
- Handwritten style price tag overlay
- "Add to Bundle" option for personalization
- Color/variant selector as yarn ball swatches

**About Section:**
- Split-screen layout (50/50 on desktop, stacked on mobile)
- Left: Slow-motion crochet video (autoplay, muted, loop)
- Right: Storytelling text with scroll fade-in
- Decorative illustrations: buttons, yarn balls, crochet patterns

**Footer:**
- Fabric texture background with subtle crochet pattern overlay
- Social links as "stitched-on patches" with hover lift effect
- Newsletter signup: "Join the Stitch Circle" with playful input styling
- Quick links organized in columns
- Trust badges and payment icons

**Interactive Elements:**
- Easter eggs: clickable yarn balls trigger animations or reveal quotes
- Review section: "Customer Stitches" with threaded comment bubbles
- Custom 404: "Oops, that thread unraveled!" with animated yarn leading home

### E. Animations

**Scroll-Driven Effects:**
- Parallax depth on yarn illustrations (transform: translateY)
- Gradient hue shifts on background (transition-colors)
- Staggered fade-in for product cards (intersection observer)
- Yarn thread "drawing" animations using SVG stroke animations

**Micro-interactions:**
- Button hover: gentle bounce (hover:scale-105) + shadow expansion
- Product card hover: yarn loops expand from corners
- Cart update: yarn ball wobble animation
- Navigation scroll: header shadow appearance

**Performance Note:** Keep animations subtle and performant; use CSS transforms and opacity only

---

## Images

**Hero Section:**
- Large, high-quality hero image featuring a beautifully styled crochet product (plush toy or wearable) on a soft pink gradient background
- Macro detail shots showing stitch texture and craftsmanship
- Lifestyle photography with natural lighting, cozy aesthetic

**Product Photography:**
- Clean white or cream backgrounds with soft shadows
- Multiple angles per product
- Macro close-ups highlighting stitch patterns and texture
- Lifestyle shots showing products in use/styled settings

**About Section:**
- Authentic workspace photos showing crochet process
- Hands working with yarn and hooks (warm, natural lighting)
- Behind-the-scenes content showing artisan at work

**Decorative Elements:**
- Illustrated yarn balls, crochet hooks, buttons (SVG)
- Crochet pattern textures as background overlays (subtle, low opacity)
- Handmade patch graphics for footer sections

---

## Brand Voice & Copy Examples

**Headlines:**
- "Handcrafted with Heart, Stitched with Love"
- "Every Loop Tells a Story"
- "Where Cozy Meets Craft"

**CTAs:**
- "Start Your Collection"
- "Build Your Bundle"
- "Join the Stitch Circle"
- "Add to My Yarn Ball" (cart)

**Section Intros:**
- "Discover Your Perfect Stitch"
- "Crafted One Loop at a Time"
- "From Our Hooks to Your Home"

**Tone:** Warm, creative, authentic, cheerful, feminine—never overly commercial. Art meets comfort.