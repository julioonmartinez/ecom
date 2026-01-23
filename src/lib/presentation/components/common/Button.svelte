<!--
  Button.svelte
  Reusable button component with multiple variants and sizes.
  Supports primary, secondary, outline, and ghost styles.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';

  /**
   * Button variants for different use cases.
   */
  type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

  /**
   * Button sizes.
   */
  type ButtonSize = 'sm' | 'md' | 'lg';

  interface Props {
    /** Button style variant */
    variant?: ButtonVariant;
    /** Button size */
    size?: ButtonSize;
    /** Full width button */
    fullWidth?: boolean;
    /** Disabled state */
    disabled?: boolean;
    /** Loading state */
    loading?: boolean;
    /** HTML button type */
    type?: 'button' | 'submit' | 'reset';
    /** Optional href to render as anchor */
    href?: string;
    /** Click handler */
    onclick?: (event: MouseEvent) => void;
    /** Button content */
    children: Snippet;
  }

  let {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    disabled = false,
    loading = false,
    type = 'button',
    href,
    onclick,
    children
  }: Props = $props();

  // Handle click with loading prevention
  function handleClick(event: MouseEvent) {
    if (loading || disabled) {
      event.preventDefault();
      return;
    }
    onclick?.(event);
  }
</script>

{#if href && !disabled}
  <a
    {href}
    class="button {variant} {size}"
    class:full-width={fullWidth}
    class:loading
    onclick={handleClick}
  >
    {#if loading}
      <span class="spinner" aria-hidden="true"></span>
    {/if}
    <span class="content" class:invisible={loading}>
      {@render children()}
    </span>
  </a>
{:else}
  <button
    {type}
    class="button {variant} {size}"
    class:full-width={fullWidth}
    class:loading
    disabled={disabled || loading}
    onclick={handleClick}
  >
    {#if loading}
      <span class="spinner" aria-hidden="true"></span>
    {/if}
    <span class="content" class:invisible={loading}>
      {@render children()}
    </span>
  </button>
{/if}

<style>
  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    font-family: var(--font-display);
    font-weight: var(--font-semibold);
    text-decoration: none;
    border-radius: var(--radius-md);
    cursor: pointer;
    transition:
      background-color var(--transition-fast),
      transform var(--transition-fast),
      box-shadow var(--transition-fast);
    position: relative;
  }

  .button:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }

  .button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Sizes */
  .sm {
    padding: var(--space-2) var(--space-3);
    font-size: var(--text-sm);
    min-height: 36px;
  }

  .md {
    padding: var(--space-3) var(--space-5);
    font-size: var(--text-base);
    min-height: 48px;
  }

  .lg {
    padding: var(--space-4) var(--space-6);
    font-size: var(--text-lg);
    min-height: 56px;
  }

  /* Variants */
  .primary {
    background-color: var(--color-primary);
    color: var(--color-white);
    border: none;
  }

  .primary:hover:not(:disabled) {
    background-color: var(--color-primary-dark);
    transform: translateY(-2px);
    box-shadow: var(--shadow-glow-primary);
  }

  .secondary {
    background-color: var(--color-charcoal);
    color: var(--color-white);
    border: none;
  }

  .secondary:hover:not(:disabled) {
    background-color: var(--color-gray-700);
    transform: translateY(-2px);
  }

  .outline {
    background-color: transparent;
    color: var(--color-white);
    border: var(--border-medium) solid var(--color-white);
  }

  .outline:hover:not(:disabled) {
    background-color: var(--color-white);
    color: var(--color-black);
    transform: translateY(-2px);
  }

  .ghost {
    background-color: transparent;
    color: var(--color-white);
    border: none;
  }

  .ghost:hover:not(:disabled) {
    background-color: rgba(255, 255, 255, 0.1);
  }

  /* Full width */
  .full-width {
    width: 100%;
  }

  /* Loading state */
  .loading {
    pointer-events: none;
  }

  .spinner {
    position: absolute;
    width: 20px;
    height: 20px;
    border: 2px solid transparent;
    border-top-color: currentColor;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .content.invisible {
    visibility: hidden;
  }
</style>
