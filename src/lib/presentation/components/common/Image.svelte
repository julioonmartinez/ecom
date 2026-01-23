<!--
  Image.svelte
  Smart image component with placeholder fallback and blur-up loading effect.
  Easy to update: just change the image paths in the data files.
-->
<script lang="ts">
	/**
	 * Default placeholder image.
	 */
	const DEFAULT_PLACEHOLDER = '/images/placeholders/product-placeholder.webp';

	interface Props {
		/** Image source URL */
		src: string;
		/** Alt text for accessibility */
		alt: string;
		/** Placeholder image URL */
		placeholder?: string;
		/** Aspect ratio (CSS aspect-ratio property) */
		aspectRatio?: string;
		/** Object fit behavior */
		objectFit?: 'cover' | 'contain' | 'fill';
		/** Border radius */
		rounded?: boolean;
		/** Additional CSS class */
		class?: string;
	}

	let {
		src,
		alt,
		placeholder = DEFAULT_PLACEHOLDER,
		aspectRatio = '4 / 3',
		objectFit = 'cover',
		rounded = true,
		class: className = ''
	}: Props = $props();

	let loaded = $state(false);
	let error = $state(false);

	function handleLoad() {
		loaded = true;
	}

	function handleError() {
		error = true;
		loaded = true; // Still mark as loaded to hide placeholder
	}
</script>

<div class="image-container {className}" style="aspect-ratio: {aspectRatio};" class:rounded>
	<!-- Placeholder (shown until image loads) -->
	<img
		src={placeholder}
		alt=""
		class="placeholder-image"
		class:hidden={loaded}
		style="object-fit: {objectFit};"
		aria-hidden="true"
	/>

	<!-- Main image -->
	<img
		src={error ? placeholder : src}
		{alt}
		class="main-image"
		class:loaded
		style="object-fit: {objectFit};"
		onload={handleLoad}
		onerror={handleError}
	/>
</div>

<style>
	.image-container {
		position: relative;
		overflow: hidden;
		background-color: var(--color-charcoal);
		width: 100%;
	}

	.rounded {
		border-radius: var(--radius-lg);
	}

	.placeholder-image {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		filter: blur(10px);
		transform: scale(1.1);
		transition: opacity 0.3s ease;
	}

	.placeholder-image.hidden {
		opacity: 0;
		pointer-events: none;
	}

	.main-image {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		opacity: 0;
		transition: opacity 0.5s ease;
	}

	.main-image.loaded {
		opacity: 1;
	}
</style>
