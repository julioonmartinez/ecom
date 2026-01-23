<!--
  Cart Page
  Shopping cart with item list and order summary.
-->
<script lang="ts">
	import { cart } from '$lib/presentation/stores/cartStore.svelte';
	import CartItemComponent from '$lib/presentation/components/cart/CartItem.svelte';
	import CartSummary from '$lib/presentation/components/cart/CartSummary.svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';

	const WHATSAPP_NUMBER = '524411234567';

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
					{cart.totalItems} producto{cart.totalItems !== 1 ? 's' : ''} en tu carrito
				</p>
			{/if}
		</header>

		{#if cart.isEmpty}
			<!-- Empty State -->
			<div class="empty-cart">
				<span class="empty-icon">🛒</span>
				<h2 class="empty-title">Tu carrito está vacío</h2>
				<p class="empty-text">Agrega productos desde nuestro catálogo para comenzar tu pedido</p>
				<div class="empty-actions">
					<Button href="/catalogo" variant="primary" size="lg">Ver Catálogo</Button>
					<Button href="/calculadora" variant="outline" size="lg">🔥 Calcular Parrillada</Button>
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
		padding-top: calc(var(--header-height) + var(--space-6));
		min-height: 100vh;
	}

	.container {
		max-width: var(--container-xl);
		margin: 0 auto;
		padding: 0 var(--space-4) var(--space-8);
	}

	/* Header */
	.page-header {
		margin-bottom: var(--space-8);
	}

	.page-title {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0 0 var(--space-2);
	}

	.page-subtitle {
		font-size: var(--text-lg);
		color: var(--color-gray-300);
		margin: 0;
	}

	/* Empty State */
	.empty-cart {
		text-align: center;
		padding: var(--space-9) var(--space-4);
	}

	.empty-icon {
		font-size: 80px;
		display: block;
		margin-bottom: var(--space-4);
		opacity: 0.5;
	}

	.empty-title {
		font-family: var(--font-display);
		font-size: var(--text-2xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0 0 var(--space-3);
	}

	.empty-text {
		font-size: var(--text-lg);
		color: var(--color-gray-400);
		max-width: 400px;
		margin: 0 auto var(--space-6);
	}

	.empty-actions {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		max-width: 300px;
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
		gap: var(--space-6);
	}

	@media (min-width: 1024px) {
		.cart-layout {
			grid-template-columns: 1fr 350px;
		}
	}

	.cart-items {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}
</style>
