---
name: UX Patterns
description: User experience patterns and interaction design guidelines for La Nutria PWA - Dark Mode + Bento Grid Style
trigger: When designing user flows, creating interactive components, or implementing animations
scope: UI
auto_invoke: "Load this skill when working on user interactions, navigation, forms, or micro-animations"
---

# UX Patterns Skill

> **Mission**: Create delightful, intuitive user experiences that feel premium, modern, and responsive using a Dark Mode base with Bento Grid structure.

---

## Design System Foundation

### Iconography Rules

| Rule | Description |
|------|-------------|
| No Emojis | Never use emojis in UI elements |
| SVG Libraries Only | Use `lucide-svelte` or Heroicons |
| Consistent Stroke | 1.5px or 2px stroke weight |
| Size Standards | 16px (sm), 20px (md), 24px (lg) |

```svelte
<!-- Correct: Using lucide-svelte -->
<script lang="ts">
  import { ShoppingCart, Menu, Search } from 'lucide-svelte';
</script>

<button>
  <ShoppingCart size={20} strokeWidth={1.5} />
</button>

<!-- WRONG: Never use emojis -->
<!-- <button>🛒</button> -->
```

---

## Color Palette (60-30-10 Rule)

### The Ratio

| Percentage | Use | Color Example |
|------------|-----|---------------|
| **60%** | Background (Canvas) | Rich Black `#0f0f0f` |
| **30%** | Containers (Cards) | Dark Gray `#1f2937` |
| **10%** | Accents (CTAs, Prices) | Brand Primary/Gold |

> **Important**: Never use absolute black `#000000`. Rich blacks are easier on the eyes and look more elegant.

### CSS Variables (Already Defined in `variables.css`)

> **Note**: These variables are already defined in `src/lib/styles/variables.css`. Use them directly without fallback values.

```css
/* 60% - Canvas/Background */
--color-canvas          /* Rich Black #0f0f0f */
--color-canvas-elevated /* Elevated #141414 */

/* 30% - Containers */
--color-surface         /* Dark Gray #1f2937 */
--color-surface-hover   /* Hover state #374151 */
--color-surface-glass   /* Glassmorphism rgba(31, 41, 55, 0.7) */

/* 10% - Accents (ONLY for CTAs and prices) */
--color-primary         /* Nutria Red #b4020c */
--color-gold            /* Premium Gold #d4a574 */

/* Text Semantic */
--color-text-primary    /* Main text #f5f5f5 */
--color-text-secondary  /* Secondary #9ca3af */
--color-text-muted      /* Muted #6b7280 */
```

### Accent Usage Rules

```svelte
<!-- CORRECT: Accent only on CTAs and prices -->
<button class="btn-primary">Calcular</button>
<span class="price">$450.00</span>

<!-- WRONG: Don't paint entire navigation with accent -->
<!-- <nav style="background: var(--color-primary)">...</nav> -->
```

```css
/* Navigation should be subtle, NOT accent-colored */
.nav {
  background: var(--color-canvas);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

/* Only active state uses accent */
.nav-link.active {
  color: var(--color-gold);
}
```

---

## Typography System

### Font Pairing Strategy

| Type | Category | Font | Use Case |
|------|----------|------|----------|
| **Headings** | Sans-Serif Grotesque | `Outfit`, `Manrope`, or `Space Grotesk` | Titles, Hero text |
| **Body** | Legible Sans | `Inter` | General text, descriptions |
| **Numbers** | Monospace | `JetBrains Mono` | Calculator, prices, weights |

### Implementation

```css
/* Font imports */
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

:root {
  --font-heading: 'Outfit', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

/* Typography classes */
h1, h2, h3, h4 {
  font-family: var(--font-heading);
  font-weight: 700;
  letter-spacing: -0.02em;
}

body {
  font-family: var(--font-body);
  font-weight: 400;
}

.calculator-value,
.price,
.weight {
  font-family: var(--font-mono);
  font-weight: 600;
  font-feature-settings: "tnum"; /* Tabular numbers */
}
```

---

## Component Physics (UI Style)

### Card Design

| Property | Value | Description |
|----------|-------|-------------|
| Border Radius | `1.5rem` (24px) | Ample rounded corners |
| Border | None | Use background contrast only |
| Background | `var(--color-surface)` | Subtle elevation |

```css
.card {
  background: var(--color-surface);
  border-radius: 1.5rem;
  border: none;
  padding: var(--space-lg);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}
```

### Glassmorphism (For Calculator Overlay)

```css
.glass-panel {
  background: var(--color-surface-glass);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 1.5rem;
}

/* Use over video/image backgrounds */
.calculator-overlay {
  position: relative;
}

.calculator-overlay::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(15, 15, 15, 0.6) 0%,
    rgba(15, 15, 15, 0.9) 100%
  );
  z-index: 1;
}

.calculator-content {
  position: relative;
  z-index: 2;
}
```

### Button Design

```css
.btn {
  font-family: var(--font-heading);
  font-weight: 600;
  padding: 0.875rem 1.75rem;
  border-radius: 0.75rem;
  border: none;
  cursor: pointer;
  transition: 
    transform 0.15s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}

/* Primary CTA - Uses accent color */
.btn-primary {
  background: var(--color-primary);
  color: white;
}

.btn-primary:hover {
  transform: scale(1.05);
  box-shadow: 0 10px 30px rgba(196, 30, 58, 0.3);
}

.btn-primary:active {
  transform: scale(0.98);
}

/* Secondary - Subtle */
.btn-secondary {
  background: var(--color-surface);
  color: var(--color-text-primary);
}

.btn-secondary:hover {
  background: var(--color-surface-hover);
  transform: scale(1.03);
}
```

### Photography Treatment

#### Option A: Floating Products (Cutout PNG)

```css
.product-card {
  position: relative;
  background: var(--color-surface);
  border-radius: 1.5rem;
  overflow: visible; /* Allow image overflow */
}

.product-image-float {
  position: absolute;
  top: -20%;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  height: auto;
  filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5));
}
```

#### Option B: Full Bleed with Gradient

```css
.product-card-bleed {
  position: relative;
  border-radius: 1.5rem;
  overflow: hidden;
}

.product-image-bleed {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-card-bleed::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    0deg,
    rgba(15, 15, 15, 0.95) 0%,
    rgba(15, 15, 15, 0.6) 40%,
    transparent 70%
  );
}

.product-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--space-lg);
  z-index: 1;
}
```

---

## Bento Grid Layout

### Core Structure

```css
.bento-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-md);
  padding: var(--space-lg);
}

/* Cell sizes */
.bento-sm { grid-column: span 1; grid-row: span 1; }
.bento-md { grid-column: span 2; grid-row: span 1; }
.bento-lg { grid-column: span 2; grid-row: span 2; }
.bento-wide { grid-column: span 4; grid-row: span 1; }
.bento-hero { grid-column: span 4; grid-row: span 2; }

/* Mobile: Stack to single column */
@media (max-width: 768px) {
  .bento-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .bento-wide,
  .bento-hero {
    grid-column: span 2;
  }
}

@media (max-width: 480px) {
  .bento-grid {
    grid-template-columns: 1fr;
  }
  
  [class*="bento-"] {
    grid-column: span 1;
  }
}
```

### Bento Cell Component

```svelte
<script lang="ts">
  import type { Snippet } from 'svelte';
  
  interface Props {
    size?: 'sm' | 'md' | 'lg' | 'wide' | 'hero';
    children: Snippet;
  }
  
  let { size = 'sm', children }: Props = $props();
</script>

<div class="bento-cell bento-{size}">
  {@render children()}
</div>

<style>
  .bento-cell {
    background: var(--color-surface);
    border-radius: 1.5rem;
    padding: var(--space-lg);
    display: flex;
    flex-direction: column;
  }
</style>
```

---

## When to Activate

| Context | Activate? |
|---------|-----------|
| Creating navigation/menus | Yes |
| Building forms | Yes |
| Adding animations/transitions | Yes |
| Designing user flows | Yes |
| Building product cards | Yes |
| Implementing calculator UI | Yes |
| Pure data logic | No |

---

## E-commerce UX Patterns

### Product Card (Dark Mode)

```svelte
<script lang="ts">
  import { ShoppingCart, Eye } from 'lucide-svelte';
  
  let isHovered = $state(false);
  let isLoading = $state(false);
  
  async function handleAddToCart() {
    isLoading = true;
    await addToCart(product);
    isLoading = false;
    showToast('Producto agregado');
  }
</script>

<article 
  class="product-card"
  class:hovered={isHovered}
  onmouseenter={() => isHovered = true}
  onmouseleave={() => isHovered = false}
>
  <div class="image-container">
    <img src={product.image} alt={product.name} />
    {#if isHovered}
      <div class="quick-actions" transition:fade={{ duration: 150 }}>
        <button class="action-btn" onclick={handleAddToCart} disabled={isLoading}>
          <ShoppingCart size={20} />
        </button>
        <button class="action-btn">
          <Eye size={20} />
        </button>
      </div>
    {/if}
  </div>
  <div class="product-info">
    <h3 class="product-name">{product.name}</h3>
    <span class="price">${product.price}</span>
  </div>
</article>

<style>
  .product-card {
    background: var(--color-surface);
    border-radius: 1.5rem;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  
  .product-card.hovered {
    transform: translateY(-4px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  }
  
  .image-container {
    position: relative;
    aspect-ratio: 1;
    overflow: hidden;
  }
  
  .image-container img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  .product-card.hovered .image-container img {
    transform: scale(1.05);
  }
  
  .quick-actions {
    position: absolute;
    bottom: var(--space-md);
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: var(--space-sm);
  }
  
  .action-btn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--color-surface-glass);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--color-text-primary);
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: transform 0.15s ease, background 0.2s ease;
  }
  
  .action-btn:hover {
    transform: scale(1.1);
    background: var(--color-primary);
  }
  
  .product-info {
    padding: var(--space-md);
  }
  
  .product-name {
    font-family: var(--font-heading);
    font-size: var(--text-base);
    margin-bottom: var(--space-xs);
  }
  
  .price {
    font-family: var(--font-mono);
    font-weight: 600;
    color: var(--color-gold);
  }
</style>
```

### Cart Drawer Pattern

```svelte
<script lang="ts">
  import { X, Minus, Plus, Trash2 } from 'lucide-svelte';
  
  interface Props {
    isOpen: boolean;
    onClose: () => void;
  }
  let { isOpen, onClose }: Props = $props();
</script>

{#if isOpen}
  <div 
    class="backdrop" 
    onclick={onClose}
    transition:fade={{ duration: 200 }}
  />
  
  <aside 
    class="cart-drawer"
    transition:fly={{ x: 300, duration: 300 }}
  >
    <header class="drawer-header">
      <h2>Tu Carrito</h2>
      <button class="close-btn" onclick={onClose} aria-label="Cerrar">
        <X size={24} />
      </button>
    </header>
    <div class="drawer-content">
      <slot />
    </div>
    <footer class="drawer-footer">
      <button class="btn btn-primary btn-full">Finalizar Pedido</button>
    </footer>
  </aside>
{/if}

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(4px);
    z-index: 100;
  }
  
  .cart-drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(400px, 90vw);
    background: var(--color-canvas-elevated);
    z-index: 101;
    display: flex;
    flex-direction: column;
    border-left: 1px solid rgba(255, 255, 255, 0.05);
  }
  
  .drawer-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--space-lg);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }
  
  .drawer-header h2 {
    font-family: var(--font-heading);
    font-weight: 700;
  }
  
  .close-btn {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--color-surface);
    border: none;
    color: var(--color-text-primary);
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: background 0.2s ease;
  }
  
  .close-btn:hover {
    background: var(--color-surface-hover);
  }
  
  .drawer-footer {
    padding: var(--space-lg);
    border-top: 1px solid rgba(255, 255, 255, 0.05);
  }
  
  .btn-full {
    width: 100%;
  }
</style>
```

---

## Mobile-First Patterns

### Touch-Friendly Navigation

```svelte
<script lang="ts">
  import { Home, ShoppingBag, Calculator, User } from 'lucide-svelte';
  
  const navItems = [
    { href: '/', icon: Home, label: 'Inicio' },
    { href: '/productos', icon: ShoppingBag, label: 'Productos' },
    { href: '/calculadora', icon: Calculator, label: 'Calculadora' },
    { href: '/cuenta', icon: User, label: 'Cuenta' },
  ];
</script>

<nav class="mobile-nav">
  {#each navItems as item}
    <a 
      href={item.href}
      class="nav-item"
      class:active={currentPath === item.href}
    >
      <item.icon size={24} strokeWidth={1.5} />
      <span class="label">{item.label}</span>
    </a>
  {/each}
</nav>

<style>
  .mobile-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-around;
    background: var(--color-canvas);
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    padding: var(--space-sm) 0;
    padding-bottom: env(safe-area-inset-bottom);
    z-index: 50;
  }
  
  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-xs);
    min-width: 64px;
    min-height: 48px;
    padding: var(--space-sm);
    color: var(--color-text-muted);
    text-decoration: none;
    transition: color 0.2s ease;
  }
  
  .nav-item.active {
    color: var(--color-gold);
  }
  
  .label {
    font-size: var(--text-xs);
    font-family: var(--font-body);
  }
</style>
```

---

## Micro-Animations

### Button States

```css
.btn {
  position: relative;
  overflow: hidden;
  transition: 
    transform 0.15s ease,
    background-color 0.2s ease;
}

/* Hover: Scale up */
.btn:hover:not(:disabled) {
  transform: scale(1.05);
}

/* Active: Scale down */
.btn:active:not(:disabled) {
  transform: scale(0.98);
}

/* Ripple effect */
.btn::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%);
  transform: scale(0);
  opacity: 0;
}

.btn:active::after {
  animation: ripple 0.4s ease-out;
}

@keyframes ripple {
  0% { transform: scale(0); opacity: 1; }
  100% { transform: scale(2.5); opacity: 0; }
}
```

### Loading States

```svelte
<!-- Skeleton loader -->
<div class="skeleton" />

<!-- Spinner -->
<div class="spinner" />

<!-- Loading dots -->
<div class="loading-dots">
  <span></span>
  <span></span>
  <span></span>
</div>

<style>
  .skeleton {
    background: linear-gradient(
      90deg,
      var(--color-surface) 25%,
      rgba(255,255,255,0.05) 50%,
      var(--color-surface) 75%
    );
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 0.5rem;
  }
  
  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
  
  .spinner {
    width: 24px;
    height: 24px;
    border: 3px solid var(--color-surface);
    border-top-color: var(--color-gold);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  .loading-dots span {
    display: inline-block;
    width: 8px;
    height: 8px;
    background: var(--color-gold);
    border-radius: 50%;
    animation: pulse 1.4s infinite ease-in-out both;
  }
  
  .loading-dots span:nth-child(1) { animation-delay: -0.32s; }
  .loading-dots span:nth-child(2) { animation-delay: -0.16s; }
  
  @keyframes pulse {
    0%, 80%, 100% { transform: scale(0); }
    40% { transform: scale(1); }
  }
</style>
```

---

## Form Patterns

### Input with Floating Label

```svelte
<div class="input-group" class:filled={value.length > 0} class:focused>
  <input
    type="text"
    bind:value
    onfocus={() => focused = true}
    onblur={() => focused = false}
    required
  />
  <label>Nombre completo</label>
  <span class="underline"></span>
</div>

<style>
  .input-group {
    position: relative;
    margin-bottom: var(--space-lg);
  }
  
  input {
    width: 100%;
    padding: var(--space-md) 0;
    background: transparent;
    border: none;
    border-bottom: 2px solid var(--color-surface);
    color: var(--color-text-primary);
    font-size: var(--text-base);
    font-family: var(--font-body);
    transition: border-color 0.2s ease;
  }
  
  label {
    position: absolute;
    left: 0;
    top: var(--space-md);
    color: var(--color-text-muted);
    pointer-events: none;
    transition: all 0.2s ease;
  }
  
  .input-group.focused label,
  .input-group.filled label {
    top: calc(-1 * var(--space-sm));
    font-size: var(--text-xs);
    color: var(--color-gold);
  }
  
  .underline {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 2px;
    background: var(--color-gold);
    transition: all 0.2s ease;
  }
  
  .input-group.focused .underline {
    left: 0;
    width: 100%;
  }
</style>
```

---

## Feedback Patterns

### Toast Notifications (With Icons)

```svelte
<script lang="ts">
  import { Check, X, Info } from 'lucide-svelte';
  import { toasts } from '$lib/presentation/stores/toastStore.svelte';
  
  const iconMap = {
    success: Check,
    error: X,
    info: Info
  };
</script>

<div class="toast-container">
  {#each toasts.items as toast (toast.id)}
    {@const Icon = iconMap[toast.type]}
    <div 
      class="toast toast-{toast.type}"
      transition:fly={{ y: 50, duration: 300 }}
    >
      <span class="icon">
        <Icon size={18} />
      </span>
      <span class="message">{toast.message}</span>
    </div>
  {/each}
</div>

<style>
  .toast-container {
    position: fixed;
    bottom: calc(env(safe-area-inset-bottom) + 80px);
    left: 50%;
    transform: translateX(-50%);
    z-index: 200;
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }
  
  .toast {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    padding: var(--space-md) var(--space-lg);
    background: var(--color-surface);
    border-radius: 1rem;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
    border-left: 4px solid;
  }
  
  .toast-success { border-color: #22c55e; }
  .toast-error { border-color: var(--color-primary); }
  .toast-info { border-color: var(--color-gold); }
  
  .icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
  }
  
  .toast-success .icon { color: #22c55e; }
  .toast-error .icon { color: var(--color-primary); }
  .toast-info .icon { color: var(--color-gold); }
</style>
```

---

## Accessibility Patterns

### Focus Management

```css
/* Visible focus for keyboard navigation */
:focus-visible {
  outline: 2px solid var(--color-gold);
  outline-offset: 2px;
}

/* Skip link for screen readers */
.skip-link {
  position: absolute;
  top: -100%;
  left: var(--space-md);
  padding: var(--space-sm) var(--space-md);
  background: var(--color-primary);
  color: white;
  border-radius: 0.5rem;
  z-index: 1000;
}

.skip-link:focus {
  top: var(--space-md);
}
```

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## UX Checklist

Before shipping any interaction:

- [ ] No emojis used (SVG icons only)
- [ ] 60-30-10 color ratio applied
- [ ] Touch targets at least 48px
- [ ] Visible loading states
- [ ] Error feedback is clear
- [ ] Success confirmation shown
- [ ] Keyboard navigable
- [ ] Focus styles visible
- [ ] Respects `prefers-reduced-motion`
- [ ] Transitions less than 300ms
- [ ] No layout shifts (CLS)
- [ ] Mobile-first responsive
- [ ] Monospace font for numbers
- [ ] Bento grid structure on catalog pages
