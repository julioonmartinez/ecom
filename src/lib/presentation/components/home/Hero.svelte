<!--
  Hero.svelte
  Full-screen hero section with background, headline, and CTAs.
  Designed for maximum impact on first visit.
-->
<script lang="ts">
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
		<!-- Animated fire particles -->
		<div class="fire-particles" aria-hidden="true">
			<span class="particle"></span>
			<span class="particle"></span>
			<span class="particle"></span>
		</div>
	</div>

	<!-- Content -->
	<div class="hero-content">
		<!-- Logo/Brand -->
		<div class="hero-brand animate-fadeInUp stagger-1">
			<span class="brand-icon">🦦</span>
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
			<Button href="/calculadora" variant="primary" size="lg">🔥 Calcular Mi Parrillada</Button>
			<Button href="/catalogo" variant="outline" size="lg">Ver Catálogo</Button>
		</div>

		<!-- Scroll indicator -->
		<!-- <div class="scroll-indicator animate-fadeInUp stagger-5">
			<span class="scroll-text">Descubre más</span>
			<div class="scroll-arrow">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M12 5v14M19 12l-7 7-7-7" />
				</svg>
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
	}

	/* Background */
	.hero-background {
		position: absolute;
		inset: 0;
		background:
			linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.7) 100%),
			url('/images/placeholders/hero-placeholder.webp') center/cover no-repeat;
		background-color: var(--color-black);
	}

	.hero-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			135deg,
			rgba(180, 2, 12, 0.2) 0%,
			transparent 50%,
			rgba(212, 168, 83, 0.1) 100%
		);
	}

	/* Fire particles animation */
	.fire-particles {
		position: absolute;
		bottom: 20%;
		left: 50%;
		transform: translateX(-50%);
	}

	.particle {
		position: absolute;
		width: 8px;
		height: 8px;
		background: var(--color-gold);
		border-radius: 50%;
		opacity: 0;
		animation: float-up 3s ease-in-out infinite;
	}

	.particle:nth-child(1) {
		left: -20px;
		animation-delay: 0s;
	}

	.particle:nth-child(2) {
		left: 0;
		animation-delay: 1s;
	}

	.particle:nth-child(3) {
		left: 20px;
		animation-delay: 2s;
	}

	@keyframes float-up {
		0% {
			opacity: 0;
			transform: translateY(0) scale(1);
		}
		20% {
			opacity: 1;
		}
		100% {
			opacity: 0;
			transform: translateY(-100px) scale(0);
		}
	}

	/* Content */
	.hero-content {
		position: relative;
		z-index: 1;
		max-width: var(--container-lg);
		padding: var(--space-4);
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-5);
	}

	/* Brand */
	.hero-brand {
		display: flex;
		align-items: center;
		gap: var(--space-3);
	}

	.brand-icon {
		font-size: var(--text-5xl);
	}

	.brand-name {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		letter-spacing: var(--tracking-tight);
	}

	@media (min-width: 768px) {
		.brand-icon {
			font-size: 80px;
		}
		.brand-name {
			font-size: var(--text-4xl);
		}
	}

	/* Headline */
	.hero-headline {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-extrabold);
		color: var(--color-white);
		line-height: var(--leading-tight);
		max-width: 800px;
		margin: 0;
		text-shadow: 0 2px 20px rgba(0, 0, 0, 0.5);
	}

	@media (min-width: 768px) {
		.hero-headline {
			font-size: var(--text-5xl);
		}
	}

	/* Subheadline */
	.hero-subheadline {
		font-family: var(--font-accent);
		font-style: italic;
		font-size: var(--text-lg);
		color: var(--color-gold);
		max-width: 600px;
		margin: 0;
	}

	@media (min-width: 768px) {
		.hero-subheadline {
			font-size: var(--text-xl);
		}
	}

	/* CTAs */
	.hero-ctas {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		width: 100%;
		max-width: 400px;
	}

	@media (min-width: 640px) {
		.hero-ctas {
			flex-direction: row;
			max-width: none;
			width: auto;
		}
	}

	/* Scroll Indicator */
	.scroll-indicator {
		position: absolute;
		bottom: var(--space-8);
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-2);
		color: var(--color-gray-300);
		opacity: 0.7;
	}

	.scroll-text {
		font-size: var(--text-sm);
		text-transform: uppercase;
		letter-spacing: var(--tracking-wider);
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
			transform: translateY(8px);
		}
	}

	/* Animation states */
	.animate-fadeInUp {
		opacity: 0;
		animation: fadeInUp 0.8s ease-out forwards;
	}

	@keyframes fadeInUp {
		from {
			opacity: 0;
			transform: translateY(30px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.stagger-1 {
		animation-delay: 0.1s;
	}
	.stagger-2 {
		animation-delay: 0.3s;
	}
	.stagger-3 {
		animation-delay: 0.5s;
	}
	.stagger-4 {
		animation-delay: 0.7s;
	}
	.stagger-5 {
		animation-delay: 0.9s;
	}
</style>
