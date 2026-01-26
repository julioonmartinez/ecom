<!--
  ProductFilters.svelte
  Category and tag filters for the product catalog.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - Surface layer for container
  - Chip-style filters with scale hover
-->
<script lang="ts">
	import type { CategoryId } from '$lib/domain/entities/Product';
	import { categories } from '$lib/data/categories';
	import { Flame, Star, Coins, Beef, Egg, Grid3X3 } from 'lucide-svelte';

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

	// Category icon mapping (from lucide-svelte)
	const categoryIconMap: Record<string, typeof Beef> = {
		Beef,
		Ham: Beef, // Using Beef as fallback
		Bird: Beef, // Using Beef as fallback
		Salad: Beef, // Using Beef as fallback
		Package: Grid3X3
	};

	// Available quick tags with icons
	const quickTags = [
		{ id: 'popular', label: 'Popular', icon: Flame },
		{ id: 'premium', label: 'Premium', icon: Star },
		{ id: 'economico', label: 'Económico', icon: Coins },
		{ id: 'parrilla', label: 'Parrilla', icon: Beef },
		{ id: 'desayuno', label: 'Desayuno', icon: Egg }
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
				<Grid3X3 size={14} strokeWidth={2} />
				<span>Todas</span>
			</button>
			{#each categories as category (category.id)}
				{@const IconComponent = categoryIconMap[category.icon] || Beef}
				<button
					class="filter-chip"
					class:active={selectedCategory === category.id}
					onclick={() => handleCategoryClick(category.id)}
				>
					<IconComponent size={14} strokeWidth={2} />
					<span>{category.name}</span>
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
					<tag.icon size={14} strokeWidth={2} />
					<span>{tag.label}</span>
				</button>
			{/each}
		</div>
	</div>

	<!-- Results count -->
	<div class="results-count">
		<span class="count-number">{productCount}</span>
		<span>producto{productCount !== 1 ? 's' : ''}</span>
	</div>
</div>

<style>
	.filters {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		padding: 1.25rem;
		background: var(--color-surface);
		border-radius: 1.25rem;
		border: 1px solid rgba(255, 255, 255, 0.05);
		margin-bottom: 1.5rem;
	}

	.filter-section {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.filter-title {
		font-family: var(--font-body);
		font-size: 0.6875rem;
		font-weight: 600;
		color: var(--color-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		margin: 0;
	}

	.filter-chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.filter-chip {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		padding: 0.5rem 0.875rem;
		background: var(--color-canvas-elevated);
		color: var(--color-text-secondary);
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 9999px;
		font-family: var(--font-body);
		font-size: 0.8125rem;
		font-weight: 500;
		cursor: pointer;
		transition:
			background-color 0.15s ease,
			color 0.15s ease,
			border-color 0.15s ease,
			transform 0.15s ease;
		white-space: nowrap;
	}

	.filter-chip:hover {
		background: var(--color-surface-hover);
		color: var(--color-text-primary);
		transform: scale(1.02);
	}

	.filter-chip.active {
		background: var(--color-primary);
		color: white;
		border-color: var(--color-primary);
	}

	.filter-chip.tag.active {
		background: var(--color-gold);
		color: var(--color-canvas);
		border-color: var(--color-gold);
	}

	.results-count {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		font-family: var(--font-body);
		font-size: 0.8125rem;
		color: var(--color-text-muted);
		padding-top: 0.75rem;
		border-top: 1px solid rgba(255, 255, 255, 0.05);
	}

	.count-number {
		font-family: var(--font-mono);
		font-weight: 600;
		color: var(--color-text-secondary);
		font-feature-settings: 'tnum';
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.filter-chip {
			transition: none;
		}
	}
</style>
