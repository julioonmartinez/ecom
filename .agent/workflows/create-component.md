---
description: How to create new components following project conventions
---

# Creating Components in La Nutria

## Component Location
All components live in `src/lib/presentation/components/` organized by feature:
- `common/` - Shared reusable components (Button, Icon, Image)
- `layout/` - Layout components (Header, Footer, Container)
- `product/` - Product-related components
- `home/` - Home page specific components
- `cart/` - Shopping cart components
- `calculator/` - Grill calculator components

## Component Template

```svelte
<!--
  ComponentName.svelte
  Brief description of what this component does.
-->
<script lang="ts">
  // 1. Imports
  import { someFunction } from '$lib/path';
  
  // 2. Props interface
  interface Props {
    requiredProp: string;
    optionalProp?: number;
    onAction?: () => void;
  }
  
  // 3. Props destructuring with defaults
  let { 
    requiredProp, 
    optionalProp = 10,
    onAction 
  }: Props = $props();
  
  // 4. Local state (Svelte 5 Runes)
  let count = $state(0);
  
  // 5. Derived values
  let doubled = $derived(count * 2);
  
  // 6. Effects
  $effect(() => {
    console.log('Count changed:', count);
  });
  
  // 7. Event handlers
  function handleClick() {
    count++;
    onAction?.();
  }
</script>

<!-- Template with semantic HTML -->
<div class="component-name">
  <p>{requiredProp}</p>
  <button onclick={handleClick}>
    Click me ({count})
  </button>
</div>

<style>
  /* Use CSS variables from design system */
  .component-name {
    background: var(--color-charcoal);
    padding: var(--space-4);
    border-radius: var(--radius-md);
  }
  
  button {
    background: var(--color-primary);
    color: var(--color-white);
    padding: var(--space-2) var(--space-4);
    border: none;
    border-radius: var(--radius-sm);
    cursor: pointer;
    transition: var(--transition-fast);
  }
  
  button:hover {
    background: var(--color-primary-dark);
    transform: translateY(-1px);
  }
</style>
```

## CSS Guidelines

### Always use CSS variables:
```css
/* ✅ Correct */
color: var(--color-primary);
padding: var(--space-4);

/* ❌ Wrong */
color: #b4020c;
padding: 16px;
```

### Mobile-first approach:
```css
.element {
  /* Mobile styles (default) */
  padding: var(--space-2);
}

@media (min-width: 768px) {
  .element {
    /* Tablet and up */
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

### Animation guidelines:
```css
/* Use predefined transitions */
transition: var(--transition-fast);   /* 150ms */
transition: var(--transition-base);   /* 200ms */
transition: var(--transition-slow);   /* 300ms */

/* Hover effects */
button:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}
```

## Checklist Before Commit
- [ ] Props have TypeScript interface
- [ ] Comments and code in English
- [ ] UI text in Spanish
- [ ] Uses CSS variables
- [ ] Mobile-first styles
- [ ] Accessibility (aria-labels, semantic HTML)
