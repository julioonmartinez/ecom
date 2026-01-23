<!--
  MobileNav.svelte
  Bottom navigation bar for mobile devices.
  Fixed at the bottom with main navigation actions.
-->
<script lang="ts">
	import { page } from '$app/stores';

	interface Props {
		/** Number of items in cart */
		cartCount?: number;
	}

	let { cartCount = 0 }: Props = $props();

	// Navigation items
	const navItems = [
		{ href: '/', label: 'Inicio', icon: '🏠' },
		{ href: '/catalogo', label: 'Tienda', icon: '📦' },
		{ href: '/calculadora', label: 'Calcular', icon: '🔥' },
		{ href: '/contacto', label: 'Ubicación', icon: '📍' },
		{ href: '/carrito', label: 'Carrito', icon: '🛒', showBadge: true }
	];

	// Check if current path matches
	function isActive(href: string, currentPath: string): boolean {
		if (href === '/') {
			return currentPath === '/';
		}
		return currentPath.startsWith(href);
	}
</script>

<nav class="mobile-nav" aria-label="Navegación móvil">
	{#each navItems as item}
		<a
			href={item.href}
			class="nav-item"
			class:active={isActive(item.href, $page.url.pathname)}
			aria-current={isActive(item.href, $page.url.pathname) ? 'page' : undefined}
		>
			<span class="nav-icon">
				{item.icon}
				{#if item.showBadge && cartCount > 0}
					<span class="badge">{cartCount}</span>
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
		z-index: var(--z-fixed);
		height: var(--mobile-nav-height);
		background-color: rgba(0, 0, 0, 0.95);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-top: 1px solid var(--color-gray-800);
		display: flex;
		justify-content: space-around;
		align-items: center;
		padding: 0 var(--space-2);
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
		gap: var(--space-1);
		padding: var(--space-2);
		color: var(--color-gray-400);
		text-decoration: none;
		transition: color var(--transition-fast);
		min-width: 60px;
	}

	.nav-item:hover,
	.nav-item.active {
		color: var(--color-white);
	}

	.nav-item.active .nav-icon {
		transform: scale(1.1);
	}

	.nav-icon {
		font-size: var(--text-xl);
		position: relative;
		transition: transform var(--transition-fast);
	}

	.nav-label {
		font-family: var(--font-body);
		font-size: var(--text-xs);
		font-weight: var(--font-medium);
	}

	.badge {
		position: absolute;
		top: -4px;
		right: -8px;
		min-width: 16px;
		height: 16px;
		padding: 0 4px;
		background-color: var(--color-primary);
		color: var(--color-white);
		font-family: var(--font-body);
		font-size: 10px;
		font-weight: var(--font-bold);
		border-radius: var(--radius-full);
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>
