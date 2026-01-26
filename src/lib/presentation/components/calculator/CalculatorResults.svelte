<!--
  CalculatorResults.svelte
  Final step showing calculation results and product recommendations.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - JetBrains Mono for numbers, weights, and prices
  - Surface layer for cards
-->
<script lang="ts">
	import type { GrillOutput } from '$lib/domain/services/GrillCalculator';
	import {
		formatWeight,
		getHungerLabel,
		getCutPreferenceLabel
	} from '$lib/domain/services/GrillCalculator';
	import Button from '$lib/presentation/components/common/Button.svelte';
	import {
		Flame,
		Users,
		Scale,
		Banknote,
		UtensilsCrossed,
		Bone,
		Salad,
		Beef,
		Star,
		ShoppingCart,
		MessageCircle,
		RotateCcw
	} from 'lucide-svelte';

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
		starter: { label: 'Entradas', icon: Salad, description: '20% del total' },
		staple: { label: 'Cortes Base', icon: Beef, description: '40% del total' },
		premium: { label: 'Cortes Premium', icon: Star, description: '40% del total' }
	};

	// WhatsApp configuration
	const WHATSAPP_NUMBER = '523513470978';

	// WhatsApp message generation
	function generateWhatsAppMessage(): string {
		let message = '¡Hola! Me gustaría ordenar para mi parrillada:\n\n';
		message += `• ${results.totalGuests} personas\n`;
		message += `• ${formatWeight(results.totalWeightGrams)} total\n\n`;
		message += 'Productos:\n';

		for (const rec of results.recommendations) {
			message += `• ${rec.name}: ${formatWeight(rec.quantity)}\n`;
		}

		message += `\nTotal estimado: $${results.estimatedTotal.toLocaleString()} MXN`;

		return encodeURIComponent(message);
	}
</script>

<div class="results">
	<!-- Summary Card -->
	<div class="summary-card">
		<div class="summary-header">
			<div class="summary-icon-wrapper">
				<Flame size={24} strokeWidth={1.5} />
			</div>
			<h2 class="summary-title">Tu Parrillada</h2>
		</div>

		<div class="summary-stats">
			<div class="stat">
				<div class="stat-icon">
					<Users size={18} strokeWidth={1.5} />
				</div>
				<span class="stat-value">{results.totalGuests}</span>
				<span class="stat-label">Invitados</span>
			</div>
			<div class="stat">
				<div class="stat-icon">
					<Scale size={18} strokeWidth={1.5} />
				</div>
				<span class="stat-value">{formatWeight(results.totalWeightGrams)}</span>
				<span class="stat-label">Carne Total</span>
			</div>
			<div class="stat highlight">
				<div class="stat-icon">
					<Banknote size={18} strokeWidth={1.5} />
				</div>
				<span class="stat-value">${results.estimatedTotal.toLocaleString()}</span>
				<span class="stat-label">Estimado</span>
			</div>
		</div>

		<div class="summary-details">
			<span class="detail">
				<UtensilsCrossed size={14} strokeWidth={2} />
				<span>Hambre: <strong>{getHungerLabel(results.input.hungerLevel)}</strong></span>
			</span>
			<span class="detail">
				<Bone size={14} strokeWidth={2} />
				<span>Cortes: <strong>{getCutPreferenceLabel(results.input.cutPreference)}</strong></span>
			</span>
		</div>
	</div>

	<!-- Recommendations -->
	<div class="recommendations">
		<h3 class="recommendations-title">Productos Recomendados</h3>

		{#each Object.entries(groupedRecommendations()) as [category, products]}
			{#if products.length > 0}
				{@const categoryInfo = categoryLabels[category as keyof typeof categoryLabels]}
				<div class="category-section">
					<div class="category-header">
						<div class="category-icon-wrapper">
							<categoryInfo.icon size={18} strokeWidth={1.5} />
						</div>
						<div class="category-info">
							<span class="category-label">{categoryInfo.label}</span>
							<span class="category-description">{categoryInfo.description}</span>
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
			<span class="legend-item">
				<span class="dot starters"></span>
				<span>Entradas ({formatWeight(results.distribution.starters)})</span>
			</span>
			<span class="legend-item">
				<span class="dot staples"></span>
				<span>Base ({formatWeight(results.distribution.staples)})</span>
			</span>
			<span class="legend-item">
				<span class="dot premium"></span>
				<span>Premium ({formatWeight(results.distribution.premium)})</span>
			</span>
		</div>
	</div>

	<!-- Actions -->
	<div class="actions">
		<Button variant="primary" size="lg" fullWidth onclick={onAddAllToCart}>
			<ShoppingCart size={18} strokeWidth={2} />
			<span>Agregar Todo al Carrito</span>
		</Button>

		<a
			href="https://wa.me/{WHATSAPP_NUMBER}?text={generateWhatsAppMessage()}"
			class="whatsapp-button"
			target="_blank"
			rel="noopener noreferrer"
		>
			<MessageCircle size={20} strokeWidth={2} />
			<span>Ordenar por WhatsApp</span>
		</a>

		<button class="recalculate-btn" onclick={onRecalculate}>
			<RotateCcw size={16} strokeWidth={2} />
			<span>Recalcular</span>
		</button>
	</div>
</div>

<style>
	.results {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	/* Summary Card */
	.summary-card {
		background: linear-gradient(135deg, var(--color-primary-dark), var(--color-surface));
		border-radius: 1.5rem;
		border: 1px solid var(--color-border);
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.summary-header {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
	}

	.summary-icon-wrapper {
		width: 48px;
		height: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(255, 255, 255, 0.1);
		border-radius: 1rem;
		color: var(--color-gold);
	}

	.summary-title {
		font-family: var(--font-heading);
		font-size: 1.5rem;
		font-weight: 700;
		color: var(--color-text-primary);
		margin: 0;
	}

	.summary-stats {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.75rem;
		text-align: center;
	}

	.stat {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.25rem;
		padding: 0.75rem 0.5rem;
		background: rgba(0, 0, 0, 0.2);
		border-radius: 1rem;
	}

	.stat-icon {
		color: var(--color-text-muted);
	}

	.stat-value {
		font-family: var(--font-mono);
		font-size: 1.125rem;
		font-weight: 700;
		color: var(--color-text-primary);
		font-feature-settings: 'tnum';
	}

	.stat.highlight .stat-value {
		color: var(--color-gold);
		font-size: 1.25rem;
	}

	.stat-label {
		font-family: var(--font-body);
		font-size: 0.6875rem;
		color: var(--color-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.summary-details {
		display: flex;
		justify-content: center;
		gap: 1.5rem;
		flex-wrap: wrap;
	}

	.detail {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		font-size: 0.8125rem;
		color: var(--color-text-secondary);
	}

	.detail strong {
		color: var(--color-text-primary);
	}

	/* Recommendations */
	.recommendations {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.recommendations-title {
		font-family: var(--font-heading);
		font-size: 1.125rem;
		font-weight: 700;
		color: var(--color-text-primary);
		margin: 0;
	}

	.category-section {
		background: var(--color-surface);
		border-radius: 1rem;
		border: 1px solid var(--color-border);
		overflow: hidden;
	}

	.category-header {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 1rem;
		background: var(--color-canvas-elevated);
		border-bottom: 1px solid var(--color-border);
	}

	.category-icon-wrapper {
		width: 36px;
		height: 36px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-surface-glass);
		border-radius: 0.5rem;
		color: var(--color-gold);
	}

	.category-info {
		display: flex;
		flex-direction: column;
	}

	.category-label {
		font-family: var(--font-heading);
		font-size: 0.9375rem;
		font-weight: 600;
		color: var(--color-text-primary);
	}

	.category-description {
		font-size: 0.6875rem;
		color: var(--color-text-muted);
	}

	.product-list {
		display: flex;
		flex-direction: column;
	}

	.product-item {
		display: grid;
		grid-template-columns: 1fr auto auto;
		gap: 1rem;
		padding: 0.75rem 1rem;
		border-bottom: 1px solid var(--color-border);
	}

	.product-item:last-child {
		border-bottom: none;
	}

	.product-name {
		font-family: var(--font-body);
		font-size: 0.875rem;
		color: var(--color-text-secondary);
	}

	.product-quantity {
		font-family: var(--font-mono);
		font-size: 0.8125rem;
		color: var(--color-gold);
		font-weight: 500;
		font-feature-settings: 'tnum';
	}

	.product-price {
		font-family: var(--font-mono);
		font-size: 0.875rem;
		color: var(--color-text-primary);
		font-weight: 600;
		font-feature-settings: 'tnum';
	}

	/* Distribution */
	.distribution {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.distribution-title {
		font-family: var(--font-heading);
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--color-text-primary);
		margin: 0;
	}

	.distribution-bar {
		height: 10px;
		display: flex;
		border-radius: 9999px;
		overflow: hidden;
	}

	.bar-segment {
		height: 100%;
	}

	.bar-segment.starters {
		background: var(--color-gold);
	}

	.bar-segment.staples {
		background: var(--color-text-muted);
	}

	.bar-segment.premium {
		background: var(--color-primary);
	}

	.distribution-legend {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
	}

	.legend-item {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		font-family: var(--font-body);
		font-size: 0.6875rem;
		color: var(--color-text-muted);
	}

	.dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
	}

	.dot.starters {
		background: var(--color-gold);
	}

	.dot.staples {
		background: var(--color-text-muted);
	}

	.dot.premium {
		background: var(--color-primary);
	}

	/* Actions */
	.actions {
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

	.recalculate-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding: 0.75rem;
		background: none;
		color: var(--color-text-muted);
		border: none;
		cursor: pointer;
		font-family: var(--font-body);
		font-size: 0.875rem;
		transition: color 0.15s ease;
	}

	.recalculate-btn:hover {
		color: var(--color-text-primary);
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.whatsapp-button,
		.recalculate-btn {
			transition: none;
		}
	}
</style>
