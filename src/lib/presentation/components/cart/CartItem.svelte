<!--
  CartItem.svelte
  Individual cart item display with quantity controls.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - JetBrains Mono for weights and prices
  - Surface layer for card background
-->
<script lang="ts">
	import type { CartItem } from '$lib/domain/entities/CartItem';
	import Image from '$lib/presentation/components/common/Image.svelte';
	import { Minus, Plus, X } from 'lucide-svelte';

	interface Props {
		/** Cart item data */
		item: CartItem;
		/** Callback when quantity changes */
		onQuantityChange?: (productId: string, quantity: number) => void;
		/** Callback when item is removed */
		onRemove?: (productId: string) => void;
	}

	let { item, onQuantityChange, onRemove }: Props = $props();

	// Calculate total for this item
	let itemTotal = $derived(
		item.isWeightBased ? (item.pricePerKg * item.quantity) / 1000 : item.pricePerKg * item.quantity
	);

	// Format weight for display
	let formattedWeight = $derived(
		item.quantity >= 1000 ? `${(item.quantity / 1000).toFixed(1)} kg` : `${item.quantity} g`
	);

	function increaseQuantity() {
		onQuantityChange?.(item.productId, item.quantity + 100);
	}

	function decreaseQuantity() {
		if (item.quantity > 100) {
			onQuantityChange?.(item.productId, item.quantity - 100);
		}
	}

	function handleRemove() {
		onRemove?.(item.productId);
	}
</script>

<article class="cart-item">
	<a href="/catalogo/{item.productSlug}" class="item-image">
		<Image src={item.image} alt={item.name} aspectRatio="1 / 1" />
	</a>

	<div class="item-details">
		<a href="/catalogo/{item.productSlug}" class="item-name">
			{item.name}
		</a>
		<span class="item-price">${item.pricePerKg}/kg</span>
	</div>

	<div class="item-quantity">
		<button
			class="qty-btn"
			onclick={decreaseQuantity}
			disabled={item.quantity <= 100}
			aria-label="Disminuir cantidad"
		>
			<Minus size={14} strokeWidth={2.5} />
		</button>
		<span class="qty-value">{formattedWeight}</span>
		<button class="qty-btn" onclick={increaseQuantity} aria-label="Aumentar cantidad">
			<Plus size={14} strokeWidth={2.5} />
		</button>
	</div>

	<div class="item-total">
		${Math.round(itemTotal).toLocaleString()}
	</div>

	<button class="remove-btn" onclick={handleRemove} aria-label="Eliminar del carrito">
		<X size={16} strokeWidth={2} />
	</button>
</article>

<style>
	.cart-item {
		position: relative;
		display: grid;
		grid-template-columns: 64px 1fr auto;
		gap: 0.75rem;
		padding: 1rem;
		background: var(--color-surface);
		border-radius: 1rem;
		border: 1px solid var(--color-border);
		align-items: center;
	}

	@media (min-width: 640px) {
		.cart-item {
			grid-template-columns: 80px 1fr auto auto auto;
			padding: 1.25rem;
		}
	}

	.item-image {
		width: 64px;
		height: 64px;
		border-radius: 0.75rem;
		overflow: hidden;
	}

	@media (min-width: 640px) {
		.item-image {
			width: 80px;
			height: 80px;
		}
	}

	.item-details {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		min-width: 0;
	}

	.item-name {
		font-family: var(--font-heading);
		font-size: 0.9375rem;
		font-weight: 600;
		color: var(--color-text-primary);
		text-decoration: none;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		transition: color 0.15s ease;
	}

	.item-name:hover {
		color: var(--color-gold);
	}

	.item-price {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		color: var(--color-text-muted);
		font-feature-settings: 'tnum';
	}

	.item-quantity {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		grid-column: 2 / -1;
	}

	@media (min-width: 640px) {
		.item-quantity {
			grid-column: auto;
		}
	}

	.qty-btn {
		width: 32px;
		height: 32px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-canvas-elevated);
		color: var(--color-text-primary);
		border: 1px solid var(--color-border);
		border-radius: 0.5rem;
		cursor: pointer;
		transition:
			background-color 0.15s ease,
			border-color 0.15s ease;
	}

	.qty-btn:hover:not(:disabled) {
		background: var(--color-surface-hover);
		border-color: var(--color-text-muted);
	}

	.qty-btn:disabled {
		opacity: 0.3;
		cursor: not-allowed;
	}

	.qty-value {
		font-family: var(--font-mono);
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--color-text-primary);
		min-width: 56px;
		text-align: center;
		font-feature-settings: 'tnum';
	}

	.item-total {
		font-family: var(--font-mono);
		font-size: 1rem;
		font-weight: 700;
		color: var(--color-gold);
		font-feature-settings: 'tnum';
		display: none;
	}

	@media (min-width: 640px) {
		.item-total {
			display: block;
		}
	}

	.remove-btn {
		width: 32px;
		height: 32px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: none;
		color: var(--color-text-muted);
		border: none;
		cursor: pointer;
		border-radius: 0.5rem;
		transition:
			color 0.15s ease,
			background-color 0.15s ease;
		position: absolute;
		top: 0.5rem;
		right: 0.5rem;
	}

	@media (min-width: 640px) {
		.remove-btn {
			position: static;
		}
	}

	.remove-btn:hover {
		color: var(--color-primary);
		background: rgba(180, 2, 12, 0.1);
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.item-name,
		.qty-btn,
		.remove-btn {
			transition: none;
		}
	}
</style>
