<!--
  HeroV2.svelte
  Premium hero section with value-proposition carousel.
  Features auto-rotating slides with trust badges.
  
  Design System: Dark Mode + Bento Grid Style
  - 3 slides: Product, Delivery, Calculator
  - Auto-rotation every 5s (pauses on hover)
  - Mobile-first responsive
  - Glassmorphism effects
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import {
		Flame,
		Truck,
		Calculator,
		ShoppingBag,
		ChevronLeft,
		ChevronRight,
		Award,
		Shield,
		Clock
	} from 'lucide-svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';

	// Slide definitions with overlay tints
	const slides = [
		{
			id: 'product',
			headline: 'Cortes Finos con Calidad de Exportación',
			subheadline: 'Carne certificada SAGARPA, directo del rancho a tu parrilla',
			cta: { label: 'Ver Catálogo', href: '/catalogo', icon: ShoppingBag },
			accentColor: 'var(--color-primary)',
			overlayTint: 'rgba(180, 2, 12, 0.15)' // Red tint
		},
		{
			id: 'delivery',
			headline: 'Envío a Domicilio Sin Costo',
			subheadline: 'Martes a Sábado, 8:00 AM - 3:00 PM en Zamora',
			cta: { label: 'Ordenar Ahora', href: '/catalogo', icon: Truck },
			accentColor: 'var(--color-gold)',
			overlayTint: 'rgba(212, 165, 116, 0.12)' // Gold tint
		},
		{
			id: 'calculator',
			headline: 'Calcula Tu Parrillada Perfecta',
			subheadline: 'Dinos cuántos invitados y te decimos qué cortes necesitas',
			cta: { label: 'Usar Calculadora', href: '/calculadora', icon: Flame },
			accentColor: 'var(--color-primary)',
			overlayTint: 'rgba(255, 120, 50, 0.12)' // Fire/orange tint
		}
	];

	// Trust badges
	const trustBadges = [
		{ icon: Award, label: 'Certificado SAGARPA' },
		{ icon: Shield, label: 'Calidad Premium' },
		{ icon: Clock, label: '+15 años de experiencia' }
	];

	let currentSlide = $state(0);
	let isPaused = $state(false);
	let intervalId: ReturnType<typeof setInterval> | null = null;

	const SLIDE_DURATION = 5000;

	function nextSlide() {
		currentSlide = (currentSlide + 1) % slides.length;
	}

	function prevSlide() {
		currentSlide = (currentSlide - 1 + slides.length) % slides.length;
	}

	function goToSlide(index: number) {
		currentSlide = index;
	}

	function startAutoPlay() {
		if (intervalId) clearInterval(intervalId);
		intervalId = setInterval(() => {
			if (!isPaused) nextSlide();
		}, SLIDE_DURATION);
	}

	function handleMouseEnter() {
		isPaused = true;
	}

	function handleMouseLeave() {
		isPaused = false;
	}

	onMount(() => {
		startAutoPlay();
		return () => {
			if (intervalId) clearInterval(intervalId);
		};
	});
</script>

<section
	class="hero-v2"
	style="--overlay-tint: {slides[currentSlide].overlayTint}"
	onmouseenter={handleMouseEnter}
	onmouseleave={handleMouseLeave}
	role="region"
	aria-label="Promociones principales"
>
	<!-- Background -->
	<div class="hero-background">
		<div class="hero-overlay"></div>
		<!-- Animated embers -->
		<div class="ember-particles" aria-hidden="true">
			<span class="ember"></span>
			<span class="ember"></span>
			<span class="ember"></span>
		</div>
	</div>

	<!-- Content -->
	<div class="hero-content">
		<!-- Logo -->
		<div class="hero-brand">
			<div class="brand-logo">
				<img src="/images/logo-icon.png" alt="La Nutria" class="logo-img" />
			</div>
			<span class="brand-name">La Nutria</span>
		</div>

		<!-- Carousel -->
		<div class="carousel" role="tabpanel" aria-live="polite">
			{#each slides as slide, index}
				<div
					class="slide"
					class:active={index === currentSlide}
					style="--accent: {slide.accentColor}"
				>
					<h1 class="slide-headline">{slide.headline}</h1>
					<p class="slide-subheadline">{slide.subheadline}</p>
					<div class="slide-cta">
						<Button href={slide.cta.href} variant="primary" size="lg">
							<slide.cta.icon size={20} strokeWidth={2} />
							<span>{slide.cta.label}</span>
						</Button>
					</div>
				</div>
			{/each}
		</div>

		<!-- Navigation arrows -->
		<div class="nav-arrows">
			<button class="nav-arrow prev" onclick={prevSlide} aria-label="Anterior">
				<ChevronLeft size={24} />
			</button>
			<button class="nav-arrow next" onclick={nextSlide} aria-label="Siguiente">
				<ChevronRight size={24} />
			</button>
		</div>

		<!-- Dots indicator -->
		<div class="dots" role="tablist">
			{#each slides as slide, index}
				<button
					class="dot"
					class:active={index === currentSlide}
					onclick={() => goToSlide(index)}
					role="tab"
					aria-selected={index === currentSlide}
					aria-label={`Ir a slide ${index + 1}`}
				></button>
			{/each}
		</div>

		<!-- Trust badges -->
		<div class="trust-badges">
			{#each trustBadges as badge}
				<div class="trust-badge">
					<badge.icon size={16} strokeWidth={1.5} />
					<span>{badge.label}</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.hero-v2 {
		position: relative;
		min-height: 100vh;
		min-height: 100dvh;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		background: var(--color-canvas, #0f0f0f);
	}

	/* Adjust center point on mobile to account for MobileNav */
	@media (max-width: 1023px) {
		.hero-v2 {
			padding-bottom: calc(var(--mobile-nav-height, 72px) + env(safe-area-inset-bottom) + 2rem);
		}
	}

	/* Background */
	.hero-background {
		position: absolute;
		inset: 0;
		background: url('/images/placeholders/hero-placeholder.webp') center/cover no-repeat;
		background-color: var(--color-canvas, #0f0f0f);
	}

	.hero-overlay {
		position: absolute;
		inset: 0;
		background:
			linear-gradient(180deg, var(--overlay-tint, rgba(180, 2, 12, 0.15)) 0%, transparent 60%),
			linear-gradient(
				180deg,
				rgba(15, 15, 15, 0.5) 0%,
				rgba(15, 15, 15, 0.75) 50%,
				rgba(15, 15, 15, 0.95) 100%
			);
		transition: background 0.8s ease;
	}

	/* Ember particles */
	.ember-particles {
		position: absolute;
		bottom: 25%;
		left: 50%;
		transform: translateX(-50%);
		width: 150px;
		height: 80px;
	}

	.ember {
		position: absolute;
		width: 5px;
		height: 5px;
		background: var(--color-gold, #d4a574);
		border-radius: 50%;
		opacity: 0;
		filter: blur(1px);
		animation: float-ember 3.5s ease-in-out infinite;
	}

	.ember:nth-child(1) {
		left: 20%;
		animation-delay: 0s;
	}
	.ember:nth-child(2) {
		left: 50%;
		animation-delay: 1.2s;
	}
	.ember:nth-child(3) {
		left: 80%;
		animation-delay: 2.4s;
	}

	@keyframes float-ember {
		0% {
			opacity: 0;
			transform: translateY(0) scale(1);
		}
		15% {
			opacity: 0.7;
		}
		100% {
			opacity: 0;
			transform: translateY(-100px) scale(0.3);
		}
	}

	/* Content */
	.hero-content {
		position: relative;
		z-index: 1;
		width: 100%;
		max-width: 900px;
		padding: var(--space-lg, 2rem);
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-md, 1.5rem);
	}

	/* Brand */
	.hero-brand {
		display: flex;
		align-items: center;
		gap: var(--space-sm, 0.75rem);
		animation: fadeInUp 0.6s ease-out;
	}

	.brand-logo {
		width: 72px;
		height: 72px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: transparent;
		border-radius: 0.5rem;
		overflow: hidden;
	}

	.logo-img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.4));
	}

	.brand-name {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 1.5rem;
		font-weight: 700;
		color: var(--color-text-primary, #f5f5f5);
		letter-spacing: -0.02em;
	}

	/* Carousel */
	.carousel {
		position: relative;
		width: 100%;
		min-height: 200px;
	}

	.slide {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--space-md, 1rem);
		opacity: 0;
		transform: translateX(20px);
		pointer-events: none;
		transition:
			opacity 0.5s ease,
			transform 0.5s ease;
	}

	.slide.active {
		position: relative;
		opacity: 1;
		transform: translateX(0);
		pointer-events: auto;
	}

	.slide-headline {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: clamp(1.75rem, 5vw, 3rem);
		font-weight: 800;
		color: var(--color-text-primary, #f5f5f5);
		line-height: 1.15;
		margin: 0;
		letter-spacing: -0.03em;
		max-width: 700px;
	}

	.slide-subheadline {
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: clamp(0.95rem, 2.5vw, 1.125rem);
		font-weight: 400;
		color: var(--color-gold, #d4a574);
		max-width: 500px;
		margin: 0;
		line-height: 1.5;
	}

	.slide-cta {
		margin-top: var(--space-sm, 0.75rem);
	}

	.slide-cta :global(button),
	.slide-cta :global(a) {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	/* Navigation arrows */
	.nav-arrows {
		display: none;
		position: absolute;
		top: 50%;
		left: 0;
		right: 0;
		transform: translateY(-50%);
		justify-content: space-between;
		padding: 0 var(--space-sm, 0.75rem);
		pointer-events: none;
	}

	.nav-arrow {
		width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-surface-glass, rgba(31, 41, 55, 0.6));
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 50%;
		color: var(--color-text-primary, #f5f5f5);
		cursor: pointer;
		pointer-events: auto;
		transition: all 0.2s ease;
	}

	.nav-arrow:hover {
		background: var(--color-primary, #b4020c);
		border-color: var(--color-primary, #b4020c);
		transform: scale(1.05);
	}

	/* Dots */
	.dots {
		display: flex;
		gap: 0.5rem;
	}

	.dot {
		width: 10px;
		height: 10px;
		background: rgba(255, 255, 255, 0.2);
		border: none;
		border-radius: 50%;
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.dot.active {
		background: var(--color-primary, #b4020c);
		transform: scale(1.2);
	}

	.dot:hover:not(.active) {
		background: rgba(255, 255, 255, 0.4);
	}

	/* Trust badges */
	.trust-badges {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-sm, 0.75rem);
		margin-top: var(--space-md, 1rem);
		animation: fadeInUp 0.6s ease-out 0.3s backwards;
	}

	.trust-badge {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		padding: 0.375rem 0.75rem;
		background: var(--color-surface-glass, rgba(31, 41, 55, 0.5));
		backdrop-filter: blur(6px);
		-webkit-backdrop-filter: blur(6px);
		border: 1px solid rgba(255, 255, 255, 0.06);
		border-radius: 2rem;
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-secondary, #a1a1aa);
	}

	.trust-badge :global(svg) {
		color: var(--color-gold, #d4a574);
	}

	/* Animation */
	@keyframes fadeInUp {
		from {
			opacity: 0;
			transform: translateY(20px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	/* Responsive */
	@media (min-width: 768px) {
		.brand-logo {
			width: 96px;
			height: 96px;
		}

		.logo-img {
			width: 100%;
			height: 100%;
		}

		.brand-name {
			font-size: 2rem;
		}

		.nav-arrows {
			display: flex;
		}

		.trust-badge {
			padding: 0.5rem 1rem;
			font-size: 0.8125rem;
		}
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.slide {
			transition: opacity 0.2s ease;
			transform: none;
		}

		.slide.active {
			transform: none;
		}

		.ember {
			animation: none;
		}
	}
</style>
