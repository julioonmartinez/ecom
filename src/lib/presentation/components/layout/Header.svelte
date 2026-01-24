<!--
  Header.svelte
  Main navigation header with logo, nav links, and cart/menu buttons.
  Sticky on scroll with glassmorphism effect.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - Subtle navigation, accent only on active state
  - Glassmorphism on scroll
  - Outfit typography for brand
-->
<script lang="ts">
	import { ShoppingCart, Menu, Flame } from 'lucide-svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';

	interface Props {
		/** Number of items in cart */
		cartCount?: number;
		/** Callback when mobile menu is toggled */
		onMenuToggle?: () => void;
	}

	let { cartCount = 0, onMenuToggle }: Props = $props();

	let scrolled = $state(false);

	// Track scroll position for header styling
	$effect(() => {
		function handleScroll() {
			scrolled = window.scrollY > 50;
		}

		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	});
</script>

<header class="header" class:scrolled>
	<div class="header-container">
		<!-- Logo -->
		<a href="/" class="logo">
			<div class="logo-icon">
				<img src="/images/logo.svg" alt="" class="logo-img" />
			</div>
			<span class="logo-text">La Nutria</span>
		</a>

		<!-- Desktop Navigation -->
		<nav class="nav-desktop" aria-label="Navegación principal">
			<a href="/" class="nav-link">Inicio</a>
			<a href="/catalogo" class="nav-link">Catálogo</a>
			<a href="/calculadora" class="nav-link">Calculadora</a>
			<a href="/contacto" class="nav-link">Contacto</a>
		</nav>

		<!-- Actions -->
		<div class="header-actions">
			<!-- Cart Button -->
			<a href="/carrito" class="action-btn" aria-label="Ver carrito">
				<ShoppingCart size={22} strokeWidth={1.5} />
				{#if cartCount > 0}
					<span class="cart-badge">{cartCount}</span>
				{/if}
			</a>

			<!-- Mobile Menu Toggle -->
			<button
				class="action-btn menu-toggle"
				aria-label="Abrir menú"
				onclick={() => onMenuToggle?.()}
			>
				<Menu size={22} strokeWidth={1.5} />
			</button>

			<!-- Desktop CTA -->
			<div class="desktop-cta">
				<Button href="/calculadora" variant="primary" size="sm">
					<Flame size={16} strokeWidth={2} />
					<span>Calcular Parrillada</span>
				</Button>
			</div>
		</div>
	</div>
</header>

<style>
	.header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 100;
		height: var(--header-height, 72px);
		background-color: transparent;
		transition:
			background-color 0.3s ease,
			backdrop-filter 0.3s ease,
			border-color 0.3s ease;
		border-bottom: 1px solid transparent;
	}

	.header.scrolled {
		background-color: rgba(15, 15, 15, 0.85);
		backdrop-filter: blur(16px);
		-webkit-backdrop-filter: blur(16px);
		border-bottom-color: rgba(255, 255, 255, 0.05);
	}

	.header-container {
		max-width: var(--container-xl, 1280px);
		margin: 0 auto;
		padding: 0 1.5rem;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	/* Logo */
	.logo {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		text-decoration: none;
		color: var(--color-text-primary, #f5f5f5);
		transition: opacity 0.2s ease;
	}

	.logo:hover {
		opacity: 0.85;
	}

	.logo-icon {
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-surface-glass, rgba(31, 41, 55, 0.6));
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		border-radius: 0.75rem;
		border: 1px solid rgba(255, 255, 255, 0.06);
	}

	.logo-img {
		width: 24px;
		height: 24px;
		object-fit: contain;
	}

	.logo-text {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 1.25rem;
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	/* Desktop Navigation */
	.nav-desktop {
		display: none;
		gap: 2rem;
	}

	@media (min-width: 1024px) {
		.nav-desktop {
			display: flex;
		}
	}

	.nav-link {
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: 0.9375rem;
		font-weight: 500;
		color: var(--color-text-secondary, #9ca3af);
		text-decoration: none;
		transition: color 0.2s ease;
		position: relative;
		padding: 0.25rem 0;
	}

	.nav-link:hover {
		color: var(--color-text-primary, #f5f5f5);
	}

	/* Subtle underline on hover - gold accent */
	.nav-link::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		width: 0;
		height: 2px;
		background-color: var(--color-gold, #d4a574);
		transition: width 0.2s ease;
	}

	.nav-link:hover::after {
		width: 100%;
	}

	/* Header Actions */
	.header-actions {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	/* Action Buttons (Cart, Menu) */
	.action-btn {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 44px;
		height: 44px;
		color: var(--color-text-secondary, #9ca3af);
		background: transparent;
		border: none;
		border-radius: 0.75rem;
		cursor: pointer;
		transition:
			color 0.2s ease,
			background-color 0.2s ease;
	}

	.action-btn:hover {
		color: var(--color-text-primary, #f5f5f5);
		background-color: rgba(255, 255, 255, 0.06);
	}

	/* Cart Badge */
	.cart-badge {
		position: absolute;
		top: 6px;
		right: 6px;
		min-width: 18px;
		height: 18px;
		padding: 0 5px;
		background-color: var(--color-primary, #c41e3a);
		color: white;
		font-family: var(--font-mono, 'JetBrains Mono', monospace);
		font-size: 0.6875rem;
		font-weight: 600;
		border-radius: 9999px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	/* Mobile Menu Toggle */
	.menu-toggle {
		display: flex;
	}

	@media (min-width: 1024px) {
		.menu-toggle {
			display: none;
		}
	}

	/* Desktop CTA */
	.desktop-cta {
		display: none;
		margin-left: 0.5rem;
	}

	@media (min-width: 1024px) {
		.desktop-cta {
			display: block;
		}
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.header {
			transition: none;
		}

		.nav-link::after {
			transition: none;
		}
	}
</style>
