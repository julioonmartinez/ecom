<!--
  Catalog Page
  Product catalog with filters and grid display.
  
  Design System: Dark Mode + Bento Grid Style
  - Canvas background
  - Outfit for headings
-->
<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import ProductGrid from '$lib/presentation/components/product/ProductGrid.svelte';
	import ProductFilters from '$lib/presentation/components/product/ProductFilters.svelte';
	import { products, getProductsByCategory, getProductsByTag } from '$lib/data/products';
	import { cart } from '$lib/presentation/stores/cartStore.svelte';
	import type { Product, CategoryId } from '$lib/domain/entities/Product';

	// Get filter from URL params
	let selectedCategory = $derived<CategoryId | null>(
		($page.url.searchParams.get('categoria') as CategoryId) || null
	);
	let selectedTag = $derived<string | null>($page.url.searchParams.get('tag') || null);

	// Filter products based on selection
	let filteredProducts = $derived.by(() => {
		let result = products;

		if (selectedCategory) {
			result = getProductsByCategory(selectedCategory);
		}

		if (selectedTag) {
			result = result.filter((p) => p.tags.includes(selectedTag!));
		}

		return result;
	});

	function handleCategoryChange(category: CategoryId | null) {
		const url = new URL($page.url);
		if (category) {
			url.searchParams.set('categoria', category);
		} else {
			url.searchParams.delete('categoria');
		}
		goto(url.toString(), { replaceState: true, noScroll: true });
	}

	function handleTagChange(tag: string | null) {
		const url = new URL($page.url);
		if (tag) {
			url.searchParams.set('tag', tag);
		} else {
			url.searchParams.delete('tag');
		}
		goto(url.toString(), { replaceState: true, noScroll: true });
	}

	function handleAddToCart(product: Product) {
		cart.addItem(product, 500); // Add 500g by default
	}
</script>

<svelte:head>
	<title>Catálogo | La Nutria - Cortes Selectos</title>
	<meta
		name="description"
		content="Explora nuestro catálogo de cortes selectos: res, cerdo, aves y más. Calidad premium en Zamora, Michoacán."
	/>
</svelte:head>

<div class="catalog-page">
	<div class="container">
		<!-- Page Header -->
		<header class="page-header">
			<h1 class="page-title">Nuestro Catálogo</h1>
			<p class="page-subtitle">Selecciona entre nuestra variedad de cortes premium</p>
		</header>

		<!-- Filters -->
		<ProductFilters
			{selectedCategory}
			{selectedTag}
			productCount={filteredProducts.length}
			onCategoryChange={handleCategoryChange}
			onTagChange={handleTagChange}
		/>

		<!-- Product Grid -->
		<ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
	</div>
</div>

<style>
	.catalog-page {
		padding-top: calc(var(--header-height) + 1.5rem);
		padding-bottom: 6rem;
		min-height: 100vh;
		background: var(--color-canvas);
	}

	.container {
		max-width: 1280px;
		margin: 0 auto;
		padding: 0 1.5rem;
	}

	.page-header {
		text-align: center;
		margin-bottom: 2rem;
	}

	.page-title {
		font-family: var(--font-heading);
		font-size: clamp(1.75rem, 5vw, 2.5rem);
		font-weight: 700;
		color: var(--color-text-primary);
		margin: 0 0 0.5rem;
		letter-spacing: -0.02em;
	}

	.page-subtitle {
		font-family: var(--font-body);
		font-size: 1rem;
		color: var(--color-text-secondary);
		margin: 0;
	}
</style>
