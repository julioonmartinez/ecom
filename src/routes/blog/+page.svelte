<!--
  Blog Listing Page
  Displays all blog posts with filtering by category.
-->
<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { blogPosts, getPostsByCategory } from '$lib/data/blogPosts';
	import {
		getCategoryLabel,
		getCategoryIcon,
		formatDate,
		type BlogCategory
	} from '$lib/domain/entities/BlogPost';
	import Image from '$lib/presentation/components/common/Image.svelte';

	// Get filter from URL
	let selectedCategory = $derived<BlogCategory | null>(
		($page.url.searchParams.get('categoria') as BlogCategory) || null
	);

	// Filter posts
	let filteredPosts = $derived(() => {
		if (selectedCategory) {
			return getPostsByCategory(selectedCategory);
		}
		return blogPosts;
	});

	const categories: BlogCategory[] = ['recipe', 'tip', 'guide'];

	function handleCategoryChange(category: BlogCategory | null) {
		const url = new URL($page.url);
		if (category) {
			url.searchParams.set('categoria', category);
		} else {
			url.searchParams.delete('categoria');
		}
		goto(url.toString(), { replaceState: true, noScroll: true });
	}
</script>

<svelte:head>
	<title>Blog - Recetas y Consejos | La Nutria</title>
	<meta
		name="description"
		content="Aprende tips de cocina, recetas de parrilla y guías para sacar el máximo provecho a tus cortes. Blog de La Nutria."
	/>
</svelte:head>

<div class="blog-page">
	<div class="container">
		<!-- Header -->
		<header class="page-header">
			<h1 class="page-title">Blog</h1>
			<p class="page-subtitle">Recetas, consejos y guías para amantes de la buena carne</p>
		</header>

		<!-- Category Filters -->
		<div class="filters">
			<button
				class="filter-chip"
				class:active={selectedCategory === null}
				onclick={() => handleCategoryChange(null)}
			>
				Todos
			</button>
			{#each categories as category}
				<button
					class="filter-chip"
					class:active={selectedCategory === category}
					onclick={() => handleCategoryChange(category)}
				>
					{getCategoryIcon(category)}
					{getCategoryLabel(category)}s
				</button>
			{/each}
		</div>

		<!-- Posts Grid -->
		<div class="posts-grid">
			{#each filteredPosts() as post (post.id)}
				<article class="post-card">
					<a href="/blog/{post.slug}" class="post-link">
						<div class="post-image">
							<Image src={post.image} alt={post.title} aspectRatio="16 / 9" />
							<span class="post-category">
								{getCategoryIcon(post.category)}
								{getCategoryLabel(post.category)}
							</span>
						</div>
						<div class="post-content">
							<h2 class="post-title">{post.title}</h2>
							<p class="post-excerpt">{post.excerpt}</p>
							<div class="post-meta">
								<span class="post-date">{formatDate(post.publishedAt)}</span>
								<span class="post-reading">{post.readingTime} min de lectura</span>
							</div>
						</div>
					</a>
				</article>
			{/each}
		</div>

		{#if filteredPosts().length === 0}
			<div class="empty-state">
				<span class="empty-icon">📝</span>
				<p>No hay artículos en esta categoría</p>
			</div>
		{/if}
	</div>
</div>

<style>
	.blog-page {
		padding-top: calc(var(--header-height) + var(--space-6));
		min-height: 100vh;
	}

	.container {
		max-width: var(--container-xl);
		margin: 0 auto;
		padding: 0 var(--space-4) var(--space-8);
	}

	/* Header */
	.page-header {
		text-align: center;
		margin-bottom: var(--space-8);
	}

	.page-title {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0 0 var(--space-3);
	}

	@media (min-width: 768px) {
		.page-title {
			font-size: var(--text-4xl);
		}
	}

	.page-subtitle {
		font-size: var(--text-lg);
		color: var(--color-gray-300);
		margin: 0;
	}

	/* Filters */
	.filters {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-2);
		margin-bottom: var(--space-8);
	}

	.filter-chip {
		padding: var(--space-2) var(--space-4);
		background-color: var(--color-charcoal);
		color: var(--color-gray-300);
		border: 1px solid var(--color-gray-700);
		border-radius: var(--radius-full);
		font-size: var(--text-sm);
		font-weight: var(--font-medium);
		cursor: pointer;
		transition: all var(--transition-fast);
	}

	.filter-chip:hover {
		background-color: var(--color-gray-800);
		color: var(--color-white);
	}

	.filter-chip.active {
		background-color: var(--color-primary);
		color: var(--color-white);
		border-color: var(--color-primary);
	}

	/* Posts Grid */
	.posts-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-6);
	}

	@media (min-width: 768px) {
		.posts-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.posts-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	/* Post Card */
	.post-card {
		background-color: var(--color-charcoal);
		border-radius: var(--radius-xl);
		overflow: hidden;
		transition:
			transform var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.post-card:hover {
		transform: translateY(-4px);
		box-shadow: var(--shadow-xl);
	}

	.post-link {
		display: block;
		text-decoration: none;
		color: inherit;
	}

	.post-image {
		position: relative;
	}

	.post-category {
		position: absolute;
		top: var(--space-3);
		left: var(--space-3);
		padding: var(--space-1) var(--space-3);
		background-color: var(--color-black);
		color: var(--color-white);
		font-size: var(--text-xs);
		font-weight: var(--font-semibold);
		border-radius: var(--radius-full);
	}

	.post-content {
		padding: var(--space-4);
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.post-title {
		font-family: var(--font-display);
		font-size: var(--text-lg);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0;
		line-height: var(--leading-snug);
	}

	.post-excerpt {
		font-size: var(--text-sm);
		color: var(--color-gray-300);
		line-height: var(--leading-relaxed);
		margin: 0;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.post-meta {
		display: flex;
		justify-content: space-between;
		font-size: var(--text-xs);
		color: var(--color-gray-500);
		padding-top: var(--space-3);
		border-top: 1px solid var(--color-gray-800);
		margin-top: var(--space-2);
	}

	/* Empty State */
	.empty-state {
		text-align: center;
		padding: var(--space-9);
		color: var(--color-gray-400);
	}

	.empty-icon {
		font-size: 48px;
		display: block;
		margin-bottom: var(--space-4);
	}
</style>
