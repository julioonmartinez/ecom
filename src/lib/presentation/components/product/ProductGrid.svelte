<!--
  ProductGrid.svelte
  Responsive grid layout for displaying product cards.
-->
<script lang="ts">
	import type { Product } from '$lib/domain/entities/Product';
	import ProductCard from './ProductCard.svelte';

	interface Props {
		/** Products to display */
		products: Product[];
		/** Callback when add to cart is clicked */
		onAddToCart?: (product: Product) => void;
	}

	let { products, onAddToCart }: Props = $props();
</script>

{#if products.length === 0}
	<div class="empty-state">
		<span class="empty-icon">🔍</span>
		<h3 class="empty-title">No se encontraron productos</h3>
		<p class="empty-text">Intenta con otros filtros o categorías</p>
	</div>
{:else}
	<div class="products-grid">
		{#each products as product (product.id)}
			<ProductCard {product} {onAddToCart} />
		{/each}
	</div>
{/if}

<style>
	.products-grid {
		display: grid;
		grid-template-columns: repeat(1, 1fr);
		gap: var(--space-5);
	}

	@media (min-width: 640px) {
		.products-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.products-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	@media (min-width: 1280px) {
		.products-grid {
			grid-template-columns: repeat(4, 1fr);
		}
	}

	/* Empty State */
	.empty-state {
		text-align: center;
		padding: var(--space-9) var(--space-4);
	}

	.empty-icon {
		font-size: 64px;
		display: block;
		margin-bottom: var(--space-4);
	}

	.empty-title {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		color: var(--color-white);
		margin: 0 0 var(--space-2);
	}

	.empty-text {
		font-size: var(--text-base);
		color: var(--color-gray-400);
		margin: 0;
	}
</style>
