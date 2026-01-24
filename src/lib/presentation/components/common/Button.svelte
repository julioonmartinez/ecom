<!--
  Button.svelte
  Reusable button component with multiple variants and sizes.
  Supports primary, secondary, outline, and ghost styles.
  
  Design System: Dark Mode + Bento Grid Style
  - Uses Outfit font for headings
  - Hover effect: scale(1.05)
  - Rounded corners: 0.75rem
  - Supports icons inline with text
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
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-weight: 600;
		text-decoration: none;
		border-radius: 0.75rem;
		cursor: pointer;
		position: relative;
		transition:
			transform 0.15s ease,
			background-color 0.2s ease,
			box-shadow 0.2s ease,
			border-color 0.2s ease;
	}

	.button:focus-visible {
		outline: 2px solid var(--color-gold, #d4a574);
		outline-offset: 2px;
	}

	.button:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	/* Content wrapper - FLEX for icons + text alignment */
	.content {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
	}

	/* Sizes */
	.sm {
		padding: 0.5rem 1rem;
		font-size: 0.875rem;
		min-height: 36px;
	}

	.md {
		padding: 0.75rem 1.5rem;
		font-size: 1rem;
		min-height: 48px;
	}

	.lg {
		padding: 0.875rem 1.75rem;
		font-size: 1.125rem;
		min-height: 56px;
	}

	/* Variants */
	.primary {
		background-color: var(--color-primary, #c41e3a);
		color: white;
		border: none;
	}

	.primary:hover:not(:disabled) {
		transform: scale(1.05);
		box-shadow: 0 10px 30px rgba(196, 30, 58, 0.3);
	}

	.primary:active:not(:disabled) {
		transform: scale(0.98);
	}

	.secondary {
		background-color: var(--color-surface, #1f2937);
		color: var(--color-text-primary, #f5f5f5);
		border: none;
	}

	.secondary:hover:not(:disabled) {
		background-color: var(--color-surface-hover, #374151);
		transform: scale(1.03);
	}

	.secondary:active:not(:disabled) {
		transform: scale(0.98);
	}

	.outline {
		background-color: transparent;
		color: var(--color-text-primary, #f5f5f5);
		border: 2px solid rgba(255, 255, 255, 0.3);
	}

	.outline:hover:not(:disabled) {
		background-color: rgba(255, 255, 255, 0.08);
		border-color: rgba(255, 255, 255, 0.5);
		transform: scale(1.03);
	}

	.outline:active:not(:disabled) {
		transform: scale(0.98);
	}

	.ghost {
		background-color: transparent;
		color: var(--color-text-primary, #f5f5f5);
		border: none;
	}

	.ghost:hover:not(:disabled) {
		background-color: rgba(255, 255, 255, 0.1);
		transform: scale(1.02);
	}

	.ghost:active:not(:disabled) {
		transform: scale(0.98);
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
