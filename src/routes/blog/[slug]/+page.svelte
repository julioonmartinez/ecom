<!--
  Blog Post Detail Page
  Displays a single blog post with full content.
-->
<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { getPostBySlug, getRecentPosts } from '$lib/data/blogPosts';
	import { getCategoryLabel, getCategoryIcon, formatDate } from '$lib/domain/entities/BlogPost';
	import Image from '$lib/presentation/components/common/Image.svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';

	// Get post from slug
	let post = $derived(getPostBySlug($page.params.slug));

	// Get related posts (excluding current)
	let relatedPosts = $derived(() => {
		return getRecentPosts(3)
			.filter((p) => p.slug !== $page.params.slug)
			.slice(0, 2);
	});

	// Redirect if post not found
	$effect(() => {
		if (!post && $page.params.slug) {
			goto('/blog');
		}
	});
</script>

<svelte:head>
	{#if post}
		<title>{post.title} | Blog La Nutria</title>
		<meta name="description" content={post.excerpt} />
	{:else}
		<title>Artículo no encontrado | La Nutria</title>
	{/if}
</svelte:head>

{#if post}
	<article class="blog-post">
		<div class="container">
			<!-- Breadcrumb -->
			<nav class="breadcrumb">
				<a href="/">Inicio</a>
				<span>/</span>
				<a href="/blog">Blog</a>
				<span>/</span>
				<span class="current">{post.title}</span>
			</nav>

			<!-- Header -->
			<header class="post-header">
				<span class="post-category">
					{getCategoryIcon(post.category)}
					{getCategoryLabel(post.category)}
				</span>
				<h1 class="post-title">{post.title}</h1>
				<p class="post-excerpt">{post.excerpt}</p>
				<div class="post-meta">
					<span class="meta-author">Por {post.author}</span>
					<span class="meta-separator">•</span>
					<span class="meta-date">{formatDate(post.publishedAt)}</span>
					<span class="meta-separator">•</span>
					<span class="meta-reading">{post.readingTime} min de lectura</span>
				</div>
			</header>

			<!-- Featured Image -->
			<div class="post-image">
				<Image src={post.image} alt={post.title} aspectRatio="21 / 9" />
			</div>

			<!-- Content -->
			<div class="post-content">
				{@html post.content
					.replace(/^# .+$/gm, (match) => `<h2>${match.slice(2)}</h2>`)
					.replace(/^## (.+)$/gm, '<h3>$1</h3>')
					.replace(/^### (.+)$/gm, '<h4>$1</h4>')
					.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
					.replace(/\n\n/g, '</p><p>')
					.replace(/^- (.+)$/gm, '<li>$1</li>')}
			</div>

			<!-- Tags -->
			<div class="post-tags">
				{#each post.tags as tag}
					<a href="/blog?tag={tag}" class="tag">#{tag}</a>
				{/each}
			</div>

			<!-- Share -->
			<div class="share-section">
				<span class="share-label">Compartir:</span>
				<a
					href="https://wa.me/?text={encodeURIComponent(
						post.title + ' - ' + 'https://lanutria.mx/blog/' + post.slug
					)}"
					class="share-btn whatsapp"
					target="_blank"
					rel="noopener noreferrer"
				>
					WhatsApp
				</a>
			</div>

			<!-- CTA -->
			<div class="cta-section">
				<div class="cta-content">
					<span class="cta-icon">🥩</span>
					<h3 class="cta-title">¿Listo para poner en práctica?</h3>
					<p class="cta-text">Visita nuestro catálogo y ordena los mejores cortes</p>
					<div class="cta-buttons">
						<Button href="/catalogo" variant="primary">Ver Catálogo</Button>
						<Button href="/calculadora" variant="outline">Calcular Parrillada</Button>
					</div>
				</div>
			</div>

			<!-- Related Posts -->
			{#if relatedPosts().length > 0}
				<section class="related-section">
					<h3 class="related-title">También te puede interesar</h3>
					<div class="related-grid">
						{#each relatedPosts() as relatedPost (relatedPost.id)}
							<a href="/blog/{relatedPost.slug}" class="related-card">
								<div class="related-image">
									<Image src={relatedPost.image} alt={relatedPost.title} aspectRatio="16 / 9" />
								</div>
								<div class="related-content">
									<h4 class="related-post-title">{relatedPost.title}</h4>
									<span class="related-date">{formatDate(relatedPost.publishedAt)}</span>
								</div>
							</a>
						{/each}
					</div>
				</section>
			{/if}
		</div>
	</article>
{/if}

<style>
	.blog-post {
		padding-top: calc(var(--header-height) + var(--space-4));
		min-height: 100vh;
	}

	.container {
		max-width: 800px;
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
	}

	.breadcrumb a:hover {
		color: var(--color-primary);
	}

	.breadcrumb span {
		color: var(--color-gray-600);
	}

	.breadcrumb .current {
		color: var(--color-gray-300);
		max-width: 200px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	/* Header */
	.post-header {
		text-align: center;
		margin-bottom: var(--space-6);
	}

	.post-category {
		display: inline-block;
		padding: var(--space-1) var(--space-3);
		background-color: var(--color-primary);
		color: var(--color-white);
		font-size: var(--text-sm);
		font-weight: var(--font-semibold);
		border-radius: var(--radius-full);
		margin-bottom: var(--space-4);
	}

	.post-title {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		line-height: var(--leading-tight);
		margin: 0 0 var(--space-4);
	}

	@media (min-width: 768px) {
		.post-title {
			font-size: var(--text-4xl);
		}
	}

	.post-excerpt {
		font-family: var(--font-accent);
		font-style: italic;
		font-size: var(--text-xl);
		color: var(--color-gold);
		margin: 0 0 var(--space-4);
	}

	.post-meta {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-2);
		font-size: var(--text-sm);
		color: var(--color-gray-400);
	}

	.meta-separator {
		color: var(--color-gray-600);
	}

	/* Image */
	.post-image {
		margin-bottom: var(--space-8);
		border-radius: var(--radius-xl);
		overflow: hidden;
	}

	/* Content */
	.post-content {
		font-size: var(--text-lg);
		line-height: var(--leading-relaxed);
		color: var(--color-gray-200);
	}

	.post-content :global(h2) {
		font-family: var(--font-display);
		font-size: var(--text-2xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: var(--space-8) 0 var(--space-4);
	}

	.post-content :global(h3) {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: var(--font-semibold);
		color: var(--color-white);
		margin: var(--space-6) 0 var(--space-3);
	}

	.post-content :global(h4) {
		font-family: var(--font-display);
		font-size: var(--text-lg);
		font-weight: var(--font-semibold);
		color: var(--color-gold);
		margin: var(--space-4) 0 var(--space-2);
	}

	.post-content :global(p) {
		margin-bottom: var(--space-4);
	}

	.post-content :global(li) {
		margin-left: var(--space-5);
		margin-bottom: var(--space-2);
		list-style: disc;
	}

	.post-content :global(strong) {
		color: var(--color-white);
	}

	/* Tags */
	.post-tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
		margin: var(--space-8) 0;
		padding-top: var(--space-6);
		border-top: 1px solid var(--color-gray-800);
	}

	.tag {
		padding: var(--space-1) var(--space-3);
		background-color: var(--color-gray-800);
		color: var(--color-gray-300);
		font-size: var(--text-sm);
		border-radius: var(--radius-full);
		text-decoration: none;
		transition: background-color var(--transition-fast);
	}

	.tag:hover {
		background-color: var(--color-gray-700);
		color: var(--color-white);
	}

	/* Share */
	.share-section {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		margin-bottom: var(--space-8);
	}

	.share-label {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
	}

	.share-btn {
		padding: var(--space-2) var(--space-4);
		font-size: var(--text-sm);
		font-weight: var(--font-medium);
		border-radius: var(--radius-md);
		text-decoration: none;
		transition: opacity var(--transition-fast);
	}

	.share-btn.whatsapp {
		background-color: #25d366;
		color: var(--color-white);
	}

	.share-btn:hover {
		opacity: 0.8;
	}

	/* CTA */
	.cta-section {
		background: linear-gradient(135deg, var(--color-primary-dark), var(--color-charcoal));
		border-radius: var(--radius-xl);
		padding: var(--space-6);
		margin-bottom: var(--space-8);
	}

	.cta-content {
		text-align: center;
	}

	.cta-icon {
		font-size: 48px;
		display: block;
		margin-bottom: var(--space-3);
	}

	.cta-title {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0 0 var(--space-2);
	}

	.cta-text {
		color: var(--color-gray-300);
		margin: 0 0 var(--space-5);
	}

	.cta-buttons {
		display: flex;
		justify-content: center;
		gap: var(--space-3);
		flex-wrap: wrap;
	}

	/* Related */
	.related-section {
		padding-top: var(--space-6);
		border-top: 1px solid var(--color-gray-800);
	}

	.related-title {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0 0 var(--space-5);
	}

	.related-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-4);
	}

	@media (min-width: 640px) {
		.related-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	.related-card {
		display: block;
		text-decoration: none;
		background-color: var(--color-charcoal);
		border-radius: var(--radius-lg);
		overflow: hidden;
		transition: transform var(--transition-fast);
	}

	.related-card:hover {
		transform: translateY(-2px);
	}

	.related-content {
		padding: var(--space-3);
	}

	.related-post-title {
		font-family: var(--font-display);
		font-size: var(--text-base);
		font-weight: var(--font-semibold);
		color: var(--color-white);
		margin: 0 0 var(--space-1);
	}

	.related-date {
		font-size: var(--text-xs);
		color: var(--color-gray-500);
	}
</style>
