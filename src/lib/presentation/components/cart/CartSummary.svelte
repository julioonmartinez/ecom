<!--
  CartSummary.svelte
  Order summary with totals and checkout actions.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - JetBrains Mono for numbers
  - Surface layer for card background
-->
<script lang="ts">
	import Button from '$lib/presentation/components/common/Button.svelte';
	import { MessageCircle, Trash2, Info, ArrowLeft } from 'lucide-svelte';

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
			<span class="summary-value">{totalItems}</span>
		</div>
		<div class="summary-row">
			<span>Peso Total</span>
			<span class="summary-value">{formattedWeight}</span>
		</div>
		<div class="summary-row total">
			<span>Total</span>
			<span class="summary-value">${Math.round(totalPrice).toLocaleString()} MXN</span>
		</div>
	</div>

	<div class="summary-note">
		<Info size={16} strokeWidth={1.5} />
		<p>
			Los precios son estimados. El total final puede variar según el peso exacto de cada corte.
		</p>
	</div>

	<div class="summary-actions">
		<a href={whatsappLink} class="whatsapp-button" target="_blank" rel="noopener noreferrer">
			<MessageCircle size={20} strokeWidth={2} />
			<span>Ordenar por WhatsApp</span>
		</a>

		<button class="clear-button" onclick={onClear}>
			<Trash2 size={16} strokeWidth={2} />
			<span>Vaciar Carrito</span>
		</button>
	</div>

	<div class="continue-shopping">
		<a href="/catalogo">
			<ArrowLeft size={14} strokeWidth={2} />
			<span>Seguir Comprando</span>
		</a>
	</div>
</aside>

<style>
	.cart-summary {
		background: var(--color-surface);
		border-radius: 1.5rem;
		border: 1px solid var(--color-border);
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		position: sticky;
		top: calc(var(--header-height) + 1rem);
	}

	.summary-title {
		font-family: var(--font-heading);
		font-size: 1.125rem;
		font-weight: 700;
		color: var(--color-text-primary);
		margin: 0;
	}

	.summary-rows {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.summary-row {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-body);
		font-size: 0.9375rem;
		color: var(--color-text-secondary);
	}

	.summary-value {
		font-family: var(--font-mono);
		font-weight: 500;
		font-feature-settings: 'tnum';
	}

	.summary-row.total {
		padding-top: 0.75rem;
		border-top: 1px solid var(--color-border);
		font-family: var(--font-heading);
		font-size: 1.125rem;
		font-weight: 700;
		color: var(--color-text-primary);
	}

	.summary-row.total .summary-value {
		font-family: var(--font-mono);
		color: var(--color-gold);
	}

	.summary-note {
		display: flex;
		align-items: flex-start;
		gap: 0.625rem;
		padding: 0.875rem;
		background: var(--color-canvas-elevated);
		border-radius: 0.75rem;
		border: 1px solid var(--color-border);
		color: var(--color-text-muted);
	}

	.summary-note p {
		font-family: var(--font-body);
		font-size: 0.8125rem;
		color: var(--color-text-muted);
		margin: 0;
		line-height: 1.5;
	}

	.summary-actions {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.whatsapp-button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding: 0.875rem 1.5rem;
		background: #25d366;
		color: white;
		font-family: var(--font-heading);
		font-weight: 600;
		font-size: 1rem;
		border-radius: 0.75rem;
		text-decoration: none;
		transition:
			transform 0.15s ease,
			box-shadow 0.2s ease;
	}

	.whatsapp-button:hover {
		transform: scale(1.02);
		box-shadow: 0 8px 24px rgba(37, 211, 102, 0.3);
	}

	.clear-button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding: 0.75rem 1rem;
		background: transparent;
		color: var(--color-text-muted);
		font-family: var(--font-body);
		font-weight: 500;
		font-size: 0.875rem;
		border: 1px solid var(--color-border);
		border-radius: 0.75rem;
		cursor: pointer;
		transition:
			color 0.15s ease,
			border-color 0.15s ease,
			background-color 0.15s ease;
	}

	.clear-button:hover {
		color: var(--color-primary);
		border-color: var(--color-primary);
		background: rgba(180, 2, 12, 0.05);
	}

	.continue-shopping {
		text-align: center;
	}

	.continue-shopping a {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		color: var(--color-text-muted);
		font-family: var(--font-body);
		font-size: 0.8125rem;
		font-weight: 500;
		text-decoration: none;
		transition: color 0.15s ease;
	}

	.continue-shopping a:hover {
		color: var(--color-gold);
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.whatsapp-button,
		.clear-button,
		.continue-shopping a {
			transition: none;
		}
	}
</style>
