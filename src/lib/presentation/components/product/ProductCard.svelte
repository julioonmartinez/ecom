<!--
  ProductCard.svelte
  Product display card with image, name, price, and add to cart CTA.
  Optimized for touch on mobile with hover effects on desktop.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - JetBrains Mono for prices
  - Surface layer for card background
  - Scale hover effects
-->
<script lang="ts">
	import type { Product } from '$lib/domain/entities/Product';
	import { formatPrice } from '$lib/domain/entities/Product';
	import { getCategoryName } from '$lib/domain/entities/Category';
	import Image from '$lib/presentation/components/common/Image.svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';
	import { Star, Plus, ShoppingCart } from 'lucide-svelte';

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
				<span class="featured-badge">
					<Star size={12} strokeWidth={2.5} />
					<span>Destacado</span>
				</span>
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
					<span class="price-unit">/kg</span>
				</div>

				{#if product.inStock}
					<Button variant="primary" size="sm" onclick={handleAddToCart}>
						<Plus size={16} strokeWidth={2.5} />
						<span>Agregar</span>
					</Button>
				{:else}
					<span class="out-of-stock-text">No disponible</span>
				{/if}
			</div>
		</div>
	</a>
</article>

<style>
	.product-card {
		background: var(--color-surface);
		border-radius: 1.5rem;
		overflow: hidden;
		border: 1px solid rgba(255, 255, 255, 0.04);
		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease;
	}

	.product-card:hover {
		transform: translateY(-4px) scale(1.01);
		box-shadow: var(--shadow-card-hover);
	}

	.card-link {
		display: block;
		text-decoration: none;
		color: inherit;
	}

	/* Image Container */
	.card-image {
		position: relative;
		overflow: hidden;
	}

	.card-image :global(img) {
		transition: transform 0.3s ease;
	}

	.product-card:hover .card-image :global(img) {
		transform: scale(1.05);
	}

	.featured-badge {
		position: absolute;
		top: 0.75rem;
		left: 0.75rem;
		display: flex;
		align-items: center;
		gap: 0.25rem;
		background: var(--color-gold);
		color: var(--color-canvas);
		padding: 0.25rem 0.625rem;
		border-radius: 0.5rem;
		font-family: var(--font-heading);
		font-size: 0.6875rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.03em;
	}

	.out-of-stock-overlay {
		position: absolute;
		inset: 0;
		background: rgba(15, 15, 15, 0.7);
		backdrop-filter: blur(2px);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.out-of-stock-overlay span {
		background: var(--color-canvas);
		color: var(--color-text-primary);
		padding: 0.5rem 1rem;
		border-radius: 0.5rem;
		font-family: var(--font-heading);
		font-weight: 600;
		text-transform: uppercase;
		font-size: 0.875rem;
	}

	/* Content */
	.card-content {
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
	}

	.card-category {
		font-family: var(--font-body);
		font-size: 0.6875rem;
		font-weight: 600;
		color: var(--color-gold);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.card-title {
		font-family: var(--font-heading);
		font-size: 1.0625rem;
		font-weight: 700;
		color: var(--color-text-primary);
		margin: 0;
		letter-spacing: -0.01em;
	}

	.card-description {
		font-family: var(--font-body);
		font-size: 0.8125rem;
		color: var(--color-text-secondary);
		line-height: 1.5;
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
		margin-top: 0.5rem;
		padding-top: 0.75rem;
		border-top: 1px solid rgba(255, 255, 255, 0.06);
	}

	.price-container {
		display: flex;
		align-items: baseline;
		gap: 0.125rem;
	}

	.price {
		font-family: var(--font-mono);
		font-size: 1.25rem;
		font-weight: 700;
		color: var(--color-gold);
		font-feature-settings: 'tnum';
	}

	.price-unit {
		font-family: var(--font-body);
		font-size: 0.75rem;
		color: var(--color-text-muted);
	}

	.out-of-stock-text {
		font-family: var(--font-body);
		font-size: 0.8125rem;
		color: var(--color-text-muted);
		font-style: italic;
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.product-card,
		.card-image :global(img) {
			transition: none;
		}
	}
</style>
