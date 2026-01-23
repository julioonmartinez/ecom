<!--
  CartItem.svelte
  Individual cart item display with quantity controls.
-->
<script lang="ts">
	import type { CartItem } from '$lib/domain/entities/CartItem';
	import Image from '$lib/presentation/components/common/Image.svelte';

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
			−
		</button>
		<span class="qty-value">{formattedWeight}</span>
		<button class="qty-btn" onclick={increaseQuantity} aria-label="Aumentar cantidad"> + </button>
	</div>

	<div class="item-total">
		${Math.round(itemTotal).toLocaleString()}
	</div>

	<button class="remove-btn" onclick={handleRemove} aria-label="Eliminar del carrito"> ✕ </button>
</article>

<style>
	.cart-item {
		display: grid;
		grid-template-columns: 64px 1fr auto;
		gap: var(--space-3);
		padding: var(--space-4);
		background-color: var(--color-charcoal);
		border-radius: var(--radius-lg);
		align-items: center;
	}

	@media (min-width: 640px) {
		.cart-item {
			grid-template-columns: 80px 1fr auto auto auto;
		}
	}

	.item-image {
		width: 64px;
		height: 64px;
		border-radius: var(--radius-md);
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
		gap: var(--space-1);
		min-width: 0;
	}

	.item-name {
		font-family: var(--font-display);
		font-size: var(--text-base);
		font-weight: var(--font-semibold);
		color: var(--color-white);
		text-decoration: none;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.item-name:hover {
		color: var(--color-primary);
	}

	.item-price {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
	}

	.item-quantity {
		display: flex;
		align-items: center;
		gap: var(--space-2);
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
		background-color: var(--color-gray-800);
		color: var(--color-white);
		border: 1px solid var(--color-gray-700);
		border-radius: var(--radius-md);
		font-size: var(--text-lg);
		cursor: pointer;
		transition: background-color var(--transition-fast);
	}

	.qty-btn:hover:not(:disabled) {
		background-color: var(--color-gray-700);
	}

	.qty-btn:disabled {
		opacity: 0.4;
		cursor: not-allowed;
	}

	.qty-value {
		font-family: var(--font-display);
		font-weight: var(--font-semibold);
		color: var(--color-white);
		min-width: 60px;
		text-align: center;
	}

	.item-total {
		font-family: var(--font-display);
		font-size: var(--text-lg);
		font-weight: var(--font-bold);
		color: var(--color-gold);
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
		color: var(--color-gray-500);
		border: none;
		cursor: pointer;
		font-size: var(--text-lg);
		transition: color var(--transition-fast);
		position: absolute;
		top: var(--space-2);
		right: var(--space-2);
	}

	@media (min-width: 640px) {
		.remove-btn {
			position: static;
		}
	}

	.cart-item {
		position: relative;
	}

	.remove-btn:hover {
		color: var(--color-primary);
	}
</style>
