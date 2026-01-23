<!--
  CalculatorResults.svelte
  Final step showing calculation results and product recommendations.
-->
<script lang="ts">
	import type { GrillOutput } from '$lib/domain/services/GrillCalculator';
	import {
		formatWeight,
		getHungerLabel,
		getCutPreferenceLabel
	} from '$lib/domain/services/GrillCalculator';
	import Button from '$lib/presentation/components/common/Button.svelte';

	interface Props {
		/** Calculation results */
		results: GrillOutput;
		/** Callback when add all to cart is clicked */
		onAddAllToCart?: () => void;
		/** Callback when recalculate is clicked */
		onRecalculate?: () => void;
	}

	let { results, onAddAllToCart, onRecalculate }: Props = $props();

	// Group recommendations by category
	let groupedRecommendations = $derived(() => {
		const groups = {
			starter: results.recommendations.filter((r) => r.category === 'starter'),
			staple: results.recommendations.filter((r) => r.category === 'staple'),
			premium: results.recommendations.filter((r) => r.category === 'premium')
		};
		return groups;
	});

	const categoryLabels = {
		starter: { label: 'Entradas', icon: '🧅', description: '20% del total' },
		staple: { label: 'Cortes Base', icon: '🥩', description: '40% del total' },
		premium: { label: 'Cortes Premium', icon: '⭐', description: '40% del total' }
	};

	// WhatsApp message generation
	function generateWhatsAppMessage(): string {
		let message = '¡Hola! Me gustaría ordenar para mi parrillada:\n\n';
		message += `👥 ${results.totalGuests} personas\n`;
		message += `🍖 ${formatWeight(results.totalWeightGrams)} total\n\n`;
		message += 'Productos:\n';

		for (const rec of results.recommendations) {
			message += `• ${rec.name}: ${formatWeight(rec.quantity)}\n`;
		}

		message += `\n💰 Total estimado: $${results.estimatedTotal.toLocaleString()} MXN`;

		return encodeURIComponent(message);
	}
</script>

<div class="results">
	<!-- Summary Card -->
	<div class="summary-card">
		<div class="summary-header">
			<span class="summary-icon">🔥</span>
			<h2 class="summary-title">Tu Parrillada</h2>
		</div>

		<div class="summary-stats">
			<div class="stat">
				<span class="stat-value">{results.totalGuests}</span>
				<span class="stat-label">Invitados</span>
			</div>
			<div class="stat">
				<span class="stat-value">{formatWeight(results.totalWeightGrams)}</span>
				<span class="stat-label">Carne Total</span>
			</div>
			<div class="stat highlight">
				<span class="stat-value">${results.estimatedTotal.toLocaleString()}</span>
				<span class="stat-label">Estimado</span>
			</div>
		</div>

		<div class="summary-details">
			<span class="detail">
				🍽️ Hambre: <strong>{getHungerLabel(results.input.hungerLevel)}</strong>
			</span>
			<span class="detail">
				🦴 Cortes: <strong>{getCutPreferenceLabel(results.input.cutPreference)}</strong>
			</span>
		</div>
	</div>

	<!-- Recommendations -->
	<div class="recommendations">
		<h3 class="recommendations-title">Productos Recomendados</h3>

		{#each Object.entries(groupedRecommendations()) as [category, products]}
			{#if products.length > 0}
				<div class="category-section">
					<div class="category-header">
						<span class="category-icon"
							>{categoryLabels[category as keyof typeof categoryLabels].icon}</span
						>
						<div class="category-info">
							<span class="category-label"
								>{categoryLabels[category as keyof typeof categoryLabels].label}</span
							>
							<span class="category-description"
								>{categoryLabels[category as keyof typeof categoryLabels].description}</span
							>
						</div>
					</div>

					<div class="product-list">
						{#each products as product}
							<div class="product-item">
								<span class="product-name">{product.name}</span>
								<span class="product-quantity">{formatWeight(product.quantity)}</span>
								<span class="product-price">
									${Math.round((product.pricePerKg * product.quantity) / 1000).toLocaleString()}
								</span>
							</div>
						{/each}
					</div>
				</div>
			{/if}
		{/each}
	</div>

	<!-- Distribution Visual -->
	<div class="distribution">
		<h4 class="distribution-title">Distribución</h4>
		<div class="distribution-bar">
			<div
				class="bar-segment starters"
				style="width: 20%;"
				title="Entradas: {formatWeight(results.distribution.starters)}"
			></div>
			<div
				class="bar-segment staples"
				style="width: 40%;"
				title="Cortes Base: {formatWeight(results.distribution.staples)}"
			></div>
			<div
				class="bar-segment premium"
				style="width: 40%;"
				title="Premium: {formatWeight(results.distribution.premium)}"
			></div>
		</div>
		<div class="distribution-legend">
			<span class="legend-item"
				><span class="dot starters"></span> Entradas ({formatWeight(
					results.distribution.starters
				)})</span
			>
			<span class="legend-item"
				><span class="dot staples"></span> Base ({formatWeight(results.distribution.staples)})</span
			>
			<span class="legend-item"
				><span class="dot premium"></span> Premium ({formatWeight(
					results.distribution.premium
				)})</span
			>
		</div>
	</div>

	<!-- Actions -->
	<div class="actions">
		<Button variant="primary" size="lg" fullWidth onclick={onAddAllToCart}>
			🛒 Agregar Todo al Carrito
		</Button>

		<a
			href="https://wa.me/524411234567?text={generateWhatsAppMessage()}"
			class="whatsapp-button"
			target="_blank"
			rel="noopener noreferrer"
		>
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

		<button class="recalculate-btn" onclick={onRecalculate}> ← Recalcular </button>
	</div>
</div>

<style>
	.results {
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
	}

	/* Summary Card */
	.summary-card {
		background: linear-gradient(135deg, var(--color-primary-dark), var(--color-charcoal));
		border-radius: var(--radius-2xl);
		padding: var(--space-6);
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
	}

	.summary-header {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-3);
	}

	.summary-icon {
		font-size: 40px;
	}

	.summary-title {
		font-family: var(--font-display);
		font-size: var(--text-2xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0;
	}

	.summary-stats {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-4);
		text-align: center;
	}

	.stat {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
	}

	.stat-value {
		font-family: var(--font-display);
		font-size: var(--text-2xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
	}

	.stat.highlight .stat-value {
		color: var(--color-gold);
		font-size: var(--text-3xl);
	}

	.stat-label {
		font-size: var(--text-sm);
		color: var(--color-gray-300);
	}

	.summary-details {
		display: flex;
		justify-content: center;
		gap: var(--space-5);
		flex-wrap: wrap;
	}

	.detail {
		font-size: var(--text-sm);
		color: var(--color-gray-300);
	}

	.detail strong {
		color: var(--color-white);
	}

	/* Recommendations */
	.recommendations {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.recommendations-title {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0;
	}

	.category-section {
		background-color: var(--color-charcoal);
		border-radius: var(--radius-xl);
		overflow: hidden;
	}

	.category-header {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-4);
		background-color: var(--color-gray-800);
	}

	.category-icon {
		font-size: 24px;
	}

	.category-info {
		display: flex;
		flex-direction: column;
	}

	.category-label {
		font-family: var(--font-display);
		font-weight: var(--font-semibold);
		color: var(--color-white);
	}

	.category-description {
		font-size: var(--text-xs);
		color: var(--color-gray-400);
	}

	.product-list {
		display: flex;
		flex-direction: column;
	}

	.product-item {
		display: grid;
		grid-template-columns: 1fr auto auto;
		gap: var(--space-4);
		padding: var(--space-3) var(--space-4);
		border-bottom: 1px solid var(--color-gray-800);
	}

	.product-item:last-child {
		border-bottom: none;
	}

	.product-name {
		color: var(--color-gray-200);
	}

	.product-quantity {
		color: var(--color-gold);
		font-weight: var(--font-medium);
	}

	.product-price {
		color: var(--color-white);
		font-weight: var(--font-bold);
	}

	/* Distribution */
	.distribution {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.distribution-title {
		font-family: var(--font-display);
		font-size: var(--text-base);
		font-weight: var(--font-semibold);
		color: var(--color-white);
		margin: 0;
	}

	.distribution-bar {
		height: 12px;
		display: flex;
		border-radius: var(--radius-full);
		overflow: hidden;
	}

	.bar-segment {
		height: 100%;
	}

	.bar-segment.starters {
		background-color: var(--color-gold);
	}

	.bar-segment.staples {
		background-color: var(--color-gray-500);
	}

	.bar-segment.premium {
		background-color: var(--color-primary);
	}

	.distribution-legend {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-4);
	}

	.legend-item {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		font-size: var(--text-xs);
		color: var(--color-gray-400);
	}

	.dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
	}

	.dot.starters {
		background-color: var(--color-gold);
	}

	.dot.staples {
		background-color: var(--color-gray-500);
	}

	.dot.premium {
		background-color: var(--color-primary);
	}

	/* Actions */
	.actions {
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

	.recalculate-btn {
		padding: var(--space-3);
		background: none;
		color: var(--color-gray-400);
		border: none;
		cursor: pointer;
		font-size: var(--text-base);
		transition: color var(--transition-fast);
	}

	.recalculate-btn:hover {
		color: var(--color-white);
	}
</style>
