<!--
  ProductCard.svelte
  Product display card with image, name, price, and add to cart CTA.
  Optimized for touch on mobile with hover effects on desktop.
-->
<script lang="ts">
	import type { Product } from '$lib/domain/entities/Product';
	import { formatPrice } from '$lib/domain/entities/Product';
	import { getCategoryName } from '$lib/domain/entities/Category';
	import Image from '$lib/presentation/components/common/Image.svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';

	interface Props {
		/** Product to display */
		product: Product;
		/** Callback when add to cart is clicked */
		onAddToCart?: (product: Product) => void;
	}

	let { product, onAddToCart }: Props = $props();

	function handleAddToCart(event: MouseEvent) {
		event.preventDefault();
		event.stopPropagation();
		onAddToCart?.(product);
	}
</script>

<article class="product-card">
	<a href="/catalogo/{product.slug}" class="card-link">
		<!-- Image -->
		<div class="card-image">
			<Image
				src={product.image}
				alt={product.name}
				placeholder={product.placeholder}
				aspectRatio="4 / 3"
			/>

			<!-- Featured badge -->
			{#if product.featured}
				<span class="featured-badge">⭐ Destacado</span>
			{/if}

			<!-- Out of stock overlay -->
			{#if !product.inStock}
				<div class="out-of-stock-overlay">
					<span>Agotado</span>
				</div>
			{/if}
		</div>

		<!-- Content -->
		<div class="card-content">
			<!-- Category -->
			<span class="card-category">
				{getCategoryName(product.category)}
			</span>

			<!-- Name -->
			<h3 class="card-title">{product.name}</h3>

			<!-- Description -->
			<p class="card-description">{product.description}</p>

			<!-- Price and CTA -->
			<div class="card-footer">
				<div class="price-container">
					<span class="price">{formatPrice(product.pricePerKg)}</span>
				</div>

				{#if product.inStock}
					<Button variant="primary" size="sm" onclick={handleAddToCart}>+ Agregar</Button>
				{:else}
					<span class="out-of-stock-text">No disponible</span>
				{/if}
			</div>
		</div>
	</a>
</article>

<style>
	.product-card {
		background-color: var(--color-charcoal);
		border-radius: var(--radius-xl);
		overflow: hidden;
		transition:
			transform var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.product-card:hover {
		transform: translateY(-4px);
		box-shadow: var(--shadow-xl);
	}

	.card-link {
		display: block;
		text-decoration: none;
		color: inherit;
	}

	/* Image Container */
	.card-image {
		position: relative;
	}

	.featured-badge {
		position: absolute;
		top: var(--space-3);
		left: var(--space-3);
		background-color: var(--color-gold);
		color: var(--color-black);
		padding: var(--space-1) var(--space-2);
		border-radius: var(--radius-sm);
		font-family: var(--font-display);
		font-size: var(--text-xs);
		font-weight: var(--font-bold);
		text-transform: uppercase;
		letter-spacing: var(--tracking-wide);
	}

	.out-of-stock-overlay {
		position: absolute;
		inset: 0;
		background-color: rgba(0, 0, 0, 0.6);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.out-of-stock-overlay span {
		background-color: var(--color-black);
		color: var(--color-white);
		padding: var(--space-2) var(--space-4);
		border-radius: var(--radius-md);
		font-family: var(--font-display);
		font-weight: var(--font-bold);
		text-transform: uppercase;
	}

	/* Content */
	.card-content {
		padding: var(--space-4);
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.card-category {
		font-family: var(--font-body);
		font-size: var(--text-xs);
		font-weight: var(--font-medium);
		color: var(--color-gold);
		text-transform: uppercase;
		letter-spacing: var(--tracking-wider);
	}

	.card-title {
		font-family: var(--font-display);
		font-size: var(--text-lg);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0;
	}

	.card-description {
		font-size: var(--text-sm);
		color: var(--color-gray-300);
		line-height: var(--leading-relaxed);
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
		margin: 0;
	}

	/* Footer */
	.card-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: var(--space-2);
		padding-top: var(--space-3);
		border-top: 1px solid var(--color-gray-800);
	}

	.price-container {
		display: flex;
		flex-direction: column;
	}

	.price {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
	}

	.out-of-stock-text {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
		font-style: italic;
	}
</style>
