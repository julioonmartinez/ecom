<!--
  AddToCartToast.svelte
  Compact notification that appears when item is added to cart.
  Positioned in top-right corner to avoid obstructing content.
  
  Design System: Dark Mode + Bento Grid Style
  - Compact size, minimal footprint
  - Slides in from right
  - Auto-dismisses after 2.5 seconds
-->
<script lang="ts">
	import { Check, X } from 'lucide-svelte';
	import { cart } from '$lib/presentation/stores/cartStore.svelte.ts';
	import { fly } from 'svelte/transition';

	let visible = $state(false);
	let productName = $state('');
	let timeoutId: ReturnType<typeof setTimeout>;

	// Watch for cart additions
	$effect(() => {
		const lastAdded = cart.lastAddedItem;
		if (lastAdded) {
			productName = lastAdded.name;
			visible = true;

			// Auto-hide after 2.5 seconds
			clearTimeout(timeoutId);
			timeoutId = setTimeout(() => {
				visible = false;
			}, 2500);
		}
	});

	function dismiss() {
		visible = false;
		clearTimeout(timeoutId);
	}
</script>

{#if visible}
	<div class="toast" transition:fly={{ x: 100, duration: 250 }} role="status" aria-live="polite">
		<span class="toast-icon">
			<Check size={14} strokeWidth={3} />
		</span>
		<span class="toast-text">{productName}</span>
		<button class="toast-close" onclick={dismiss} aria-label="Cerrar">
			<X size={14} />
		</button>
	</div>
{/if}

<style>
	.toast {
		position: fixed;
		top: calc(var(--header-height, 72px) + 0.75rem);
		right: 0.75rem;
		z-index: 150;

		display: flex;
		align-items: center;
		gap: 0.5rem;

		background: var(--color-surface);
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 0.625rem;
		padding: 0.5rem 0.625rem;

		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
		max-width: 200px;
	}

	.toast-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 20px;
		height: 20px;
		background: var(--color-success, #22c55e);
		color: white;
		border-radius: 50%;
		flex-shrink: 0;
	}

	.toast-text {
		font-family: var(--font-body);
		font-size: 0.8125rem;
		font-weight: 500;
		color: var(--color-text-primary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 120px;
	}

	.toast-close {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 20px;
		height: 20px;
		background: transparent;
		border: none;
		color: var(--color-text-muted);
		cursor: pointer;
		border-radius: 0.25rem;
		flex-shrink: 0;
		margin-left: auto;
		opacity: 0.6;
		transition: opacity 0.15s ease;
	}

	.toast-close:hover {
		opacity: 1;
	}

	@media (prefers-reduced-motion: reduce) {
		.toast {
			transition: none;
		}
	}
</style>
