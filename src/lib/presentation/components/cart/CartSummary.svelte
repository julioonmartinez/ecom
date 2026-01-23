<!--
  CartSummary.svelte
  Order summary with totals and checkout actions.
-->
<script lang="ts">
	import Button from '$lib/presentation/components/common/Button.svelte';

	interface Props {
		/** Total number of items */
		totalItems: number;
		/** Total weight in grams */
		totalWeight: number;
		/** Total price in MXN */
		totalPrice: number;
		/** WhatsApp message link */
		whatsappLink: string;
		/** Callback when checkout is clicked */
		onCheckout?: () => void;
		/** Callback when clear cart is clicked */
		onClear?: () => void;
	}

	let { totalItems, totalWeight, totalPrice, whatsappLink, onCheckout, onClear }: Props = $props();

	// Format weight
	let formattedWeight = $derived(
		totalWeight >= 1000 ? `${(totalWeight / 1000).toFixed(1)} kg` : `${totalWeight} g`
	);
</script>

<aside class="cart-summary">
	<h2 class="summary-title">Resumen del Pedido</h2>

	<div class="summary-rows">
		<div class="summary-row">
			<span>Productos</span>
			<span>{totalItems}</span>
		</div>
		<div class="summary-row">
			<span>Peso Total</span>
			<span>{formattedWeight}</span>
		</div>
		<div class="summary-row total">
			<span>Total</span>
			<span>${Math.round(totalPrice).toLocaleString()} MXN</span>
		</div>
	</div>

	<div class="summary-note">
		<p>
			💡 Los precios son estimados. El total final puede variar según el peso exacto de cada corte.
		</p>
	</div>

	<div class="summary-actions">
		<a href={whatsappLink} class="whatsapp-button" target="_blank" rel="noopener noreferrer">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="20"
				height="20"
				viewBox="0 0 24 24"
				fill="currentColor"
			>
				<path
					d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
				/>
			</svg>
			Ordenar por WhatsApp
		</a>

		<Button variant="outline" fullWidth onclick={onClear}>Vaciar Carrito</Button>
	</div>

	<div class="continue-shopping">
		<a href="/catalogo">← Seguir Comprando</a>
	</div>
</aside>

<style>
	.cart-summary {
		background-color: var(--color-charcoal);
		border-radius: var(--radius-xl);
		padding: var(--space-5);
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		position: sticky;
		top: calc(var(--header-height) + var(--space-4));
	}

	.summary-title {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0;
	}

	.summary-rows {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.summary-row {
		display: flex;
		justify-content: space-between;
		font-size: var(--text-base);
		color: var(--color-gray-300);
	}

	.summary-row.total {
		padding-top: var(--space-3);
		border-top: 1px solid var(--color-gray-700);
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
	}

	.summary-row.total span:last-child {
		color: var(--color-gold);
	}

	.summary-note {
		padding: var(--space-3);
		background-color: var(--color-gray-800);
		border-radius: var(--radius-md);
	}

	.summary-note p {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
		margin: 0;
		line-height: var(--leading-relaxed);
	}

	.summary-actions {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.whatsapp-button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		padding: var(--space-4);
		background-color: #25d366;
		color: var(--color-white);
		font-weight: var(--font-bold);
		font-size: var(--text-lg);
		border-radius: var(--radius-lg);
		text-decoration: none;
		transition:
			transform var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.whatsapp-button:hover {
		transform: translateY(-2px);
		box-shadow: 0 0 20px rgba(37, 211, 102, 0.4);
		color: var(--color-white);
	}

	.continue-shopping {
		text-align: center;
	}

	.continue-shopping a {
		color: var(--color-gray-400);
		font-size: var(--text-sm);
		text-decoration: none;
		transition: color var(--transition-fast);
	}

	.continue-shopping a:hover {
		color: var(--color-white);
	}
</style>
