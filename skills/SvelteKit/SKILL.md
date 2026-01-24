---
name: SvelteKit & Svelte 5
description: Svelte 5 Runes and SvelteKit patterns for La Nutria PWA with Clean Architecture
trigger: When editing files in /src/routes or /src/lib/presentation
scope: UI
auto_invoke: "Load this skill BEFORE creating or editing any .svelte file or any file in presentation layer"
---

# SvelteKit & Svelte 5 Skill

> **Mission**: Build reactive, performant UI following Svelte 5's Runes paradigm and Clean Architecture principles.

---

## 🎯 When to Activate

| Context | Activate? |
|---------|-----------|
| Editing `.svelte` files | ✅ Yes |
| Creating route pages (`/src/routes/**`) | ✅ Yes |
| Building presentation components (`/src/lib/presentation/**`) | ✅ Yes |
| Writing stores | ✅ Yes |
| Domain logic only | ❌ No |

---

## 🚀 Svelte 5 Runes API

### Core Runes (MANDATORY)

```svelte
<script lang="ts">
  // ✅ Reactive State
  let count = $state(0);
  let items = $state<string[]>([]);
  
  // ✅ Derived Values (computed)
  const doubled = $derived(count * 2);
  const totalItems = $derived(items.length);
  
  // ✅ Effects (side effects)
  $effect(() => {
    console.log(`Count changed: ${count}`);
  });
  
  // ✅ Props with defaults
  interface Props {
    name: string;
    count?: number;
    onAction?: (value: number) => void;
  }
  let { name, count = 0, onAction }: Props = $props();
</script>
```

### Runes Quick Reference

| Rune | Purpose | Example |
|------|---------|---------|
| `$state()` | Reactive variable | `let x = $state(0)` |
| `$derived()` | Computed value | `const y = $derived(x * 2)` |
| `$effect()` | Side effect | `$effect(() => {...})` |
| `$props()` | Component props | `let { data } = $props()` |
| `$bindable()` | Two-way binding | `let { value = $bindable() } = $props()` |

---

## 🚫 Deprecated Patterns (FORBIDDEN)

### ❌ NEVER USE

```svelte
<!-- ❌ OLD: Reactive declarations -->
<script>
  export let count;           // ❌ Use $props()
  $: doubled = count * 2;     // ❌ Use $derived()
  $: { console.log(count); }  // ❌ Use $effect()
</script>

<!-- ❌ OLD: Stores -->
<script>
  import { writable } from 'svelte/store';  // ❌ Deprecated
  const store = writable(0);                 // ❌ Use $state runes
</script>
```

### ✅ Migrate to Runes

| Old Pattern | New Pattern |
|-------------|-------------|
| `export let prop` | `let { prop } = $props()` |
| `$: computed = x * 2` | `const computed = $derived(x * 2)` |
| `$: { sideEffect() }` | `$effect(() => { sideEffect() })` |
| `writable()` | `$state()` in `.svelte.ts` files |
| `derived()` | `$derived()` or `$derived.by()` |

---

## 📁 Component Structure

### Standard Component Template

```svelte
<!-- 
  ComponentName.svelte
  Description: Brief description of what this component does
-->
<script lang="ts">
  // ========== IMPORTS ==========
  import type { Product } from '$lib/domain/entities/Product';
  
  // ========== PROPS ==========
  interface Props {
    product: Product;
    showPrice?: boolean;
    onAddToCart?: (product: Product) => void;
  }
  
  let { 
    product, 
    showPrice = true, 
    onAddToCart 
  }: Props = $props();
  
  // ========== LOCAL STATE ==========
  let quantity = $state(1);
  
  // ========== DERIVED ==========
  const totalPrice = $derived(product.price * quantity);
  const formattedPrice = $derived(
    new Intl.NumberFormat('es-MX', { 
      style: 'currency', 
      currency: 'MXN' 
    }).format(totalPrice)
  );
  
  // ========== HANDLERS ==========
  function handleAddToCart() {
    onAddToCart?.(product);
  }
</script>

<!-- ========== TEMPLATE ========== -->
<article class="product-card">
  <h3>{product.name}</h3>
  {#if showPrice}
    <p class="price">{formattedPrice}</p>
  {/if}
  <button onclick={handleAddToCart}>
    Agregar al carrito
  </button>
</article>

<!-- ========== STYLES ========== -->
<style>
  .product-card {
    background: var(--color-charcoal);
    border-radius: var(--radius-md);
    padding: var(--space-lg);
  }
  
  .price {
    color: var(--color-gold);
    font-weight: bold;
  }
</style>
```

---

## 🛤️ SvelteKit Routes

### Page Structure

```
src/routes/
├── +page.svelte          # Home page
├── +layout.svelte        # Root layout
├── catalogo/
│   ├── +page.svelte      # Catalog listing
│   └── [slug]/
│       └── +page.svelte  # Product detail
└── calculadora/
    └── +page.svelte      # Grill calculator
```

### Server Data Loading

```typescript
// +page.server.ts
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  // Use cases should be called here
  return {
    products: await getProductsUseCase.execute()
  };
};
```

```svelte
<!-- +page.svelte -->
<script lang="ts">
  import type { PageData } from './$types';
  
  let { data }: { data: PageData } = $props();
</script>

{#each data.products as product}
  <ProductCard {product} />
{/each}
```

---

## 🔄 Reactive Stores (Svelte 5 Way)

### Create Global State

```typescript
// src/lib/presentation/stores/cart.svelte.ts
import type { Product } from '$lib/domain/entities/Product';

interface CartItem {
  product: Product;
  quantity: number;
}

// Module-level reactive state
let items = $state<CartItem[]>([]);

// Derived values
const totalItems = $derived(
  items.reduce((sum, item) => sum + item.quantity, 0)
);

const totalPrice = $derived(
  items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
);

// Actions
function addItem(product: Product, quantity: number = 1) {
  const existing = items.find(i => i.product.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    items.push({ product, quantity });
  }
}

function removeItem(productId: string) {
  items = items.filter(i => i.product.id !== productId);
}

function clearCart() {
  items = [];
}

// Export reactive object
export const cartStore = {
  get items() { return items; },
  get totalItems() { return totalItems; },
  get totalPrice() { return totalPrice; },
  addItem,
  removeItem,
  clearCart
};
```

### Usage in Components

```svelte
<script lang="ts">
  import { cartStore } from '$lib/presentation/stores/cart.svelte';
</script>

<span class="cart-count">{cartStore.totalItems}</span>
<button onclick={() => cartStore.clearCart()}>
  Vaciar carrito
</button>
```

---

## 🎨 Styling Rules

### CSS Custom Properties (Required)

```svelte
<style>
  /* ✅ CORRECT: Use design tokens */
  .card {
    background: var(--color-charcoal);
    color: var(--color-white);
    padding: var(--space-md);
    border-radius: var(--radius-md);
  }
  
  /* ❌ WRONG: Hardcoded values */
  .card {
    background: #1a1a1a;
    color: white;
    padding: 16px;
  }
</style>
```

### Available Tokens

```css
/* Colors */
var(--color-primary)    /* #b4020c - Nutria Red */
var(--color-black)      /* #000000 */
var(--color-white)      /* #ffffff */
var(--color-charcoal)   /* #1a1a1a */
var(--color-gold)       /* #d4a853 */

/* Spacing */
var(--space-xs)  var(--space-sm)  var(--space-md)
var(--space-lg)  var(--space-xl)  var(--space-2xl)

/* Typography */
var(--font-heading)  var(--font-body)
var(--text-sm)  var(--text-base)  var(--text-lg)

/* Effects */
var(--radius-sm)  var(--radius-md)  var(--radius-lg)
var(--shadow-sm)  var(--shadow-md)  var(--shadow-lg)
```

---

## 📏 Clean Architecture in UI

### Layer Boundaries

```
┌─────────────────────────────────────────┐
│         PRESENTATION LAYER              │
├─────────────────────────────────────────┤
│  Components  │  Stores  │  Pages/Routes │
│  (.svelte)   │ (.svelte.ts) │ (+page)   │
└─────────────────────────────────────────┘
           │ Uses │
           ▼      
┌─────────────────────────────────────────┐
│          APPLICATION LAYER              │
│             (Use Cases)                 │
└─────────────────────────────────────────┘
           │ Uses │
           ▼
┌─────────────────────────────────────────┐
│           DOMAIN LAYER                  │
│      (Entities, Value Objects)          │
└─────────────────────────────────────────┘
```

### Import Rules

```typescript
// ✅ ALLOWED in presentation layer
import type { Product } from '$lib/domain/entities/Product';
import { GetProductsUseCase } from '$lib/application/useCases/GetProductsUseCase';

// ❌ FORBIDDEN in presentation layer
import { ProductRepository } from '$lib/infrastructure/repositories/ProductRepository';
```

---

## ✔️ Component Checklist

Before committing any component:

- [ ] Uses Svelte 5 Runes (`$state`, `$derived`, `$props`)
- [ ] NO deprecated syntax (`export let`, `$:`, writable stores)
- [ ] Props have TypeScript interface with `Props` naming
- [ ] Event handlers use `onclick` (not `on:click`)
- [ ] CSS uses design tokens, no hardcoded values
- [ ] Scoped styles (no `:global` unless necessary)
- [ ] Spanish UI text, English code
- [ ] Follows Clean Architecture imports
- [ ] Accessible (`aria-*` attributes, semantic HTML)

---

## 📚 Quick Reference Links

- [Svelte 5 Runes Docs](https://svelte.dev/docs/svelte/$state)
- [SvelteKit Routing](https://svelte.dev/docs/kit/routing)
- [Project BRIEF](../BRIEF.MD)
- [Design Tokens](../../src/lib/styles/variables.css)
