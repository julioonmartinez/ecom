<!--
  Home Page
  Main landing page with Hero and Featured Products.
-->
<script lang="ts">
	import Hero from '$lib/presentation/components/home/Hero.svelte';
	import ProductCard from '$lib/presentation/components/product/ProductCard.svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';
	import { getFeaturedProducts } from '$lib/data/products';
	import { categories } from '$lib/data/categories';
	import { cart } from '$lib/presentation/stores/cartStore.svelte';
	import type { Product } from '$lib/domain/entities/Product';

	// Get featured products
	const featuredProducts = getFeaturedProducts();

	function handleAddToCart(product: Product) {
		cart.addItem(product, 500); // Add 500g by default
	}
</script>

<svelte:head>
	<title>La Nutria | Cortes Selectos - Zamora, Michoacán</title>
</svelte:head>

<!-- Hero Section -->
<Hero />

<!-- Featured Products Section -->
<section class="section featured-section">
	<div class="container">
		<header class="section-header">
			<h2 class="section-title">Productos Destacados</h2>
			<p class="section-subtitle">
				Los favoritos de nuestros clientes, seleccionados por su calidad excepcional
			</p>
		</header>

		<div class="products-grid">
			{#each featuredProducts as product (product.id)}
				<ProductCard {product} onAddToCart={handleAddToCart} />
			{/each}
		</div>

		<div class="section-cta">
			<Button href="/catalogo" variant="outline" size="lg">Ver Todo el Catálogo</Button>
		</div>
	</div>
</section>

<!-- Categories Section -->
<section class="section categories-section">
	<div class="container">
		<header class="section-header">
			<h2 class="section-title">Explora por Categoría</h2>
			<p class="section-subtitle">Encuentra exactamente lo que buscas para tu próxima comida</p>
		</header>

		<div class="categories-grid">
			{#each categories as category (category.id)}
				<a href="/catalogo?categoria={category.slug}" class="category-card">
					<span class="category-icon">{category.icon}</span>
					<h3 class="category-name">{category.name}</h3>
					<p class="category-description">{category.description}</p>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- Calculator CTA Section -->
<section class="section calculator-cta">
	<div class="container">
		<div class="cta-content">
			<span class="cta-icon">🔥</span>
			<h2 class="cta-title">¿Planeando una Parrillada?</h2>
			<p class="cta-text">
				Usa nuestra calculadora inteligente para saber exactamente cuánta carne necesitas. ¡Sin
				desperdicios, sin quedarte corto!
			</p>
			<Button href="/calculadora" variant="primary" size="lg">Calcular Mi Parrillada</Button>
		</div>
	</div>
</section>

<!-- WhatsApp CTA -->
<section class="section whatsapp-cta">
	<div class="container">
		<div class="whatsapp-content">
			<h2 class="whatsapp-title">¿Listo para Ordenar?</h2>
			<p class="whatsapp-text">Envíanos tu pedido por WhatsApp y te lo preparamos fresco</p>
			<a
				href="https://wa.me/3513472054?text=¡Hola! Me gustaría hacer un pedido."
				class="whatsapp-button"
				target="_blank"
				rel="noopener noreferrer"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="currentColor"
				>
					<path
						d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
					/>
				</svg>
				Ordenar por WhatsApp
			</a>
		</div>
	</div>
</section>

<style>
	/* Sections */
	.section {
		padding: var(--space-9) 0;
	}

	.container {
		max-width: var(--container-xl);
		margin: 0 auto;
		padding: 0 var(--space-4);
	}

	/* Section Headers */
	.section-header {
		text-align: center;
		margin-bottom: var(--space-8);
	}

	.section-title {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin-bottom: var(--space-3);
	}

	@media (min-width: 768px) {
		.section-title {
			font-size: var(--text-4xl);
		}
	}

	.section-subtitle {
		font-size: var(--text-lg);
		color: var(--color-gray-300);
		max-width: 600px;
		margin: 0 auto;
	}

	.section-cta {
		text-align: center;
		margin-top: var(--space-8);
	}

	/* Featured Section */
	.featured-section {
		background-color: var(--color-black);
	}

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

	/* Categories Section */
	.categories-section {
		background-color: var(--color-charcoal);
	}

	.categories-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: var(--space-4);
	}

	@media (min-width: 768px) {
		.categories-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.categories-grid {
			grid-template-columns: repeat(5, 1fr);
		}
	}

	.category-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		padding: var(--space-5);
		background-color: var(--color-gray-900);
		border-radius: var(--radius-xl);
		text-decoration: none;
		transition:
			transform var(--transition-fast),
			background-color var(--transition-fast);
	}

	.category-card:hover {
		transform: translateY(-4px);
		background-color: var(--color-gray-800);
	}

	.category-icon {
		font-size: 48px;
		margin-bottom: var(--space-3);
	}

	.category-name {
		font-family: var(--font-display);
		font-size: var(--text-lg);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0 0 var(--space-2);
	}

	.category-description {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
		margin: 0;
		display: none;
	}

	@media (min-width: 768px) {
		.category-description {
			display: block;
		}
	}

	/* Calculator CTA */
	.calculator-cta {
		background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-black) 100%);
	}

	.cta-content {
		text-align: center;
		max-width: 600px;
		margin: 0 auto;
	}

	.cta-icon {
		font-size: 64px;
		display: block;
		margin-bottom: var(--space-4);
	}

	.cta-title {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0 0 var(--space-4);
	}

	.cta-text {
		font-size: var(--text-lg);
		color: var(--color-gray-200);
		margin: 0 0 var(--space-6);
	}

	/* WhatsApp CTA */
	.whatsapp-cta {
		background-color: var(--color-black);
		padding: var(--space-7) 0;
	}

	.whatsapp-content {
		text-align: center;
	}

	.whatsapp-title {
		font-family: var(--font-display);
		font-size: var(--text-2xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0 0 var(--space-2);
	}

	.whatsapp-text {
		color: var(--color-gray-300);
		margin: 0 0 var(--space-5);
	}

	.whatsapp-button {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-4) var(--space-6);
		background-color: #25d366;
		color: var(--color-white);
		font-family: var(--font-display);
		font-weight: var(--font-bold);
		font-size: var(--text-lg);
		border-radius: var(--radius-lg);
		text-decoration: none;
		transition:
			transform var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.whatsapp-button:hover {
		transform: translateY(-2px);
		box-shadow: 0 0 20px rgba(37, 211, 102, 0.4);
		color: var(--color-white);
	}
</style>
