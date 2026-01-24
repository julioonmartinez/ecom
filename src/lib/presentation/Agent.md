# 🎨 Presentation Layer Agent

> **Layer**: Presentation | **Purpose**: UI Components & Stores  
> **Parent**: [/Agent.md](../../../Agent.md)

---

## 🎯 Mission

This layer contains all **user interface** elements:
- Svelte 5 components
- Reactive stores
- CSS styles (scoped)

---

## 📁 Structure

```
presentation/
├── Agent.md           ← You are here
├── components/
│   ├── common/        ← Button, Icon, Image, Modal
│   ├── layout/        ← Header, Footer, Container, MobileNav
│   ├── product/       ← ProductCard, ProductGrid, ProductFilters
│   ├── home/          ← Hero, WeeklyHighlights, FeaturedCategories
│   ├── cart/          ← CartDrawer, CartItem, CartSummary
│   └── calculator/    ← CalculatorWizard, Step*, Results
└── stores/
    ├── cartStore.ts   ← Shopping cart state
    └── uiStore.ts     ← UI state (modals, nav)
```

---

## 🧩 Component Guidelines

### Svelte 5 Runes Pattern
```svelte
<script lang="ts">
  // Props with TypeScript interface
  interface Props {
    title: string;
    onClick?: () => void;
  }
  
  let { title, onClick }: Props = $props();
  
  // Local state
  let count = $state(0);
  
  // Derived
  let doubled = $derived(count * 2);
</script>
```

### Required Skills
Load before working: `/skills/CodeStyle/SKILL.md`

---

## 🎨 CSS Variables (Mandatory)

```css
/* Colors */
--color-primary: #b4020c;
--color-black: #000000;
--color-white: #ffffff;
--color-charcoal: #1a1a1a;
--color-gold: #d4a853;

/* Spacing */
--space-1 through --space-9

/* Typography */
--font-display, --font-body, --font-accent
--text-xs through --text-5xl

/* Transitions */
--transition-fast: 150ms ease;
--transition-base: 200ms ease;
--transition-slow: 300ms ease;
```

---

## 📦 Store Pattern

```typescript
// cartStore.ts - Svelte 5 Runes store
import type { CartItem } from '$lib/domain/entities/CartItem';

// State
let items = $state<CartItem[]>([]);

// Derived
let totalItems = $derived(
  items.reduce((sum, item) => sum + item.quantity, 0)
);

let totalPrice = $derived(
  items.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

// Actions
export function addToCart(item: CartItem) {
  const existing = items.find(i => i.productId === item.productId);
  if (existing) {
    existing.quantity += item.quantity;
  } else {
    items.push(item);
  }
}

export function removeFromCart(productId: string) {
  items = items.filter(i => i.productId !== productId);
}

// Export reactive getters
export function getCartItems() {
  return items;
}

export function getCartTotal() {
  return totalPrice;
}
```

---

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile first (default) */
.component { ... }

/* Tablet: 768px */
@media (min-width: 768px) { ... }

/* Desktop: 1024px */
@media (min-width: 1024px) { ... }

/* Large: 1280px */
@media (min-width: 1280px) { ... }
```

### Touch Targets
```css
button, a, [role="button"] {
  min-height: 48px;
  min-width: 48px;
}
```

---

## ✅ Component Checklist

- [ ] TypeScript Props interface
- [ ] Svelte 5 Runes ($state, $derived, $effect)
- [ ] CSS variables (no hardcoded colors/sizes)
- [ ] Mobile-first responsive
- [ ] Touch targets ≥ 48px
- [ ] Semantic HTML
- [ ] English comments
- [ ] Spanish UI text
- [ ] Scoped styles (no :global unless necessary)


<!-- SKILLS-AUTO-INJECT-START -->

## 🎯 Auto-Loaded Skills

> These skills are automatically associated with this layer.
> Injected by `sync.sh` - Do not edit manually.

| Skill | Location | Trigger |
|-------|----------|---------|
| **SvelteKit & Svelte 5** | `/skills/SvelteKit/SKILL.md` | When editing files in /src/routes or /src/lib/presentation |
| **UX Patterns** | `/skills/UXPatterns/SKILL.md` | When designing user flows, creating interactive components, or implementing animations |

<!-- SKILLS-AUTO-INJECT-END -->
