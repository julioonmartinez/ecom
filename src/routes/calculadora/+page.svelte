<!--
  Calculator Page
  Multi-step wizard for calculating meat quantities for BBQ events.
-->
<script lang="ts">
	import StepGuests from '$lib/presentation/components/calculator/StepGuests.svelte';
	import StepPreferences from '$lib/presentation/components/calculator/StepPreferences.svelte';
	import CalculatorResults from '$lib/presentation/components/calculator/CalculatorResults.svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';
	import { executeCalculateGrill } from '$lib/application/useCases/CalculateGrillUseCase';
	import type {
		HungerLevel,
		CutPreference,
		GrillOutput
	} from '$lib/domain/services/GrillCalculator';

	// Wizard state
	let currentStep = $state(1);
	const totalSteps = 3;

	// Form data
	let men = $state(4);
	let women = $state(4);
	let children = $state(2);
	let hungerLevel = $state<HungerLevel>('medium');
	let cutPreference = $state<CutPreference>('mixed');

	// Results
	let results = $state<GrillOutput | null>(null);

	// Total guests for validation
	let totalGuests = $derived(men + women + children);

	// Can proceed to next step?
	let canProceed = $derived.by(() => {
		switch (currentStep) {
			case 1:
				return totalGuests > 0;
			case 2:
				return true;
			default:
				return false;
		}
	});

	// Step labels
	const stepLabels = ['Invitados', 'Preferencias', 'Resultados'];

	function nextStep() {
		if (currentStep === 2) {
			// Calculate results
			results = executeCalculateGrill({
				men,
				women,
				children,
				hungerLevel,
				cutPreference
			});
		}
		if (currentStep < totalSteps) {
			currentStep++;
		}
	}

	function prevStep() {
		if (currentStep > 1) {
			currentStep--;
		}
	}

	function recalculate() {
		currentStep = 1;
		results = null;
	}

	function handleGuestChange(field: 'men' | 'women' | 'children', value: number) {
		if (field === 'men') men = value;
		else if (field === 'women') women = value;
		else children = value;
	}

	function handleAddAllToCart() {
		// TODO: Implement cart functionality
		if (results) {
			console.log('Adding all to cart:', results.recommendations);
		}
	}
</script>

<svelte:head>
	<title>Calculadora de Parrillada | La Nutria</title>
	<meta
		name="description"
		content="Calcula cuánta carne necesitas para tu parrillada. Herramienta gratuita de La Nutria - Cortes Selectos en Zamora."
	/>
</svelte:head>

<div class="calculator-page">
	<div class="container">
		<!-- Header -->
		<header class="page-header">
			<span class="header-icon">🔥</span>
			<h1 class="page-title">Calculadora de Parrillada</h1>
			<p class="page-subtitle">Descubre exactamente cuánta carne necesitas para tu evento</p>
		</header>

		<!-- Progress Steps -->
		<div class="progress-container">
			<div class="progress-steps">
				{#each stepLabels as label, index}
					<div
						class="progress-step"
						class:active={currentStep === index + 1}
						class:completed={currentStep > index + 1}
					>
						<div class="step-number">
							{#if currentStep > index + 1}
								✓
							{:else}
								{index + 1}
							{/if}
						</div>
						<span class="step-label">{label}</span>
					</div>
					{#if index < stepLabels.length - 1}
						<div class="step-connector" class:completed={currentStep > index + 1}></div>
					{/if}
				{/each}
			</div>
		</div>

		<!-- Step Content -->
		<div class="step-content">
			{#if currentStep === 1}
				<StepGuests {men} {women} {children} onChange={handleGuestChange} />
			{:else if currentStep === 2}
				<StepPreferences
					{hungerLevel}
					{cutPreference}
					onHungerChange={(level) => (hungerLevel = level)}
					onCutChange={(pref) => (cutPreference = pref)}
				/>
			{:else if currentStep === 3 && results}
				<CalculatorResults
					{results}
					onAddAllToCart={handleAddAllToCart}
					onRecalculate={recalculate}
				/>
			{/if}
		</div>

		<!-- Navigation -->
		{#if currentStep < 3}
			<div class="navigation">
				{#if currentStep > 1}
					<Button variant="ghost" size="lg" onclick={prevStep}>← Anterior</Button>
				{:else}
					<div></div>
				{/if}

				<Button variant="primary" size="lg" disabled={!canProceed} onclick={nextStep}>
					{currentStep === 2 ? '🔥 Calcular' : 'Siguiente →'}
				</Button>
			</div>
		{/if}
	</div>
</div>

<style>
	.calculator-page {
		padding-top: calc(var(--header-height) + var(--space-6));
		min-height: 100vh;
		background: linear-gradient(180deg, var(--color-black) 0%, var(--color-charcoal) 100%);
	}

	.container {
		max-width: 700px;
		margin: 0 auto;
		padding: 0 var(--space-4) var(--space-8);
	}

	/* Header */
	.page-header {
		text-align: center;
		margin-bottom: var(--space-8);
	}

	.header-icon {
		font-size: 64px;
		display: block;
		margin-bottom: var(--space-3);
	}

	.page-title {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0 0 var(--space-2);
	}

	@media (min-width: 768px) {
		.page-title {
			font-size: var(--text-4xl);
		}
	}

	.page-subtitle {
		font-size: var(--text-lg);
		color: var(--color-gray-300);
		margin: 0;
	}

	/* Progress Steps */
	.progress-container {
		margin-bottom: var(--space-8);
		overflow-x: auto;
		padding: var(--space-2) 0;
	}

	.progress-steps {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		min-width: max-content;
	}

	.progress-step {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-2);
	}

	.step-number {
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: var(--color-gray-800);
		color: var(--color-gray-400);
		border: 2px solid var(--color-gray-700);
		border-radius: 50%;
		font-family: var(--font-display);
		font-weight: var(--font-bold);
		font-size: var(--text-base);
		transition: all var(--transition-fast);
	}

	.progress-step.active .step-number {
		background-color: var(--color-primary);
		color: var(--color-white);
		border-color: var(--color-primary);
	}

	.progress-step.completed .step-number {
		background-color: var(--color-gold);
		color: var(--color-black);
		border-color: var(--color-gold);
	}

	.step-label {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
		font-weight: var(--font-medium);
	}

	.progress-step.active .step-label,
	.progress-step.completed .step-label {
		color: var(--color-white);
	}

	.step-connector {
		width: 60px;
		height: 2px;
		background-color: var(--color-gray-700);
		margin-bottom: 28px;
		transition: background-color var(--transition-fast);
	}

	.step-connector.completed {
		background-color: var(--color-gold);
	}

	/* Step Content */
	.step-content {
		min-height: 400px;
	}

	/* Navigation */
	.navigation {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-top: var(--space-8);
		padding-top: var(--space-6);
		border-top: 1px solid var(--color-gray-800);
	}
</style>
