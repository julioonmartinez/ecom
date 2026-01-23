<!--
  ProductFilters.svelte
  Category and tag filters for the product catalog.
-->
<script lang="ts">
	import type { CategoryId } from '$lib/domain/entities/Product';
	import { categories } from '$lib/data/categories';

	interface Props {
		/** Currently selected category */
		selectedCategory?: CategoryId | null;
		/** Currently selected tag */
		selectedTag?: string | null;
		/** Total product count */
		productCount?: number;
		/** Callback when category changes */
		onCategoryChange?: (category: CategoryId | null) => void;
		/** Callback when tag changes */
		onTagChange?: (tag: string | null) => void;
	}

	let {
		selectedCategory = null,
		selectedTag = null,
		productCount = 0,
		onCategoryChange,
		onTagChange
	}: Props = $props();

	// Available quick tags
	const quickTags = [
		{ id: 'popular', label: '🔥 Popular' },
		{ id: 'premium', label: '⭐ Premium' },
		{ id: 'economico', label: '💰 Económico' },
		{ id: 'parrilla', label: '🍖 Parrilla' },
		{ id: 'desayuno', label: '🍳 Desayuno' }
	];

	function handleCategoryClick(categoryId: CategoryId | null) {
		onCategoryChange?.(categoryId);
	}

	function handleTagClick(tagId: string | null) {
		onTagChange?.(tagId);
	}
</script>

<div class="filters">
	<!-- Category Filters -->
	<div class="filter-section">
		<h3 class="filter-title">Categorías</h3>
		<div class="filter-chips">
			<button
				class="filter-chip"
				class:active={selectedCategory === null}
				onclick={() => handleCategoryClick(null)}
			>
				Todas
			</button>
			{#each categories as category (category.id)}
				<button
					class="filter-chip"
					class:active={selectedCategory === category.id}
					onclick={() => handleCategoryClick(category.id)}
				>
					{category.icon}
					{category.name}
				</button>
			{/each}
		</div>
	</div>

	<!-- Quick Tags -->
	<div class="filter-section">
		<h3 class="filter-title">Filtros rápidos</h3>
		<div class="filter-chips">
			{#each quickTags as tag (tag.id)}
				<button
					class="filter-chip tag"
					class:active={selectedTag === tag.id}
					onclick={() => handleTagClick(selectedTag === tag.id ? null : tag.id)}
				>
					{tag.label}
				</button>
			{/each}
		</div>
	</div>

	<!-- Results count -->
	<div class="results-count">
		<span>{productCount} producto{productCount !== 1 ? 's' : ''}</span>
	</div>
</div>

<style>
	.filters {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		padding: var(--space-4);
		background-color: var(--color-charcoal);
		border-radius: var(--radius-xl);
		margin-bottom: var(--space-6);
	}

	.filter-section {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.filter-title {
		font-family: var(--font-display);
		font-size: var(--text-sm);
		font-weight: var(--font-semibold);
		color: var(--color-gray-300);
		text-transform: uppercase;
		letter-spacing: var(--tracking-wider);
		margin: 0;
	}

	.filter-chips {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.filter-chip {
		padding: var(--space-2) var(--space-3);
		background-color: var(--color-gray-800);
		color: var(--color-gray-200);
		border: 1px solid var(--color-gray-700);
		border-radius: var(--radius-full);
		font-family: var(--font-body);
		font-size: var(--text-sm);
		font-weight: var(--font-medium);
		cursor: pointer;
		transition:
			background-color var(--transition-fast),
			color var(--transition-fast),
			border-color var(--transition-fast);
		white-space: nowrap;
	}

	.filter-chip:hover {
		background-color: var(--color-gray-700);
		color: var(--color-white);
	}

	.filter-chip.active {
		background-color: var(--color-primary);
		color: var(--color-white);
		border-color: var(--color-primary);
	}

	.filter-chip.tag.active {
		background-color: var(--color-gold);
		color: var(--color-black);
		border-color: var(--color-gold);
	}

	.results-count {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
		padding-top: var(--space-3);
		border-top: 1px solid var(--color-gray-800);
	}
</style>
