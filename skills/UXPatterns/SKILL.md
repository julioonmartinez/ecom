---
name: UX Patterns
description: User experience patterns and interaction design guidelines for La Nutria PWA
trigger: When designing user flows, creating interactive components, or implementing animations
scope: UI
auto_invoke: "Load this skill when working on user interactions, navigation, forms, or micro-animations"
---

# UX Patterns Skill

> **Mission**: Create delightful, intuitive user experiences that feel premium and responsive.

---

## 🎯 When to Activate

| Context | Activate? |
|---------|-----------|
| Creating navigation/menus | ✅ Yes |
| Building forms | ✅ Yes |
| Adding animations/transitions | ✅ Yes |
| Designing user flows | ✅ Yes |
| Pure data logic | ❌ No |

---

## 🏪 E-commerce UX Patterns

### Product Card Interactions

```svelte
<script lang="ts">
  let isHovered = $state(false);
  let isLoading = $state(false);
  
  async function handleAddToCart() {
    isLoading = true;
    await addToCart(product);
    isLoading = false;
    // Trigger success feedback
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
        <button onclick={handleAddToCart} disabled={isLoading}>
          {isLoading ? 'Agregando...' : 'Agregar'}
        </button>
      </div>
    {/if}
  </div>
</article>

<style>
  .product-card {
    transition: transform var(--transition-base), 
                box-shadow var(--transition-base);
  }
  
  .product-card.hovered {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
  }
  
  .quick-actions {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(transparent, rgba(0,0,0,0.8));
    padding: var(--space-md);
  }
</style>
```

### Cart Drawer Pattern

```svelte
<!-- Slide-in drawer from right -->
<script lang="ts">
  interface Props {
    isOpen: boolean;
    onClose: () => void;
  }
  let { isOpen, onClose }: Props = $props();
</script>

{#if isOpen}
  <!-- Backdrop -->
  <div 
    class="backdrop" 
    onclick={onClose}
    transition:fade={{ duration: 200 }}
  />
  
  <!-- Drawer -->
  <aside 
    class="cart-drawer"
    transition:fly={{ x: 300, duration: 300 }}
  >
    <header class="drawer-header">
      <h2>Tu Carrito</h2>
      <button onclick={onClose} aria-label="Cerrar">✕</button>
    </header>
    <div class="drawer-content">
      <slot />
    </div>
    <footer class="drawer-footer">
      <button class="checkout-btn">Finalizar Pedido</button>
    </footer>
  </aside>
{/if}

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 100;
  }
  
  .cart-drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(400px, 90vw);
    background: var(--color-charcoal);
    z-index: 101;
    display: flex;
    flex-direction: column;
  }
</style>
```

---

## 📱 Mobile-First Patterns

### Touch-Friendly Navigation

```svelte
<nav class="mobile-nav">
  {#each navItems as item}
    <a 
      href={item.href}
      class="nav-item"
      class:active={currentPath === item.href}
    >
      <span class="icon">{@html item.icon}</span>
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
    background: var(--color-black);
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
    min-height: 48px; /* Touch target */
    padding: var(--space-sm);
    color: var(--color-white);
    text-decoration: none;
    opacity: 0.7;
    transition: opacity var(--transition-fast);
  }
  
  .nav-item.active {
    opacity: 1;
    color: var(--color-primary);
  }
  
  .label {
    font-size: var(--text-xs);
  }
</style>
```

### Swipe Actions (Mobile)

```css
/* Swipeable list item */
.swipe-container {
  position: relative;
  overflow: hidden;
}

.swipe-actions {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  display: flex;
  transform: translateX(100%);
  transition: transform var(--transition-base);
}

.swipe-container.swiped .swipe-actions {
  transform: translateX(0);
}

.action-delete {
  background: var(--color-primary);
  color: white;
  padding: 0 var(--space-lg);
  display: flex;
  align-items: center;
}
```

---

## ✨ Micro-Animations

### Button States

```css
.btn {
  position: relative;
  overflow: hidden;
  transition: transform var(--transition-fast),
              background-color var(--transition-fast);
}

/* Hover lift */
.btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

/* Active press */
.btn:active:not(:disabled) {
  transform: translateY(0) scale(0.98);
}

/* Ripple effect */
.btn::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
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

<!-- Pulsing dot -->
<div class="loading-dots">
  <span></span>
  <span></span>
  <span></span>
</div>

<style>
  .skeleton {
    background: linear-gradient(
      90deg,
      var(--color-charcoal) 25%,
      rgba(255,255,255,0.1) 50%,
      var(--color-charcoal) 75%
    );
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: var(--radius-sm);
  }
  
  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
  
  .spinner {
    width: 24px;
    height: 24px;
    border: 3px solid var(--color-charcoal);
    border-top-color: var(--color-primary);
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

## 📝 Form Patterns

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
    border-bottom: 2px solid var(--color-charcoal);
    color: var(--color-white);
    font-size: var(--text-base);
    transition: border-color var(--transition-base);
  }
  
  label {
    position: absolute;
    left: 0;
    top: var(--space-md);
    color: rgba(255,255,255,0.5);
    pointer-events: none;
    transition: all var(--transition-base);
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
    background: var(--color-primary);
    transition: all var(--transition-base);
  }
  
  .input-group.focused .underline {
    left: 0;
    width: 100%;
  }
</style>
```

### Form Validation Feedback

```svelte
<div class="field" class:error={hasError} class:valid={isValid}>
  <input type="email" bind:value={email} />
  {#if hasError}
    <span class="error-message" transition:slide>
      {errorMessage}
    </span>
  {/if}
</div>

<style>
  .field.error input {
    border-color: var(--color-primary);
    animation: shake 0.4s ease-in-out;
  }
  
  .field.valid input {
    border-color: #22c55e;
  }
  
  .error-message {
    color: var(--color-primary);
    font-size: var(--text-sm);
    margin-top: var(--space-xs);
  }
  
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
</style>
```

---

## 🔔 Feedback Patterns

### Toast Notifications

```svelte
<!-- ToastContainer.svelte -->
<script lang="ts">
  import { toasts } from '$lib/presentation/stores/toastStore.svelte';
</script>

<div class="toast-container">
  {#each toasts.items as toast (toast.id)}
    <div 
      class="toast toast-{toast.type}"
      transition:fly={{ y: 50, duration: 300 }}
    >
      <span class="icon">{toast.icon}</span>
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
    background: var(--color-charcoal);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
    border-left: 4px solid;
  }
  
  .toast-success { border-color: #22c55e; }
  .toast-error { border-color: var(--color-primary); }
  .toast-info { border-color: var(--color-gold); }
</style>
```

---

## ♿ Accessibility Patterns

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

## ✔️ UX Checklist

Before shipping any interaction:

- [ ] Touch targets ≥ 48px
- [ ] Visible loading states
- [ ] Error feedback is clear
- [ ] Success confirmation shown
- [ ] Keyboard navigable
- [ ] Focus styles visible
- [ ] Respects `prefers-reduced-motion`
- [ ] Transitions < 300ms
- [ ] No layout shifts (CLS)
- [ ] Mobile-first responsive
