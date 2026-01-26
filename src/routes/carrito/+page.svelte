<!--
  Cart Page
  Shopping cart with item list and order summary.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - Surface layer for cards
  - JetBrains Mono for numbers
-->
<script lang="ts">
	import { cart } from '$lib/presentation/stores/cartStore.svelte';
	import CartItemComponent from '$lib/presentation/components/cart/CartItem.svelte';
	import CartSummary from '$lib/presentation/components/cart/CartSummary.svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';
	import { ShoppingCart, ShoppingBag, Flame, ArrowRight } from 'lucide-svelte';

	const WHATSAPP_NUMBER = '523513470978';

	function handleQuantityChange(productId: string, quantity: number) {
		cart.updateQuantity(productId, quantity);
	}

	function handleRemove(productId: string) {
		cart.removeItem(productId);
	}

	function handleClear() {
		if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
			cart.clear();
		}
	}

	// Generate WhatsApp link
	let whatsappLink = $derived(
		`https://wa.me/${WHATSAPP_NUMBER}?text=${cart.generateWhatsAppMessage()}`
	);
</script>

<svelte:head>
	<title>Carrito | La Nutria - Cortes Selectos</title>
	<meta
		name="description"
		content="Tu carrito de compras en La Nutria. Revisa tu pedido y ordena por WhatsApp."
	/>
</svelte:head>

<div class="cart-page">
	<div class="container">
		<!-- Header -->
		<header class="page-header">
			<h1 class="page-title">Tu Carrito</h1>
			{#if !cart.isEmpty}
				<p class="page-subtitle">
					<span class="item-count">{cart.totalItems}</span> producto{cart.totalItems !== 1
						? 's'
						: ''} en tu carrito
				</p>
			{/if}
		</header>

		{#if cart.isEmpty}
			<!-- Empty State -->
			<div class="empty-cart">
				<div class="empty-icon-wrapper">
					<ShoppingCart size={48} strokeWidth={1} />
				</div>
				<h2 class="empty-title">Tu carrito está vacío</h2>
				<p class="empty-text">Agrega productos desde nuestro catálogo para comenzar tu pedido</p>
				<div class="empty-actions">
					<Button href="/catalogo" variant="primary" size="lg">
						<ShoppingBag size={18} strokeWidth={2} />
						<span>Ver Catálogo</span>
					</Button>
					<Button href="/calculadora" variant="outline" size="lg">
						<Flame size={18} strokeWidth={2} />
						<span>Calcular Parrillada</span>
					</Button>
				</div>
			</div>
		{:else}
			<!-- Cart Content -->
			<div class="cart-layout">
				<!-- Items List -->
				<div class="cart-items">
					{#each cart.items as item (item.productId)}
						<CartItemComponent
							{item}
							onQuantityChange={handleQuantityChange}
							onRemove={handleRemove}
						/>
					{/each}

					<!-- Continue Shopping -->
					<a href="/catalogo" class="continue-shopping">
						<span>Continuar comprando</span>
						<ArrowRight size={16} strokeWidth={2} />
					</a>
				</div>

				<!-- Summary Sidebar -->
				<CartSummary
					totalItems={cart.totalItems}
					totalWeight={cart.totalWeight}
					totalPrice={cart.totalPrice}
					{whatsappLink}
					onClear={handleClear}
				/>
			</div>
		{/if}
	</div>
</div>

<style>
	.cart-page {
		padding-top: calc(var(--header-height) + 1.5rem);
		padding-bottom: 6rem;
		min-height: 100vh;
		background: var(--color-canvas);
	}

	.container {
		max-width: 1280px;
		margin: 0 auto;
		padding: 0 1.5rem;
	}

	/* Header */
	.page-header {
		margin-bottom: 2rem;
	}

	.page-title {
		font-family: var(--font-heading);
		font-size: clamp(1.75rem, 5vw, 2.25rem);
		font-weight: 700;
		color: var(--color-text-primary);
		margin: 0 0 0.5rem;
		letter-spacing: -0.02em;
	}

	.page-subtitle {
		font-family: var(--font-body);
		font-size: 1rem;
		color: var(--color-text-secondary);
		margin: 0;
	}

	.item-count {
		font-family: var(--font-mono);
		font-weight: 600;
		color: var(--color-gold);
		font-feature-settings: 'tnum';
	}

	/* Empty State */
	.empty-cart {
		text-align: center;
		padding: 4rem 1rem;
	}

	.empty-icon-wrapper {
		width: 100px;
		height: 100px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 1.5rem;
		background: var(--color-surface);
		border-radius: 1.5rem;
		color: var(--color-text-muted);
	}

	.empty-title {
		font-family: var(--font-heading);
		font-size: 1.5rem;
		font-weight: 700;
		color: var(--color-text-primary);
		margin: 0 0 0.75rem;
	}

	.empty-text {
		font-family: var(--font-body);
		font-size: 1rem;
		color: var(--color-text-muted);
		max-width: 360px;
		margin: 0 auto 2rem;
		line-height: 1.6;
	}

	.empty-actions {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		max-width: 280px;
		margin: 0 auto;
	}

	@media (min-width: 640px) {
		.empty-actions {
			flex-direction: row;
			max-width: none;
			justify-content: center;
		}
	}

	/* Cart Layout */
	.cart-layout {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.5rem;
	}

	@media (min-width: 1024px) {
		.cart-layout {
			grid-template-columns: 1fr 380px;
			gap: 2rem;
		}
	}

	.cart-items {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	/* Continue Shopping Link */
	.continue-shopping {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--color-text-secondary);
		font-family: var(--font-body);
		font-size: 0.875rem;
		font-weight: 500;
		text-decoration: none;
		padding: 0.75rem 0;
		transition: color 0.15s ease;
	}

	.continue-shopping:hover {
		color: var(--color-gold);
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.continue-shopping {
			transition: none;
		}
	}
</style>
