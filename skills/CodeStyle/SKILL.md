# CodeStyle Skill

---
## METADATA
- **Name**: CodeStyle
- **Description**: Coding conventions, component patterns, and CSS guidelines for La Nutria
- **Trigger**: When writing components, TypeScript code, or CSS styles
- **Auto-invoke**: "Before creating any new component or modifying code, load this skill"
---

## 📝 Language Conventions

| Context | Language | Example |
|---------|----------|---------|
| Variables | English | `const cartItems = []` |
| Functions | English | `function calculateTotal()` |
| Comments | English | `// Get product by slug` |
| UI Labels | Spanish | `"Agregar al carrito"` |
| Error Messages | Spanish | `"Producto no encontrado"` |

## 🧩 Component Template

```svelte
<!--
  ComponentName.svelte
  Brief description in English.
-->
<script lang="ts">
  // 1. Imports
  import { onMount } from 'svelte';
  
  // 2. Props interface (TypeScript)
  interface Props {
    title: string;
    count?: number;
    onAction?: () => void;
  }
  
  // 3. Props with defaults (Svelte 5)
  let { title, count = 0, onAction }: Props = $props();
  
  // 4. Local state (Runes)
  let isOpen = $state(false);
  
  // 5. Derived values
  let doubled = $derived(count * 2);
  
  // 6. Effects
  $effect(() => {
    console.log('Count changed:', count);
  });
  
  // 7. Handlers (named functions)
  function handleClick() {
    isOpen = !isOpen;
    onAction?.();
  }
</script>

<!-- Semantic HTML -->
<article class="component-name">
  <h2>{title}</h2>
  <button onclick={handleClick}>
    {isOpen ? 'Cerrar' : 'Abrir'}
  </button>
</article>

<style>
  /* BEM-like naming */
  .component-name {
    /* Use CSS variables */
    background: var(--color-charcoal);
    padding: var(--space-4);
    border-radius: var(--radius-md);
  }
  
  /* Element */
  .component-name h2 {
    color: var(--color-white);
    font-family: var(--font-display);
  }
  
  /* Modifiers with :global() only when necessary */
  button {
    background: var(--color-primary);
    color: var(--color-white);
    transition: var(--transition-fast);
  }
  
  button:hover {
    transform: translateY(-2px);
  }
</style>
```

## 🎨 CSS Guidelines

### Always Use Variables
```css
/* ✅ Correct */
color: var(--color-primary);
padding: var(--space-4);
font-size: var(--text-lg);

/* ❌ Wrong */
color: #b4020c;
padding: 16px;
font-size: 18px;
```

### Mobile-First Breakpoints
```css
.element {
  /* Mobile (default) */
  padding: var(--space-2);
}

@media (min-width: 768px) {
  .element {
    /* Tablet */
    padding: var(--space-4);
  }
}

@media (min-width: 1024px) {
  .element {
    /* Desktop */
    padding: var(--space-6);
  }
}
```

### Touch Targets
```css
button, a {
  min-height: 48px;
  min-width: 48px;
}
```

## 📁 File Organization

```
presentation/components/
├── common/          # Button, Icon, Image, Modal
├── layout/          # Header, Footer, Container
├── product/         # ProductCard, ProductGrid
├── home/            # Hero, WeeklyHighlights
├── cart/            # CartDrawer, CartItem
└── calculator/      # Wizard steps
```

## ✅ Code Review Checklist

- [ ] Props have TypeScript interface
- [ ] Uses Svelte 5 Runes ($state, $derived, $effect)
- [ ] Code comments in English
- [ ] UI text in Spanish
- [ ] Uses CSS variables (no hardcoded values)
- [ ] Mobile-first CSS
- [ ] Touch targets ≥ 48px
- [ ] Semantic HTML elements
- [ ] Accessibility (aria-labels when needed)
