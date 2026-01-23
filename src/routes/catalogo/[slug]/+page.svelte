<!--
  Product Detail Page
  Full product view with image, description, and add to cart.
-->
<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { getProductBySlug, getProductsByCategory } from '$lib/data/products';
	import { getCategoryName } from '$lib/domain/entities/Category';
	import { formatPrice } from '$lib/domain/entities/Product';
	import Image from '$lib/presentation/components/common/Image.svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';
	import ProductCard from '$lib/presentation/components/product/ProductCard.svelte';
	import type { Product } from '$lib/domain/entities/Product';

	// Get product from slug
	let product = $derived(getProductBySlug($page.params.slug));

	// Get related products (same category, excluding current)
	let relatedProducts = $derived(() => {
		if (!product) return [];
		return getProductsByCategory(product.category)
			.filter((p) => p.id !== product!.id)
			.slice(0, 4);
	});

	// Quantity selector
	let quantity = $state(500); // grams

	function increaseQuantity() {
		quantity += 100;
	}

	function decreaseQuantity() {
		if (quantity > 100) {
			quantity -= 100;
		}
	}

	function calculateTotal(): number {
		if (!product) return 0;
		return (product.pricePerKg * quantity) / 1000;
	}

	function handleAddToCart() {
		if (!product) return;
		// TODO: Implement cart functionality
		console.log('Add to cart:', product.name, quantity, 'g');
	}

	function handleAddRelated(p: Product) {
		console.log('Add related to cart:', p.name);
	}

	// Redirect if product not found
	$effect(() => {
		if (!product && $page.params.slug) {
			goto('/catalogo');
		}
	});
</script>

<svelte:head>
	{#if product}
		<title>{product.name} | La Nutria - Cortes Selectos</title>
		<meta name="description" content={product.description} />
	{:else}
		<title>Producto no encontrado | La Nutria</title>
	{/if}
</svelte:head>

{#if product}
	<div class="product-page">
		<div class="container">
			<!-- Breadcrumb -->
			<nav class="breadcrumb" aria-label="Navegación">
				<a href="/">Inicio</a>
				<span class="separator">/</span>
				<a href="/catalogo">Catálogo</a>
				<span class="separator">/</span>
				<a href="/catalogo?categoria={product.category}">
					{getCategoryName(product.category)}
				</a>
				<span class="separator">/</span>
				<span class="current">{product.name}</span>
			</nav>

			<!-- Main Content -->
			<div class="product-layout">
				<!-- Image Section -->
				<div class="product-image">
					<Image
						src={product.image}
						alt={product.name}
						placeholder={product.placeholder}
						aspectRatio="4 / 3"
					/>
					{#if product.featured}
						<span class="featured-badge">⭐ Destacado</span>
					{/if}
				</div>

				<!-- Details Section -->
				<div class="product-details">
					<!-- Category & Tags -->
					<div class="product-meta">
						<span class="category">{getCategoryName(product.category)}</span>
						{#each product.tags.slice(0, 3) as tag}
							<span class="tag">{tag}</span>
						{/each}
					</div>

					<!-- Name -->
					<h1 class="product-name">{product.name}</h1>

					<!-- Description -->
					<p class="product-description">{product.description}</p>

					<!-- Price -->
					<div class="price-section">
						<span class="price">{formatPrice(product.pricePerKg)}</span>
					</div>

					<!-- Flavor & Cooking Info -->
					{#if product.flavorProfile || product.cookingSuggestion}
						<div class="product-info">
							{#if product.flavorProfile}
								<div class="info-item">
									<span class="info-label">🍖 Perfil de sabor</span>
									<span class="info-value">{product.flavorProfile}</span>
								</div>
							{/if}
							{#if product.cookingSuggestion}
								<div class="info-item">
									<span class="info-label">🔥 Sugerencia de cocción</span>
									<span class="info-value">{product.cookingSuggestion}</span>
								</div>
							{/if}
						</div>
					{/if}

					<!-- Quantity Selector -->
					<div class="quantity-section">
						<label class="quantity-label">Cantidad (gramos)</label>
						<div class="quantity-controls">
							<button
								class="quantity-btn"
								onclick={decreaseQuantity}
								disabled={quantity <= 100}
								aria-label="Disminuir cantidad"
							>
								−
							</button>
							<span class="quantity-value">{quantity}g</span>
							<button
								class="quantity-btn"
								onclick={increaseQuantity}
								aria-label="Aumentar cantidad"
							>
								+
							</button>
						</div>
						<span class="quantity-total">
							Total: ${calculateTotal().toFixed(2)} MXN
						</span>
					</div>

					<!-- Add to Cart -->
					{#if product.inStock}
						<div class="actions">
							<Button variant="primary" size="lg" fullWidth onclick={handleAddToCart}>
								🛒 Agregar al Carrito
							</Button>
							<a
								href="https://wa.me/524411234567?text=Hola, me interesa: {product.name} ({quantity}g)"
								class="whatsapp-link"
								target="_blank"
								rel="noopener noreferrer"
							>
								Ordenar por WhatsApp
							</a>
						</div>
					{:else}
						<div class="out-of-stock">
							<span>⚠️ Producto temporalmente agotado</span>
						</div>
					{/if}
				</div>
			</div>

			<!-- Related Products -->
			{#if relatedProducts().length > 0}
				<section class="related-section">
					<h2 class="related-title">También te puede interesar</h2>
					<div class="related-grid">
						{#each relatedProducts() as relatedProduct (relatedProduct.id)}
							<ProductCard product={relatedProduct} onAddToCart={handleAddRelated} />
						{/each}
					</div>
				</section>
			{/if}
		</div>
	</div>
{/if}

<style>
	.product-page {
		padding-top: calc(var(--header-height) + var(--space-4));
		min-height: 100vh;
	}

	.container {
		max-width: var(--container-xl);
		margin: 0 auto;
		padding: 0 var(--space-4) var(--space-8);
	}

	/* Breadcrumb */
	.breadcrumb {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		margin-bottom: var(--space-6);
		font-size: var(--text-sm);
		flex-wrap: wrap;
	}

	.breadcrumb a {
		color: var(--color-gray-400);
		text-decoration: none;
		transition: color var(--transition-fast);
	}

	.breadcrumb a:hover {
		color: var(--color-primary);
	}

	.breadcrumb .separator {
		color: var(--color-gray-600);
	}

	.breadcrumb .current {
		color: var(--color-white);
	}

	/* Layout */
	.product-layout {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-6);
	}

	@media (min-width: 1024px) {
		.product-layout {
			grid-template-columns: 1fr 1fr;
			gap: var(--space-8);
		}
	}

	/* Image */
	.product-image {
		position: relative;
	}

	.featured-badge {
		position: absolute;
		top: var(--space-4);
		left: var(--space-4);
		background-color: var(--color-gold);
		color: var(--color-black);
		padding: var(--space-2) var(--space-3);
		border-radius: var(--radius-md);
		font-family: var(--font-display);
		font-size: var(--text-sm);
		font-weight: var(--font-bold);
	}

	/* Details */
	.product-details {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.product-meta {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.category {
		background-color: var(--color-primary);
		color: var(--color-white);
		padding: var(--space-1) var(--space-3);
		border-radius: var(--radius-full);
		font-size: var(--text-xs);
		font-weight: var(--font-semibold);
		text-transform: uppercase;
	}

	.tag {
		background-color: var(--color-gray-800);
		color: var(--color-gray-300);
		padding: var(--space-1) var(--space-3);
		border-radius: var(--radius-full);
		font-size: var(--text-xs);
	}

	.product-name {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0;
	}

	@media (min-width: 768px) {
		.product-name {
			font-size: var(--text-4xl);
		}
	}

	.product-description {
		font-size: var(--text-lg);
		color: var(--color-gray-300);
		line-height: var(--leading-relaxed);
		margin: 0;
	}

	.price-section {
		padding: var(--space-4) 0;
		border-top: 1px solid var(--color-gray-800);
		border-bottom: 1px solid var(--color-gray-800);
	}

	.price {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
	}

	/* Info */
	.product-info {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding: var(--space-4);
		background-color: var(--color-charcoal);
		border-radius: var(--radius-lg);
	}

	.info-item {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
	}

	.info-label {
		font-size: var(--text-sm);
		color: var(--color-gold);
		font-weight: var(--font-medium);
	}

	.info-value {
		font-size: var(--text-base);
		color: var(--color-gray-200);
	}

	/* Quantity */
	.quantity-section {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.quantity-label {
		font-size: var(--text-sm);
		color: var(--color-gray-300);
		font-weight: var(--font-medium);
	}

	.quantity-controls {
		display: flex;
		align-items: center;
		gap: var(--space-3);
	}

	.quantity-btn {
		width: 48px;
		height: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: var(--color-gray-800);
		color: var(--color-white);
		border: 1px solid var(--color-gray-700);
		border-radius: var(--radius-md);
		font-size: var(--text-xl);
		cursor: pointer;
		transition: background-color var(--transition-fast);
	}

	.quantity-btn:hover:not(:disabled) {
		background-color: var(--color-gray-700);
	}

	.quantity-btn:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.quantity-value {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		min-width: 80px;
		text-align: center;
	}

	.quantity-total {
		font-size: var(--text-lg);
		color: var(--color-gold);
		font-weight: var(--font-semibold);
	}

	/* Actions */
	.actions {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding-top: var(--space-4);
	}

	.whatsapp-link {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		padding: var(--space-3);
		color: #25d366;
		font-weight: var(--font-semibold);
		text-decoration: none;
		border: 1px solid #25d366;
		border-radius: var(--radius-md);
		transition: background-color var(--transition-fast);
	}

	.whatsapp-link:hover {
		background-color: rgba(37, 211, 102, 0.1);
	}

	.out-of-stock {
		padding: var(--space-4);
		background-color: var(--color-gray-800);
		border-radius: var(--radius-md);
		text-align: center;
		color: var(--color-gray-300);
	}

	/* Related Products */
	.related-section {
		margin-top: var(--space-9);
		padding-top: var(--space-8);
		border-top: 1px solid var(--color-gray-800);
	}

	.related-title {
		font-family: var(--font-display);
		font-size: var(--text-2xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0 0 var(--space-6);
	}

	.related-grid {
		display: grid;
		grid-template-columns: repeat(1, 1fr);
		gap: var(--space-4);
	}

	@media (min-width: 640px) {
		.related-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.related-grid {
			grid-template-columns: repeat(4, 1fr);
		}
	}
</style>
