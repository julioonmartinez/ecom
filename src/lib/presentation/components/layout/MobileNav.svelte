<!--
  MobileNav.svelte
  Bottom navigation bar for mobile devices with floating CTA.
  Fixed at the bottom with main navigation actions.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - Floating CTA button for Calculator (primary action)
  - Subtle navigation, gold accent on active state
  - Touch targets minimum 48px (CTA: 64px)
-->
<script lang="ts">
	import { page } from '$app/stores';
	import { Home, ShoppingBag, Flame, MapPin, ShoppingCart } from 'lucide-svelte';

	interface Props {
		/** Number of items in cart */
		cartCount?: number;
	}

	let { cartCount = 0 }: Props = $props();

	// Track cart count changes for badge animation
	let previousCount = $state(0);
	let badgeAnimating = $state(false);

	$effect(() => {
		if (cartCount > previousCount && previousCount !== 0) {
			// Item was added, trigger animation
			badgeAnimating = true;
			setTimeout(() => {
				badgeAnimating = false;
			}, 600);
		}
		previousCount = cartCount;
	});

	// Navigation items (excluding CTA)
	const navItems = [
		{ href: '/', label: 'Inicio', icon: Home },
		{ href: '/catalogo', label: 'Tienda', icon: ShoppingBag },
		{ href: '/contacto', label: 'Ubicación', icon: MapPin },
		{ href: '/carrito', label: 'Carrito', icon: ShoppingCart, showBadge: true }
	];

	// CTA Item - Separated for special treatment
	// Label Options:
	// - 'Armar': Action verb, differentiator, evokes building something
	// - 'Parrilla': Noun-based, memorable, directly references the result
	// - 'Calcular': Generic but universally understood, safe choice
	const ctaItem = { href: '/calculadora', label: 'Armar', icon: Flame };

	// Check if current path matches
	function isActive(href: string, currentPath: string): boolean {
		if (href === '/') {
			return currentPath === '/';
		}
		return currentPath.startsWith(href);
	}

	// Derived state for CTA active status
	let ctaActive = $derived(isActive(ctaItem.href, $page.url.pathname));
</script>

<nav class="mobile-nav" aria-label="Navegación móvil">
	<!-- Left nav items (2 items) -->
	{#each navItems.slice(0, 2) as item}
		{@const active = isActive(item.href, $page.url.pathname)}
		<a href={item.href} class="nav-item" class:active aria-current={active ? 'page' : undefined}>
			<span class="nav-icon">
				<item.icon size={22} strokeWidth={active ? 2 : 1.5} />
			</span>
			<span class="nav-label">{item.label}</span>
		</a>
	{/each}

	<!-- Floating CTA Button (Center) -->
	<a
		href={ctaItem.href}
		class="cta-button"
		class:active={ctaActive}
		aria-label="Calcular parrillada"
	>
		<span class="cta-icon">
			<Flame size={24} strokeWidth={2} />
		</span>
		<span class="cta-label">{ctaItem.label}</span>
	</a>

	<!-- Right nav items (2 items) -->
	{#each navItems.slice(2) as item}
		{@const active = isActive(item.href, $page.url.pathname)}
		<a href={item.href} class="nav-item" class:active aria-current={active ? 'page' : undefined}>
			<span class="nav-icon">
				<item.icon size={22} strokeWidth={active ? 2 : 1.5} />
				{#if item.showBadge && cartCount > 0}
					<span class="badge" class:animating={badgeAnimating}>{cartCount}</span>
				{/if}
			</span>
			<span class="nav-label">{item.label}</span>
		</a>
	{/each}
</nav>

<style>
	.mobile-nav {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		z-index: 100;
		height: calc(var(--mobile-nav-height, 72px) + env(safe-area-inset-bottom));
		background-color: rgba(10, 10, 10, 0.95);
		backdrop-filter: blur(16px);
		-webkit-backdrop-filter: blur(16px);
		border-top: 1px solid rgba(255, 255, 255, 0.05);
		display: flex;
		justify-content: space-around;
		align-items: center;
		padding: 0 0.5rem;
		padding-bottom: env(safe-area-inset-bottom);
	}

	/* Hide on desktop */
	@media (min-width: 1024px) {
		.mobile-nav {
			display: none;
		}
	}

	.nav-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.25rem;
		padding: 0.5rem 0.25rem;
		flex: 1;
		min-height: 48px;
		color: var(--color-text-muted, #6b7280);
		text-decoration: none;
		transition: color 0.2s ease;
		-webkit-tap-highlight-color: transparent;
	}

	.nav-item:hover {
		color: var(--color-text-secondary, #9ca3af);
	}

	.nav-item.active {
		color: var(--color-gold, #d4a574);
	}

	.nav-icon {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: transform 0.2s ease;
	}

	.nav-item.active .nav-icon {
		transform: scale(1.1);
	}

	.nav-label {
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: 0.6875rem;
		font-weight: 500;
		letter-spacing: 0.01em;
	}

	.badge {
		position: absolute;
		top: -6px;
		right: -10px;
		min-width: 18px;
		height: 18px;
		padding: 0 5px;
		background-color: var(--color-primary, #b4020c);
		color: white;
		font-family: var(--font-mono, 'JetBrains Mono', monospace);
		font-size: 0.625rem;
		font-weight: 600;
		border-radius: 9999px;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: transform 0.2s ease;
	}

	/* Badge bounce animation when item is added */
	.badge.animating {
		animation: badge-bounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
	}

	@keyframes badge-bounce {
		0% {
			transform: scale(1);
		}
		30% {
			transform: scale(1.4);
		}
		50% {
			transform: scale(0.9);
		}
		70% {
			transform: scale(1.2);
		}
		100% {
			transform: scale(1);
		}
	}

	/* ================================================
	   Floating CTA Button - Primary Action
	   ================================================ */
	.cta-button {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.125rem;

		/* Size: Larger touch target */
		width: 64px;
		height: 64px;
		margin-top: -28px; /* Float above the nav */

		/* Visual: Primary accent color gradient */
		background: linear-gradient(
			135deg,
			var(--color-primary, #b4020c) 0%,
			var(--color-primary-dark, #8a0109) 100%
		);
		border-radius: 50%;

		/* Effects */
		box-shadow:
			0 4px 16px rgba(180, 2, 12, 0.4),
			0 0 0 4px rgba(180, 2, 12, 0.15);

		/* Typography */
		color: white;
		text-decoration: none;

		/* Transitions */
		transition:
			transform 0.15s ease,
			box-shadow 0.2s ease;

		-webkit-tap-highlight-color: transparent;
	}

	.cta-button:hover,
	.cta-button:focus-visible {
		transform: scale(1.08) translateY(-2px);
		box-shadow:
			0 8px 24px rgba(180, 2, 12, 0.5),
			0 0 0 4px rgba(180, 2, 12, 0.25);
	}

	.cta-button:active {
		transform: scale(0.95);
	}

	.cta-button:focus-visible {
		outline: 2px solid var(--color-gold, #d4a574);
		outline-offset: 4px;
	}

	/* CTA when section is active */
	.cta-button.active {
		box-shadow:
			0 4px 20px rgba(180, 2, 12, 0.6),
			0 0 0 4px rgba(212, 165, 116, 0.4);
	}

	.cta-icon {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.cta-label {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 0.5625rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.02em;
	}

	/* Subtle pulse animation to attract attention */
	@keyframes cta-pulse {
		0%,
		100% {
			box-shadow:
				0 4px 16px rgba(180, 2, 12, 0.4),
				0 0 0 4px rgba(180, 2, 12, 0.15);
		}
		50% {
			box-shadow:
				0 4px 24px rgba(180, 2, 12, 0.5),
				0 0 0 8px rgba(180, 2, 12, 0.1);
		}
	}

	.cta-button:not(:hover):not(:active):not(.active) {
		animation: cta-pulse 3s ease-in-out infinite;
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.cta-button {
			animation: none;
			transition: none;
		}

		.nav-icon {
			transition: none;
		}
	}
</style>
