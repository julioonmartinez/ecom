<!--
  Hero.svelte
  Full-screen hero section with background, headline, and CTAs.
  Designed for maximum impact on first visit.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - 60-30-10 color ratio
  - Outfit for headings, JetBrains Mono for accent numbers
  - Glassmorphism effects
-->
<script lang="ts">
	import { Flame, ChevronDown, ShoppingBag } from 'lucide-svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';

	interface Props {
		/** Main headline text */
		headline?: string;
		/** Subheadline text */
		subheadline?: string;
	}

	let {
		headline = 'Cortes Selectos para Paladares Exigentes',
		subheadline = 'La mejor carne de Zamora, directo a tu parrilla'
	}: Props = $props();
</script>

<section class="hero">
	<!-- Background with overlay -->
	<div class="hero-background">
		<div class="hero-overlay"></div>
		<!-- Animated ember particles -->
		<div class="ember-particles" aria-hidden="true">
			<span class="ember"></span>
			<span class="ember"></span>
			<span class="ember"></span>
			<span class="ember"></span>
			<span class="ember"></span>
		</div>
	</div>

	<!-- Content -->
	<div class="hero-content">
		<!-- Logo/Brand -->
		<div class="hero-brand animate-fadeInUp stagger-1">
			<div class="brand-logo">
				<!-- <img src="/images/logo.svg" alt="La Nutria" class="logo-img" /> -->
				<img src="/images/logo.jpeg" alt="La Nutria" class="logo-img" />
			</div>
			<span class="brand-name">La Nutria</span>
		</div>

		<!-- Headline -->
		<h1 class="hero-headline animate-fadeInUp stagger-2">
			{headline}
		</h1>

		<!-- Subheadline -->
		<p class="hero-subheadline animate-fadeInUp stagger-3">
			{subheadline}
		</p>

		<!-- CTAs -->
		<div class="hero-ctas animate-fadeInUp stagger-4">
			<Button href="/calculadora" variant="primary" size="lg">
				<Flame size={20} strokeWidth={2} />
				<span>Calcular Mi Parrillada</span>
			</Button>
			<Button href="/catalogo" variant="outline" size="lg">
				<ShoppingBag size={20} strokeWidth={1.5} />
				<span>Ver Catálogo</span>
			</Button>
		</div>

		<!-- Scroll indicator -->
		<!-- <div class="scroll-indicator animate-fadeInUp stagger-5">
			<span class="scroll-text">Descubre más</span>
			<div class="scroll-arrow">
				<ChevronDown size={24} strokeWidth={1.5} />
			</div>
		</div> -->
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		background: var(--color-canvas, #0f0f0f);
	}

	/* Background - Full bleed with gradient overlay */
	.hero-background {
		position: absolute;
		inset: 0;
		background: url('/images/placeholders/hero-placeholder.webp') center/cover no-repeat;
		background-color: var(--color-canvas, #0f0f0f);
	}

	/* Gradient overlay for text readability */
	.hero-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			180deg,
			rgba(15, 15, 15, 0.4) 0%,
			rgba(15, 15, 15, 0.7) 50%,
			rgba(15, 15, 15, 0.95) 100%
		);
	}

	/* Ember particles animation - subtle premium effect */
	.ember-particles {
		position: absolute;
		bottom: 30%;
		left: 50%;
		transform: translateX(-50%);
		width: 200px;
		height: 100px;
	}

	.ember {
		position: absolute;
		width: 6px;
		height: 6px;
		background: var(--color-gold, #d4a574);
		border-radius: 50%;
		opacity: 0;
		filter: blur(1px);
		animation: float-ember 4s ease-in-out infinite;
	}

	.ember:nth-child(1) {
		left: 20%;
		animation-delay: 0s;
	}
	.ember:nth-child(2) {
		left: 35%;
		animation-delay: 0.8s;
	}
	.ember:nth-child(3) {
		left: 50%;
		animation-delay: 1.6s;
	}
	.ember:nth-child(4) {
		left: 65%;
		animation-delay: 2.4s;
	}
	.ember:nth-child(5) {
		left: 80%;
		animation-delay: 3.2s;
	}

	@keyframes float-ember {
		0% {
			opacity: 0;
			transform: translateY(0) scale(1);
		}
		15% {
			opacity: 0.8;
		}
		100% {
			opacity: 0;
			transform: translateY(-120px) scale(0.3);
		}
	}

	/* Content container with glass effect */
	.hero-content {
		position: relative;
		z-index: 1;
		max-width: 900px;
		padding: var(--space-lg, 2rem);
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-lg, 2rem);
	}

	/* Brand section */
	.hero-brand {
		display: flex;
		align-items: center;
		gap: var(--space-md, 1rem);
	}

	.brand-logo {
		width: 56px;
		height: 56px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-surface-glass, rgba(31, 41, 55, 0.7));
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		border-radius: 1rem;
		border: 1px solid rgba(255, 255, 255, 0.08);
	}

	.logo-img {
		width: 36px;
		height: 36px;
		object-fit: contain;
	}

	.brand-name {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 1.75rem;
		font-weight: 700;
		color: var(--color-text-primary, #f5f5f5);
		letter-spacing: -0.02em;
	}

	@media (min-width: 768px) {
		.brand-logo {
			width: 72px;
			height: 72px;
		}

		.logo-img {
			width: 48px;
			height: 48px;
		}

		.brand-name {
			font-size: 2.25rem;
		}
	}

	/* Headline - Using Outfit, heavy weight */
	.hero-headline {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: clamp(2rem, 5vw, 3.5rem);
		font-weight: 800;
		color: var(--color-text-primary, #f5f5f5);
		line-height: 1.1;
		max-width: 800px;
		margin: 0;
		letter-spacing: -0.03em;
	}

	/* Subheadline */
	.hero-subheadline {
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: clamp(1rem, 2.5vw, 1.25rem);
		font-weight: 400;
		color: var(--color-gold, #d4a574);
		max-width: 600px;
		margin: 0;
		line-height: 1.6;
	}

	/* CTAs - Glass container */
	.hero-ctas {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm, 0.75rem);
		width: 100%;
		max-width: 400px;
		padding: var(--space-md, 1rem);
		background: var(--color-surface-glass, rgba(31, 41, 55, 0.5));
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-radius: 1.5rem;
		border: 1px solid rgba(255, 255, 255, 0.06);
	}

	.hero-ctas :global(button),
	.hero-ctas :global(a) {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
	}

	@media (min-width: 640px) {
		.hero-ctas {
			flex-direction: row;
			max-width: none;
			width: auto;
			padding: var(--space-sm, 0.75rem);
		}
	}

	/* Scroll Indicator */
	.scroll-indicator {
		position: absolute;
		bottom: var(--space-xl, 3rem);
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-xs, 0.5rem);
		color: var(--color-text-muted, #6b7280);
		cursor: pointer;
		transition: color 0.2s ease;
	}

	.scroll-indicator:hover {
		color: var(--color-gold, #d4a574);
	}

	.scroll-text {
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		font-weight: 500;
	}

	.scroll-arrow {
		animation: bounce 2s ease-in-out infinite;
	}

	@keyframes bounce {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(6px);
		}
	}

	/* Animation states */
	.animate-fadeInUp {
		opacity: 0;
		animation: fadeInUp 0.7s ease-out forwards;
	}

	@keyframes fadeInUp {
		from {
			opacity: 0;
			transform: translateY(24px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	/* Staggered delays */
	.stagger-1 {
		animation-delay: 0.1s;
	}
	.stagger-2 {
		animation-delay: 0.25s;
	}
	.stagger-3 {
		animation-delay: 0.4s;
	}
	.stagger-4 {
		animation-delay: 0.55s;
	}
	.stagger-5 {
		animation-delay: 0.7s;
	}

	/* Reduced motion support */
	@media (prefers-reduced-motion: reduce) {
		.animate-fadeInUp {
			animation: none;
			opacity: 1;
		}

		.ember {
			animation: none;
		}

		.scroll-arrow {
			animation: none;
		}
	}
</style>
