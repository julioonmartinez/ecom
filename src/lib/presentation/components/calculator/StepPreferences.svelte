<!--
  StepPreferences.svelte
  Second step of the calculator wizard - Hunger level and cut preferences.
-->
<script lang="ts">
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

	const hungerOptions: { value: HungerLevel; label: string; icon: string; description: string }[] =
		[
			{
				value: 'low',
				label: 'Bajo',
				icon: '🥗',
				description: 'Bocadillos ligeros, evento corto'
			},
			{
				value: 'medium',
				label: 'Medio',
				icon: '🍽️',
				description: 'Parrillada normal, hambre estándar'
			},
			{
				value: 'high',
				label: 'Alto',
				icon: '🔥',
				description: 'Evento largo, invitados hambrientos'
			}
		];

	const cutOptions: { value: CutPreference; label: string; icon: string; description: string }[] = [
		{
			value: 'boneless',
			label: 'Sin hueso',
			icon: '🥩',
			description: 'Mayor rendimiento, menos desperdicio'
		},
		{
			value: 'mixed',
			label: 'Mixto',
			icon: '🍖',
			description: 'Variedad de cortes con y sin hueso'
		},
		{
			value: 'bone-in',
			label: 'Con hueso',
			icon: '🦴',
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
					<span class="option-icon">{option.icon}</span>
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
					<span class="option-icon">{option.icon}</span>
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
		gap: var(--space-8);
	}

	.preference-section {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.section-title {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		text-align: center;
		margin: 0;
	}

	.section-subtitle {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
		text-align: center;
		margin: 0;
	}

	.options-grid {
		display: grid;
		grid-template-columns: repeat(1, 1fr);
		gap: var(--space-3);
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
		gap: var(--space-2);
		padding: var(--space-4);
		background-color: var(--color-charcoal);
		border: 2px solid var(--color-gray-800);
		border-radius: var(--radius-xl);
		cursor: pointer;
		transition:
			border-color var(--transition-fast),
			background-color var(--transition-fast),
			transform var(--transition-fast);
	}

	.option-card:hover {
		border-color: var(--color-gray-600);
		transform: translateY(-2px);
	}

	.option-card.selected {
		border-color: var(--color-primary);
		background-color: rgba(180, 2, 12, 0.1);
	}

	.option-icon {
		font-size: 36px;
	}

	.option-label {
		font-family: var(--font-display);
		font-size: var(--text-lg);
		font-weight: var(--font-bold);
		color: var(--color-white);
	}

	.option-description {
		font-size: var(--text-xs);
		color: var(--color-gray-400);
		text-align: center;
		line-height: var(--leading-relaxed);
	}

	.option-card.selected .option-label {
		color: var(--color-primary);
	}
</style>
