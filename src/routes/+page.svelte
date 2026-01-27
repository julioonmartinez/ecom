<!--
  Home Page
  Main landing page with Hero and Featured Products.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - 60-30-10 color ratio
  - Outfit for headings, Inter for body
  - Glassmorphism effects
-->
<script lang="ts">
	// import Hero from '$lib/presentation/components/home/Hero.svelte'; // V1 - Original
	import HeroV2 from '$lib/presentation/components/home/HeroV2.svelte'; // V2 - Carousel
	import ProductCard from '$lib/presentation/components/product/ProductCard.svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';
	import { getFeaturedProducts } from '$lib/data/products';
	import { categories } from '$lib/data/categories';
	import { cart } from '$lib/presentation/stores/cartStore.svelte';
	import type { Product } from '$lib/domain/entities/Product';

	// Import category icons from lucide-svelte
	import { Beef, Ham, Bird, Salad, Package, Flame, ArrowRight, MessageCircle } from 'lucide-svelte';

	// Get featured products
	const featuredProducts = getFeaturedProducts();

	function handleAddToCart(product: Product) {
		cart.addItem(product, 500); // Add 500g by default
	}

	// Map icon names to components
	const iconMap: Record<string, typeof Beef> = {
		Beef,
		Ham,
		Bird,
		Salad,
		Package
	};
</script>

<svelte:head>
	<title>La Nutria | Cortes Selectos - Zamora, Michoacán</title>
	<meta
		name="description"
		content="La mejor carne de Zamora. Cortes selectos de res, cerdo y aves. Calcula tu parrillada perfecta con nuestra calculadora inteligente."
	/>
</svelte:head>

<!-- Hero Section (V2 - Carousel) -->
<HeroV2 />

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
			<Button href="/catalogo" variant="outline" size="lg">
				<span>Ver Todo el Catálogo</span>
				<ArrowRight size={18} strokeWidth={2} />
			</Button>
		</div>
	</div>
</section>

<!-- Categories Section (Bento Grid) -->
<section class="section categories-section">
	<div class="container">
		<header class="section-header">
			<h2 class="section-title">Explora por Categoría</h2>
			<p class="section-subtitle">Encuentra exactamente lo que buscas para tu próxima comida</p>
		</header>

		<div class="bento-grid">
			{#each categories as category (category.id)}
				{@const IconComponent = iconMap[category.icon]}
				<a href="/catalogo?categoria={category.slug}" class="category-card">
					<div class="category-icon-wrapper">
						{#if IconComponent}
							<IconComponent size={32} strokeWidth={1.5} />
						{/if}
					</div>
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
		<div class="cta-card">
			<div class="cta-icon-wrapper">
				<Flame size={48} strokeWidth={1.5} />
			</div>
			<h2 class="cta-title">¿Planeando una Parrillada?</h2>
			<p class="cta-text">
				Usa nuestra calculadora inteligente para saber exactamente cuánta carne necesitas. ¡Sin
				desperdicios, sin quedarte corto!
			</p>
			<Button href="/calculadora" variant="primary" size="lg">
				<Flame size={20} strokeWidth={2} />
				<span>Calcular Mi Parrillada</span>
			</Button>
		</div>
	</div>
</section>

<!-- WhatsApp CTA -->
<section class="section whatsapp-section">
	<div class="container">
		<div class="whatsapp-card">
			<h2 class="whatsapp-title">¿Listo para Ordenar?</h2>
			<p class="whatsapp-text">Envíanos tu pedido por WhatsApp y te lo preparamos fresco</p>
			<a
				href="https://wa.me/3513470978?text=¡Hola! Me gustaría hacer un pedido."
				class="whatsapp-button"
				target="_blank"
				rel="noopener noreferrer"
			>
				<MessageCircle size={22} strokeWidth={2} />
				<span>Ordenar por WhatsApp</span>
			</a>
		</div>
	</div>
</section>

<style>
	/* Base Sections */
	.section {
		padding: 5rem 0;
	}

	.container {
		max-width: 1280px;
		margin: 0 auto;
		padding: 0 1.5rem;
	}

	/* Section Headers */
	.section-header {
		text-align: center;
		margin-bottom: 3rem;
	}

	.section-title {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: clamp(1.75rem, 4vw, 2.5rem);
		font-weight: 700;
		color: var(--color-text-primary, #f5f5f5);
		margin: 0 0 0.75rem;
		letter-spacing: -0.02em;
	}

	.section-subtitle {
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: 1.0625rem;
		color: var(--color-text-secondary, #9ca3af);
		max-width: 550px;
		margin: 0 auto;
		line-height: 1.6;
	}

	.section-cta {
		text-align: center;
		margin-top: 3rem;
	}

	/* Featured Section */
	.featured-section {
		background-color: var(--color-canvas, #0f0f0f);
	}

	.products-grid {
		display: grid;
		grid-template-columns: repeat(1, 1fr);
		gap: 1.5rem;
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

	/* Categories Section - Bento Grid */
	.categories-section {
		background-color: var(--color-canvas-elevated, #141414);
	}

	.bento-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1rem;
	}

	@media (min-width: 768px) {
		.bento-grid {
			grid-template-columns: repeat(3, 1fr);
			gap: 1.25rem;
		}
	}

	@media (min-width: 1024px) {
		.bento-grid {
			grid-template-columns: repeat(5, 1fr);
		}
	}

	.category-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		padding: 2rem 1.5rem;
		background: var(--color-surface, #1f2937);
		border-radius: 1.5rem;
		text-decoration: none;
		border: 1px solid rgba(255, 255, 255, 0.04);
		transition:
			transform 0.2s ease,
			background-color 0.2s ease,
			box-shadow 0.2s ease;
	}

	.category-card:hover {
		transform: translateY(-4px);
		background: var(--color-surface-hover, #374151);
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
	}

	.category-icon-wrapper {
		width: 64px;
		height: 64px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-surface-glass, rgba(255, 255, 255, 0.05));
		border-radius: 1rem;
		margin-bottom: 1rem;
		color: var(--color-gold, #d4a574);
	}

	.category-name {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 1.125rem;
		font-weight: 600;
		color: var(--color-text-primary, #f5f5f5);
		margin: 0 0 0.5rem;
	}

	.category-description {
		font-size: 0.8125rem;
		color: var(--color-text-muted, #6b7280);
		margin: 0;
		line-height: 1.5;
		display: none;
	}

	@media (min-width: 768px) {
		.category-description {
			display: block;
		}
	}

	/* Calculator CTA */
	.calculator-cta {
		background: linear-gradient(
			135deg,
			rgba(196, 30, 58, 0.15) 0%,
			var(--color-canvas, #0f0f0f) 100%
		);
	}

	.cta-card {
		text-align: center;
		max-width: 600px;
		margin: 0 auto;
		padding: 3rem 2rem;
		background: var(--color-surface-glass, rgba(31, 41, 55, 0.5));
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-radius: 2rem;
		border: 1px solid rgba(255, 255, 255, 0.06);
	}

	.cta-icon-wrapper {
		width: 80px;
		height: 80px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 1.5rem;
		background: linear-gradient(135deg, var(--color-primary, #c41e3a) 0%, #991b2e 100%);
		border-radius: 1.5rem;
		color: white;
	}

	.cta-title {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: clamp(1.5rem, 4vw, 2rem);
		font-weight: 700;
		color: var(--color-text-primary, #f5f5f5);
		margin: 0 0 1rem;
		letter-spacing: -0.02em;
	}

	.cta-text {
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: 1.0625rem;
		color: var(--color-text-secondary, #9ca3af);
		margin: 0 0 2rem;
		line-height: 1.6;
	}

	/* WhatsApp CTA */
	.whatsapp-section {
		background-color: var(--color-canvas, #0f0f0f);
		padding: 3.5rem 0;
	}

	.whatsapp-card {
		text-align: center;
	}

	.whatsapp-title {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 1.5rem;
		font-weight: 700;
		color: var(--color-text-primary, #f5f5f5);
		margin: 0 0 0.5rem;
	}

	.whatsapp-text {
		font-family: var(--font-body, 'Inter', sans-serif);
		color: var(--color-text-secondary, #9ca3af);
		margin: 0 0 1.5rem;
	}

	.whatsapp-button {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.875rem 1.75rem;
		background-color: #25d366;
		color: white;
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-weight: 600;
		font-size: 1rem;
		border-radius: 0.75rem;
		text-decoration: none;
		transition:
			transform 0.15s ease,
			box-shadow 0.2s ease;
	}

	.whatsapp-button:hover {
		transform: scale(1.05);
		box-shadow: 0 10px 30px rgba(37, 211, 102, 0.3);
	}

	.whatsapp-button:active {
		transform: scale(0.98);
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.category-card,
		.whatsapp-button {
			transition: none;
		}
	}
</style>
