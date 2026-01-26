<!--
  StepPreferences.svelte
  Second step of the calculator wizard - Hunger level and cut preferences.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - Surface layer for option cards
  - Primary color for selected state
-->
<script lang="ts">
	import { Salad, UtensilsCrossed, Flame, Beef, CircleDot, Bone } from 'lucide-svelte';
	import type { HungerLevel, CutPreference } from '$lib/domain/services/GrillCalculator';

	interface Props {
		/** Selected hunger level */
		hungerLevel: HungerLevel;
		/** Selected cut preference */
		cutPreference: CutPreference;
		/** Callback when hunger level changes */
		onHungerChange: (level: HungerLevel) => void;
		/** Callback when cut preference changes */
		onCutChange: (preference: CutPreference) => void;
	}

	let { hungerLevel, cutPreference, onHungerChange, onCutChange }: Props = $props();

	const hungerOptions: {
		value: HungerLevel;
		label: string;
		icon: typeof Salad;
		description: string;
	}[] = [
		{
			value: 'low',
			label: 'Bajo',
			icon: Salad,
			description: 'Bocadillos ligeros, evento corto'
		},
		{
			value: 'medium',
			label: 'Medio',
			icon: UtensilsCrossed,
			description: 'Parrillada normal, hambre estándar'
		},
		{
			value: 'high',
			label: 'Alto',
			icon: Flame,
			description: 'Evento largo, invitados hambrientos'
		}
	];

	const cutOptions: {
		value: CutPreference;
		label: string;
		icon: typeof Beef;
		description: string;
	}[] = [
		{
			value: 'boneless',
			label: 'Sin hueso',
			icon: Beef,
			description: 'Mayor rendimiento, menos desperdicio'
		},
		{
			value: 'mixed',
			label: 'Mixto',
			icon: CircleDot,
			description: 'Variedad de cortes con y sin hueso'
		},
		{
			value: 'bone-in',
			label: 'Con hueso',
			icon: Bone,
			description: 'Más sabor, requiere más cantidad'
		}
	];
</script>

<div class="step-preferences">
	<!-- Hunger Level -->
	<div class="preference-section">
		<h2 class="section-title">¿Qué tanta hambre tendrán?</h2>
		<p class="section-subtitle">Esto afecta la cantidad total de carne por persona</p>

		<div class="options-grid">
			{#each hungerOptions as option}
				<button
					class="option-card"
					class:selected={hungerLevel === option.value}
					onclick={() => onHungerChange(option.value)}
				>
					<div class="option-icon-wrapper" class:selected={hungerLevel === option.value}>
						<option.icon size={28} strokeWidth={1.5} />
					</div>
					<span class="option-label">{option.label}</span>
					<span class="option-description">{option.description}</span>
				</button>
			{/each}
		</div>
	</div>

	<!-- Cut Preference -->
	<div class="preference-section">
		<h2 class="section-title">¿Qué tipo de cortes prefieres?</h2>
		<p class="section-subtitle">Los cortes con hueso requieren un 30% más de peso</p>

		<div class="options-grid">
			{#each cutOptions as option}
				<button
					class="option-card"
					class:selected={cutPreference === option.value}
					onclick={() => onCutChange(option.value)}
				>
					<div class="option-icon-wrapper" class:selected={cutPreference === option.value}>
						<option.icon size={28} strokeWidth={1.5} />
					</div>
					<span class="option-label">{option.label}</span>
					<span class="option-description">{option.description}</span>
				</button>
			{/each}
		</div>
	</div>
</div>

<style>
	.step-preferences {
		display: flex;
		flex-direction: column;
		gap: var(--space-xl);
	}

	.preference-section {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.section-title {
		font-family: var(--font-heading);
		font-size: 1.25rem;
		font-weight: 700;
		color: var(--color-text-primary);
		text-align: center;
		margin: 0;
		letter-spacing: -0.02em;
	}

	.section-subtitle {
		font-family: var(--font-body);
		font-size: 0.875rem;
		color: var(--color-text-muted);
		text-align: center;
		margin: 0;
	}

	.options-grid {
		display: grid;
		grid-template-columns: repeat(1, 1fr);
		gap: var(--space-sm);
	}

	@media (min-width: 640px) {
		.options-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	.option-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-sm);
		padding: var(--space-md);
		background: var(--color-canvas-elevated);
		border: 2px solid rgba(255, 255, 255, 0.06);
		border-radius: 1.25rem;
		cursor: pointer;
		transition:
			border-color 0.2s ease,
			background-color 0.2s ease,
			transform 0.15s ease;
	}

	.option-card:hover {
		border-color: rgba(255, 255, 255, 0.15);
		transform: translateY(-2px);
	}

	.option-card.selected {
		border-color: var(--color-primary);
		background: rgba(180, 2, 12, 0.08);
	}

	.option-icon-wrapper {
		width: 56px;
		height: 56px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-surface-glass);
		border-radius: 1rem;
		color: var(--color-text-secondary);
		transition:
			background-color 0.2s ease,
			color 0.2s ease;
	}

	.option-icon-wrapper.selected {
		background: var(--color-primary);
		color: white;
	}

	.option-label {
		font-family: var(--font-heading);
		font-size: 1.0625rem;
		font-weight: 600;
		color: var(--color-text-primary);
	}

	.option-card.selected .option-label {
		color: var(--color-primary);
	}

	.option-description {
		font-family: var(--font-body);
		font-size: 0.75rem;
		color: var(--color-text-muted);
		text-align: center;
		line-height: 1.5;
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.option-card,
		.option-icon-wrapper {
			transition: none;
		}
	}
</style>
