<!--
  Header.svelte
  Main navigation header with logo, nav links, and cart/menu buttons.
  Sticky on scroll with glassmorphism effect.
-->
<script lang="ts">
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
			<span class="logo-icon">🦦</span>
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
			<a href="/carrito" class="cart-button" aria-label="Ver carrito">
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
					<circle cx="8" cy="21" r="1" />
					<circle cx="19" cy="21" r="1" />
					<path
						d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"
					/>
				</svg>
				{#if cartCount > 0}
					<span class="cart-badge">{cartCount}</span>
				{/if}
			</a>

			<!-- Mobile Menu Toggle -->
			<button class="menu-toggle" aria-label="Abrir menú" onclick={() => onMenuToggle?.()}>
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
					<line x1="3" y1="6" x2="21" y2="6" />
					<line x1="3" y1="12" x2="21" y2="12" />
					<line x1="3" y1="18" x2="21" y2="18" />
				</svg>
			</button>

			<!-- Desktop CTA -->
			<div class="desktop-cta">
				<Button href="/calculadora" variant="primary" size="sm">🔥 Calcular Parrillada</Button>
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
		z-index: var(--z-fixed);
		height: var(--header-height);
		background-color: transparent;
		transition:
			background-color var(--transition-base),
			backdrop-filter var(--transition-base);
	}

	.header.scrolled {
		background-color: rgba(0, 0, 0, 0.8);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
	}

	.header-container {
		max-width: var(--container-xl);
		margin: 0 auto;
		padding: 0 var(--space-4);
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	/* Logo */
	.logo {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		text-decoration: none;
		color: var(--color-white);
	}

	.logo-icon {
		font-size: var(--text-2xl);
	}

	.logo-text {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		letter-spacing: var(--tracking-tight);
	}

	/* Desktop Navigation */
	.nav-desktop {
		display: none;
		gap: var(--space-6);
	}

	@media (min-width: 1024px) {
		.nav-desktop {
			display: flex;
		}
	}

	.nav-link {
		font-family: var(--font-body);
		font-size: var(--text-base);
		font-weight: var(--font-medium);
		color: var(--color-gray-200);
		text-decoration: none;
		transition: color var(--transition-fast);
		position: relative;
	}

	.nav-link:hover {
		color: var(--color-white);
	}

	.nav-link::after {
		content: '';
		position: absolute;
		bottom: -4px;
		left: 0;
		width: 0;
		height: 2px;
		background-color: var(--color-primary);
		transition: width var(--transition-fast);
	}

	.nav-link:hover::after {
		width: 100%;
	}

	/* Header Actions */
	.header-actions {
		display: flex;
		align-items: center;
		gap: var(--space-3);
	}

	/* Cart Button */
	.cart-button {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 44px;
		height: 44px;
		color: var(--color-white);
		transition: color var(--transition-fast);
	}

	.cart-button:hover {
		color: var(--color-primary);
	}

	.cart-badge {
		position: absolute;
		top: 4px;
		right: 4px;
		min-width: 18px;
		height: 18px;
		padding: 0 4px;
		background-color: var(--color-primary);
		color: var(--color-white);
		font-family: var(--font-body);
		font-size: var(--text-xs);
		font-weight: var(--font-bold);
		border-radius: var(--radius-full);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	/* Mobile Menu Toggle */
	.menu-toggle {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 44px;
		height: 44px;
		color: var(--color-white);
		background: none;
		border: none;
		cursor: pointer;
	}

	.menu-toggle:hover {
		color: var(--color-primary);
	}

	@media (min-width: 1024px) {
		.menu-toggle {
			display: none;
		}
	}

	/* Desktop CTA */
	.desktop-cta {
		display: none;
	}

	@media (min-width: 1024px) {
		.desktop-cta {
			display: block;
		}
	}
</style>
