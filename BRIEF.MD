# 📁 Project Brief: La Nutria - Select Meats Boutique

> **Version**: 2.0 | **Updated**: January 22, 2026  
> **Location**: Zamora, Michoacán  
> **Industry**: Niche E-commerce / Food & Beverage

---

## 1. Executive Summary

Development of a progressive web application (PWA) for "La Nutria," a select meats shop. The site will not function merely as a digital catalog, but as a utility tool for the user (assisting in event planning via the "Grill Calculator") and a channel for recurring sales (Meat Box subscriptions). The goal is to differentiate the brand from traditional butcher shops through technology and exceptional user experience (UX).

---

## 2. Project Objectives

| Objective | Description |
|-----------|-------------|
| **Direct Sales** | Facilitate the purchase of premium cuts and add-ons with zero friction |
| **Acquisition (Link Bait)** | Drive traffic via the "Grill Calculator" tool, positioning the brand as the grilling expert |
| **Recurrence** | Establish a predictable revenue model through the "Meat Box" system |
| **Local Digitalization** | Modernize the ordering process in Zamora (currently dominated by manual phone/WhatsApp orders) |

---

## 3. Tech Stack (Confirmed)

| Layer | Technology | Notes |
|-------|------------|-------|
| **Framework** | SvelteKit 2 + Svelte 5 | Latest version with Runes |
| **Styling** | Pure CSS | No Tailwind, custom design system |
| **Language** | TypeScript | Strict mode enabled |
| **Architecture** | Clean Architecture | Domain-driven, SOLID principles |
| **Data (Phase 1)** | Local Mock Data | TypeScript files with mock products |
| **Data (Phase 3)** | Supabase (Postgres) | For CMS/Admin panel |
| **Hosting** | Vercel | Auto-deploy from GitHub |

### Language Conventions
- **Code**: English (variables, comments, documentation)
- **UI Content**: Spanish (all user-facing text)

---

## 4. Brand Colors

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| **Primary** | Nutria Red | `#b4020c` | CTAs, accents, brand elements |
| **Base Dark** | Deep Black | `#000000` | Primary backgrounds |
| **Base Light** | Pure White | `#ffffff` | Text on dark, cards |
| **Secondary** | Charcoal | `#1a1a1a` | Elevated surfaces |
| **Accent** | Ember Gold | `#d4a853` | Fire accents, premium indicators |

### Design Philosophy
- **Dark Mode Aesthetic**: Dark backgrounds to make the red of meat and gold of fire pop
- **Mobile First**: 90% of regional food orders are via mobile
- **Premium Feel**: Elegant typography, smooth animations, high-contrast photography

---

## 5. Information Architecture (Sitemap)

### Phase 1 (MVP)
```
/                    → Home (Hero + Weekly Highlights)
/catalogo            → Product Catalog with filters
/catalogo/[slug]     → Product Detail page
/contacto            → Contact & Location
```

### Phase 2 (Differentiator)
```
/calculadora         → Grill Calculator (Wizard)
/blog                → Blog/Tips listing
/blog/[slug]         → Blog post detail
```

### Phase 3 (E-commerce)
```
/cajas               → Meat Box subscriptions
/carrito             → Shopping Cart
/checkout            → Checkout flow
/orden/[id]          → Order confirmation
```

---

## 6. Critical Features

### A. Product Catalog
- **Categories**: Beef, Pork, Poultry, Add-ons, Packs
- **Product Card**: HD Photo, Price per Kg, Flavor/Texture description, Cooking suggestion
- **Filters**: By category, price range, availability

### B. The Grill Calculator (Phase 2)
**Inputs**:
- Number of guests: Men, Women, Children
- Hunger Level: Low, Medium, High
- Cut Preference: Bone-in, Boneless, Mixed

**Processing**:
- Algorithm for gross weight calculation + waste factor (bone) + safety factor
- Distribution Logic: 20% Starters / 40% Staple Cuts / 40% Premium Cuts

**Output**:
- Dynamic generation of product list from actual catalog
- One-click "Add All to Cart" functionality

### C. Meat Box System (Phase 3)
Pre-curated boxes for recurring purchases:
- "Caja Desayuno" (Breakfast Box): Eggs, bacon, chorizo
- "Caja Parrillada Viernes" (Friday Grill Box): Arrachera, chorizo, salchichas
- "Caja Premium": Selection of premium cuts

### D. WhatsApp Integration (MVP)
- "Enviar pedido por WhatsApp" button
- Pre-formatted message with order details
- Direct link to business WhatsApp

---

## 7. Development Roadmap

### Phase 1: MVP (2-3 weeks)
- [x] Project setup with Clean Architecture
- [ ] CSS Design System with brand colors
- [ ] Core components (Header, Footer, ProductCard)
- [ ] Home page with Hero section
- [ ] Product catalog with mock data
- [ ] Contact page with location
- [ ] WhatsApp order integration

### Phase 2: The Differentiator (2-3 weeks)
- [ ] Grill Calculator with Wizard UI
- [ ] Calculator algorithm implementation
- [ ] Blog section with recipes/tips
- [ ] Enhanced UX (animations, transitions)

### Phase 3: Real E-commerce (3-4 weeks)
- [ ] Persistent shopping cart
- [ ] Meat Box subscription system
- [ ] Payment gateway (Stripe/MercadoPago)
- [ ] PWA features (offline, installable)
- [ ] Admin panel for content management

---

## 8. UX/UI Guidelines

### Typography
- **Headers**: Outfit (Bold, modern)
- **Body**: Inter (Highly readable)
- **Accent**: Playfair Display (Elegant touches)

### Interactions
- Smooth hover effects with scale and shadow
- Page transitions with fade and slide
- Staggered animations on content load
- Blur-up technique for image loading

### Mobile First
- Touch targets minimum 48x48px
- Bottom navigation for critical actions
- Large, thumb-friendly buttons
- Swipeable carousels for products

---

## 9. Deliverables

- [ ] Code Repository (GitHub)
- [ ] Production Deployment (Live URL on Vercel)
- [ ] Design System Documentation
- [ ] Simple Content Update Manual
- [ ] Optimized graphic assets (WebP format)

---

## 10. File Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `ProductCard.svelte` |
| Routes | kebab-case | `/catalogo/[slug]` |
| Styles | kebab-case | `variables.css` |
| Data files | camelCase | `mockProducts.ts` |
| Images | kebab-case | `arrachera-premium.webp` |

---

## 11. Contact

**Business**: La Nutria - Select Meats Boutique  
**Location**: Zamora, Michoacán, México  
**WhatsApp**: [To be configured]