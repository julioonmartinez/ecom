<!--
  HeroV2.svelte
  Premium hero section with value-proposition carousel.
  
  Design System: Dark Mode + Premium Polish
  - 3 slides: Product, Delivery, Calculator
  - Progress bar indicators with auto-rotation (5s)
  - Pause on hover
  - Staggered entrance animations
  - Premium overlays (grain, vignette)
  - Enhanced ember particles
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import {
		Flame,
		Truck,
		ShoppingBag,
		ChevronLeft,
		ChevronRight,
		Award,
		Shield,
		Clock,
		Sparkles
	} from 'lucide-svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';

	// Slide definitions with overlay tints and badges
	const slides = [
		{
			id: 'product',
			headline: 'Cortes Finos con Calidad de Exportación',
			subheadline: 'Carne certificada SAGARPA, directo del rancho a tu parrilla',
			cta: { label: 'Ver Catálogo', href: '/catalogo', icon: ShoppingBag },
			badge: { text: 'Envío Gratis', icon: Truck },
			accentColor: 'var(--color-primary)',
			overlayTint: 'rgba(180, 2, 12, 0.15)'
		},
		{
			id: 'delivery',
			headline: 'Envío a Domicilio Sin Costo',
			subheadline: 'Martes a Sábado, 8:00 AM - 3:00 PM en Zamora',
			cta: { label: 'Ordenar Ahora', href: '/catalogo', icon: Truck },
			badge: null,
			accentColor: 'var(--color-gold)',
			overlayTint: 'rgba(212, 165, 116, 0.12)'
		},
		{
			id: 'calculator',
			headline: 'Calcula Tu Parrillada Perfecta',
			subheadline: 'Dinos cuántos invitados y te decimos qué cortes necesitas',
			// CTA Copy Options:
			// - 'Armar Mi Parrilla': Creates ownership ("mi") + action verb, more engaging
			// - 'Empezar': Shorter, reduces cognitive friction, works if headline provides context
			cta: { label: 'Armar Mi Parrilla', href: '/calculadora', icon: Flame },
			badge: { text: 'Nuevo', icon: Sparkles },
			accentColor: 'var(--color-primary)',
			overlayTint: 'rgba(255, 120, 50, 0.12)'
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
	let progress = $state(0);
	let animationKey = $state(0); // For re-triggering stagger animations
	let intervalId: ReturnType<typeof setInterval> | null = null;
	let progressIntervalId: ReturnType<typeof setInterval> | null = null;

	const SLIDE_DURATION = 5000;
	const PROGRESS_UPDATE_INTERVAL = 50;

	function nextSlide() {
		currentSlide = (currentSlide + 1) % slides.length;
		resetProgress();
		animationKey++; // Trigger stagger re-animation
	}

	function prevSlide() {
		currentSlide = (currentSlide - 1 + slides.length) % slides.length;
		resetProgress();
		animationKey++;
	}

	function goToSlide(index: number) {
		if (index !== currentSlide) {
			currentSlide = index;
			resetProgress();
			animationKey++;
		}
	}

	function resetProgress() {
		progress = 0;
	}

	function startAutoPlay() {
		if (intervalId) clearInterval(intervalId);
		if (progressIntervalId) clearInterval(progressIntervalId);

		// Progress bar update
		progressIntervalId = setInterval(() => {
			if (!isPaused) {
				progress += (PROGRESS_UPDATE_INTERVAL / SLIDE_DURATION) * 100;
				if (progress >= 100) {
					nextSlide();
				}
			}
		}, PROGRESS_UPDATE_INTERVAL);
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
			if (progressIntervalId) clearInterval(progressIntervalId);
		};
	});
</script>

<section
	class="hero-v2"
	style="--overlay-tint: {slides[currentSlide].overlayTint}"
	onmouseenter={handleMouseEnter}
	onmouseleave={handleMouseLeave}
	aria-label="Promociones principales"
>
	<!-- Background -->
	<div class="hero-background">
		<div class="hero-overlay"></div>
		<!-- Premium grain texture overlay -->
		<div class="grain-overlay" aria-hidden="true"></div>
		<!-- Vignette effect -->
		<div class="vignette" aria-hidden="true"></div>
		<!-- Enhanced ember particles -->
		<div class="ember-particles" aria-hidden="true">
			<span class="ember"></span>
			<span class="ember"></span>
			<span class="ember"></span>
			<span class="ember"></span>
			<span class="ember"></span>
			<span class="ember"></span>
		</div>
	</div>

	<!-- Content -->
	<div class="hero-content">
		<!-- Carousel -->
		<div class="carousel" role="tabpanel" aria-live="polite">
			{#each slides as slide, index}
				<div
					class="slide"
					class:active={index === currentSlide}
					style="--accent: {slide.accentColor}"
				>
					{#key animationKey}
						<h1 class="slide-headline">{slide.headline}</h1>
						<p class="slide-subheadline">{slide.subheadline}</p>
						<div class="slide-cta-wrapper">
							{#if slide.badge}
								<span class="cta-badge">
									<slide.badge.icon size={14} strokeWidth={2} />
									{slide.badge.text}
								</span>
							{/if}
							<Button href={slide.cta.href} variant="primary" size="lg">
								<slide.cta.icon size={20} strokeWidth={2} />
								<span>{slide.cta.label}</span>
							</Button>
						</div>
					{/key}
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

		<!-- Trust badges - Now above progress for better CTA proximity -->
		<div class="trust-badges-wrapper">
			<div class="trust-badges">
				{#each trustBadges as badge}
					<div class="trust-badge">
						<span class="trust-badge-icon">
							<badge.icon size={18} strokeWidth={1.5} />
						</span>
						<span>{badge.label}</span>
					</div>
				{/each}
			</div>
		</div>

		<!-- Progress bar indicators -->
		<div class="progress-indicators" role="tablist">
			{#each slides as slide, index}
				<button
					class="progress-indicator"
					class:active={index === currentSlide}
					class:completed={index < currentSlide}
					onclick={() => goToSlide(index)}
					role="tab"
					aria-selected={index === currentSlide}
					aria-label={`Ir a slide ${index + 1}`}
				>
					<span
						class="progress-bar"
						style="--progress: {index === currentSlide
							? progress
							: index < currentSlide
								? 100
								: 0}%"
					></span>
				</button>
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

	/* Adjust center point on mobile to account for MobileNav and Header */
	@media (max-width: 1023px) {
		.hero-v2 {
			padding-top: var(--header-height, 72px);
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
				rgba(15, 15, 15, 0.4) 0%,
				rgba(15, 15, 15, 0.65) 50%,
				rgba(15, 15, 15, 0.9) 100%
			);
		transition: background 0.8s ease;
	}

	/* Premium grain texture */
	.grain-overlay {
		position: absolute;
		inset: 0;
		background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
		opacity: 0.03;
		pointer-events: none;
		mix-blend-mode: overlay;
	}

	/* Vignette effect */
	.vignette {
		position: absolute;
		inset: 0;
		background: radial-gradient(
			ellipse at center,
			transparent 0%,
			transparent 50%,
			rgba(0, 0, 0, 0.4) 100%
		);
		pointer-events: none;
	}

	/* Enhanced ember particles */
	.ember-particles {
		position: absolute;
		bottom: 20%;
		left: 50%;
		transform: translateX(-50%);
		width: 300px;
		height: 150px;
	}

	.ember {
		position: absolute;
		width: 6px;
		height: 6px;
		background: var(--color-gold, #d4a574);
		border-radius: 50%;
		opacity: 0;
		filter: blur(1px);
		box-shadow: 0 0 8px 2px var(--color-gold, #d4a574);
		animation: float-ember 4s ease-in-out infinite;
	}

	.ember:nth-child(1) {
		left: 10%;
		animation-delay: 0s;
	}
	.ember:nth-child(2) {
		left: 25%;
		animation-delay: 0.8s;
	}
	.ember:nth-child(3) {
		left: 45%;
		animation-delay: 1.5s;
	}
	.ember:nth-child(4) {
		left: 60%;
		animation-delay: 2s;
	}
	.ember:nth-child(5) {
		left: 75%;
		animation-delay: 2.8s;
	}
	.ember:nth-child(6) {
		left: 90%;
		animation-delay: 3.2s;
	}

	@keyframes float-ember {
		0% {
			opacity: 0;
			transform: translateY(0) scale(1);
		}
		10% {
			opacity: 0.8;
		}
		100% {
			opacity: 0;
			transform: translateY(-120px) translateX(20px) scale(0.2);
		}
	}

	/* Content */
	.hero-content {
		position: relative;
		z-index: 1;
		width: 100%;
		max-width: 1000px;
		padding: var(--space-lg, 2rem);
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-lg, 2rem);
	}

	/* Carousel - Fixed height to prevent layout shift */
	.carousel {
		position: relative;
		width: 100%;
		height: 260px; /* Fixed height for mobile */
	}

	@media (min-width: 768px) {
		.carousel {
			height: 280px;
		}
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
		transform: translateY(20px);
		pointer-events: none;
		transition:
			opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1),
			transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
	}

	/* Active slide - stays absolute, only changes opacity/transform */
	.slide.active {
		opacity: 1;
		transform: translateY(0);
		pointer-events: auto;
	}

	/* Staggered animations for slide content */
	.slide.active .slide-headline {
		animation: staggerFadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0s backwards;
	}

	.slide.active .slide-subheadline {
		animation: staggerFadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.1s backwards;
	}

	.slide.active .slide-cta-wrapper {
		animation: staggerFadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.2s backwards;
	}

	@keyframes staggerFadeIn {
		from {
			opacity: 0;
			transform: translateY(15px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	/* DRAMATIC Typography */
	.slide-headline {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: clamp(2rem, 7vw, 3.75rem);
		font-weight: 800;
		color: var(--color-text-primary, #f5f5f5);
		line-height: 1.1;
		margin: 0;
		letter-spacing: -0.04em;
		max-width: 800px;
		text-shadow:
			0 2px 4px rgba(0, 0, 0, 0.3),
			0 4px 20px rgba(0, 0, 0, 0.2);
	}

	.slide-subheadline {
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: clamp(1rem, 2.8vw, 1.25rem);
		font-weight: 400;
		color: var(--color-gold, #d4a574);
		max-width: 550px;
		margin: 0;
		line-height: 1.6;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
	}

	/* CTA wrapper with badge */
	.slide-cta-wrapper {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
		margin-top: var(--space-sm, 0.75rem);
	}

	.cta-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		padding: 0.375rem 0.875rem;
		background: linear-gradient(135deg, var(--color-gold, #d4a574) 0%, #c49660 100%);
		border-radius: 2rem;
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--color-canvas, #0f0f0f);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		box-shadow: 0 2px 8px rgba(212, 165, 116, 0.4);
	}

	.slide-cta-wrapper :global(button),
	.slide-cta-wrapper :global(a) {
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
		padding: 0 var(--space-md, 1rem);
		pointer-events: none;
	}

	.nav-arrow {
		width: 48px;
		height: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-surface-glass, rgba(31, 41, 55, 0.6));
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 50%;
		color: var(--color-text-primary, #f5f5f5);
		cursor: pointer;
		pointer-events: auto;
		transition: all 0.25s ease;
	}

	.nav-arrow:hover {
		background: var(--color-primary, #b4020c);
		border-color: var(--color-primary, #b4020c);
		transform: scale(1.08);
		box-shadow: 0 4px 20px rgba(180, 2, 12, 0.4);
	}

	/* Progress bar indicators */
	.progress-indicators {
		display: flex;
		gap: 0.75rem;
	}

	.progress-indicator {
		width: 48px;
		height: 4px;
		background: rgba(255, 255, 255, 0.15);
		border: none;
		border-radius: 2px;
		cursor: pointer;
		overflow: hidden;
		transition: all 0.3s ease;
		padding: 0;
	}

	.progress-indicator:hover {
		background: rgba(255, 255, 255, 0.25);
	}

	.progress-bar {
		display: block;
		width: var(--progress, 0%);
		height: 100%;
		background: var(--color-primary, #b4020c);
		border-radius: 2px;
		transition: width 0.05s linear;
	}

	.progress-indicator.active .progress-bar {
		background: linear-gradient(90deg, var(--color-primary, #b4020c), var(--color-gold, #d4a574));
	}

	.progress-indicator.completed .progress-bar {
		width: 100%;
		background: var(--color-primary, #b4020c);
	}

	/* Trust badges - Horizontal scroll on mobile, never wrap */
	.trust-badges-wrapper {
		width: 100%;
		position: relative;
		animation: fadeInUp 0.6s ease-out 0.3s backwards;
	}

	.trust-badges {
		display: flex;
		flex-wrap: nowrap;
		justify-content: center;
		gap: 0.625rem;
		padding: 0.25rem 0;
		overflow-x: auto;
		-webkit-overflow-scrolling: touch;
		scrollbar-width: none;
		-ms-overflow-style: none;
	}

	.trust-badges::-webkit-scrollbar {
		display: none;
	}

	/* On very small screens, allow scroll with padding */
	@media (max-width: 480px) {
		.trust-badges {
			justify-content: flex-start;
			padding: 0.25rem 1.5rem;
			/* Mask effect using gradient on the container */
			mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
			-webkit-mask-image: linear-gradient(
				to right,
				transparent 0%,
				black 8%,
				black 92%,
				transparent 100%
			);
		}
	}

	.trust-badge {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 1rem;
		background: var(--color-surface-glass, rgba(31, 41, 55, 0.5));
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 2rem;
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: 0.8125rem;
		font-weight: 500;
		color: var(--color-text-secondary, #a1a1aa);
		transition: all 0.25s ease;
		white-space: nowrap;
		flex-shrink: 0;
	}

	.trust-badge:hover {
		background: rgba(31, 41, 55, 0.7);
		border-color: rgba(255, 255, 255, 0.15);
		transform: translateY(-2px);
	}

	.trust-badge-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--color-gold, #d4a574);
		filter: drop-shadow(0 0 4px rgba(212, 165, 116, 0.5));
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
		.nav-arrows {
			display: flex;
		}

		.progress-indicator {
			width: 64px;
		}

		.trust-badge {
			padding: 0.625rem 1.25rem;
			font-size: 0.875rem;
		}

		.trust-badge-icon {
			filter: drop-shadow(0 0 6px rgba(212, 165, 116, 0.6));
		}
	}

	@media (min-width: 1024px) {
		.slide-headline {
			font-size: clamp(2.5rem, 5vw, 4rem);
		}

		.progress-indicator {
			width: 80px;
			height: 5px;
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

		.slide.active .slide-headline,
		.slide.active .slide-subheadline,
		.slide.active .slide-cta-wrapper {
			animation: none;
		}

		.ember {
			animation: none;
		}

		.progress-bar {
			transition: none;
		}
	}
</style>
