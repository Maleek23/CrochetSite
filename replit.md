# JollyStitches - Crochet E-Commerce Website

## Overview
A beautiful, scroll-driven e-commerce website for a handmade crochet brand. Features playful animations, a pink aesthetic, and seamless shopping experience with Stripe integration.

## Recent Changes
- **October 21, 2024**: Branding update and UX improvements
  - Rebranded from StitchCircle to JollyStitches across all pages and components
  - Reduced scroll section heights for better user experience (hero from full-screen to 500-650px, sections from py-20/32 to py-10/16)
  - Optimized image sizes with max-height constraints (350-400px for hero, 300-350px for category images)
  - Added Featured Works portfolio/gallery section on home page with 8-item responsive grid
  - Reduced font sizes proportionally to match more compact design
  - Fixed session management and cart clearing bugs
  - Improved query key structure for proper cache invalidation
  - Added server-side payment amount calculation for Stripe security

- **October 21, 2024**: Initial MVP implementation
  - Created complete data schema for products, cart, orders, and newsletter
  - Built all frontend pages: Home, Shop, Product Detail, Cart, Checkout, About, Order Success
  - Implemented responsive design with pink/cream/rose color scheme
  - Added smooth scroll animations and parallax effects
  - Integrated Stripe payment processing
  - Created sticky cart button with item count
  - Implemented newsletter signup functionality

## Project Architecture

### Frontend Stack
- **Framework**: React with TypeScript
- **Routing**: Wouter
- **Styling**: Tailwind CSS + Shadcn UI components
- **Animations**: Framer Motion
- **State Management**: TanStack Query (React Query)
- **Forms**: React Hook Form with Zod validation
- **Payments**: Stripe Elements

### Backend Stack
- **Server**: Express.js
- **Storage**: In-memory storage (MemStorage)
- **Payment Processing**: Stripe API
- **Validation**: Zod schemas

### Key Features
1. **Hero Section**: Animated yarn threads revealing featured products with gradient backgrounds
2. **Scroll Story Sections**: Parallax effects showcasing product categories
3. **Product Gallery**: Grid layout with hover effects and quick-add functionality
4. **Shopping Cart**: Persistent cart with quantity management
5. **Checkout**: Stripe-powered secure payment processing
6. **Newsletter**: Email subscription for marketing updates
7. **Responsive Design**: Mobile-first approach with beautiful breakpoints

### Design System
- **Primary Colors**: Pink (330° 75%), Rose (345° 65%), Blush (340° 70%)
- **Neutrals**: Cream, Warm Beige
- **Accent**: Gold Thread (45° 55%)
- **Typography**: DM Sans (primary), Caveat (accent/handwritten)
- **Brand Voice**: Warm, creative, handmade, cheerful, feminine, authentic

### Data Models
- **Products**: id, name, description, price, category, imageUrl, featured
- **Cart Items**: id, productId, quantity, sessionId
- **Orders**: id, email, total, status, items, createdAt
- **Newsletter**: id, email, subscribedAt

### User Journey
1. Landing on home page with animated hero
2. Browse products by category or view all
3. Click product for detailed view
4. Add items to cart (tracked by session)
5. Review cart and adjust quantities
6. Proceed to checkout with Stripe
7. Complete purchase and receive confirmation
8. Subscribe to newsletter for updates

## API Routes
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `GET /api/cart` - Get cart items for session
- `POST /api/cart` - Add item to cart
- `PATCH /api/cart/:id` - Update cart item quantity
- `DELETE /api/cart/:id` - Remove cart item
- `POST /api/create-payment-intent` - Initialize Stripe payment
- `POST /api/newsletter` - Subscribe to newsletter

## Environment Variables
- `VITE_STRIPE_PUBLIC_KEY` - Stripe publishable key (frontend)
- `STRIPE_SECRET_KEY` - Stripe secret key (backend)
- `SESSION_SECRET` - Express session secret

## Development Notes
- Cart persistence uses localStorage sessionId
- Images are generated AI assets stored in attached_assets/generated_images/
- All components follow design guidelines in design_guidelines.md
- Framer Motion used for smooth scroll-triggered animations
- Mobile-responsive with sticky header and floating cart button
