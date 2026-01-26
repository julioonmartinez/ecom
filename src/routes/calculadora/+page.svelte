<!--
  Calculator Page
  Multi-step wizard for calculating meat quantities for BBQ events.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - 60-30-10 color ratio
  - Outfit for headings, JetBrains Mono for numbers
  - Glassmorphism effects
-->
<script lang="ts">
	import StepGuests from '$lib/presentation/components/calculator/StepGuests.svelte';
	import StepPreferences from '$lib/presentation/components/calculator/StepPreferences.svelte';
	import CalculatorResults from '$lib/presentation/components/calculator/CalculatorResults.svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';
	import { executeCalculateGrill } from '$lib/application/useCases/CalculateGrillUseCase';
	import { Flame, Check, ChevronLeft, ChevronRight } from 'lucide-svelte';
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
			<div class="header-icon-wrapper">
				<Flame size={36} strokeWidth={1.5} />
			</div>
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
								<Check size={18} strokeWidth={3} />
							{:else}
								<span class="step-digit">{index + 1}</span>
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

		<!-- Step Content Card -->
		<div class="step-content-card">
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
						<Button variant="ghost" size="lg" onclick={prevStep}>
							<ChevronLeft size={20} strokeWidth={2} />
							<span>Anterior</span>
						</Button>
					{:else}
						<div></div>
					{/if}

					<Button variant="primary" size="lg" disabled={!canProceed} onclick={nextStep}>
						{#if currentStep === 2}
							<Flame size={20} strokeWidth={2} />
							<span>Calcular</span>
						{:else}
							<span>Siguiente</span>
							<ChevronRight size={20} strokeWidth={2} />
						{/if}
					</Button>
				</div>
			{/if}
		</div>
	</div>
</div>

<style>
	.calculator-page {
		padding-top: calc(var(--header-height, 72px) + 2rem);
		padding-bottom: 6rem;
		min-height: 100vh;
		background: linear-gradient(
			180deg,
			var(--color-canvas, #0f0f0f) 0%,
			var(--color-canvas-elevated, #141414) 100%
		);
	}

	.container {
		max-width: 700px;
		margin: 0 auto;
		padding: 0 1.5rem;
	}

	/* Header */
	.page-header {
		text-align: center;
		margin-bottom: 2.5rem;
	}

	.header-icon-wrapper {
		width: 72px;
		height: 72px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 1rem;
		background: linear-gradient(135deg, var(--color-primary, #c41e3a) 0%, #991b2e 100%);
		border-radius: 1.25rem;
		color: white;
	}

	.page-title {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: clamp(1.75rem, 5vw, 2.25rem);
		font-weight: 700;
		color: var(--color-text-primary, #f5f5f5);
		margin: 0 0 0.5rem;
		letter-spacing: -0.02em;
	}

	.page-subtitle {
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: 1rem;
		color: var(--color-text-secondary, #9ca3af);
		margin: 0;
		line-height: 1.5;
	}

	/* Progress Steps */
	.progress-container {
		margin-bottom: 2rem;
		overflow-x: auto;
		padding: 0.5rem 0;
	}

	.progress-steps {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		min-width: max-content;
	}

	.progress-step {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
	}

	.step-number {
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-surface, #1f2937);
		color: var(--color-text-muted, #6b7280);
		border: 2px solid rgba(255, 255, 255, 0.1);
		border-radius: 50%;
		transition: all 0.2s ease;
	}

	.step-digit {
		font-family: var(--font-mono, 'JetBrains Mono', monospace);
		font-weight: 600;
		font-size: 0.9375rem;
	}

	.progress-step.active .step-number {
		background: var(--color-primary, #c41e3a);
		color: white;
		border-color: var(--color-primary, #c41e3a);
		box-shadow: 0 0 20px rgba(196, 30, 58, 0.4);
	}

	.progress-step.completed .step-number {
		background: var(--color-gold, #d4a574);
		color: var(--color-canvas, #0f0f0f);
		border-color: var(--color-gold, #d4a574);
	}

	.step-label {
		font-family: var(--font-body, 'Inter', sans-serif);
		font-size: 0.8125rem;
		color: var(--color-text-muted, #6b7280);
		font-weight: 500;
	}

	.progress-step.active .step-label,
	.progress-step.completed .step-label {
		color: var(--color-text-primary, #f5f5f5);
	}

	.step-connector {
		width: 50px;
		height: 2px;
		background: rgba(255, 255, 255, 0.1);
		margin-bottom: 28px;
		transition: background-color 0.2s ease;
	}

	.step-connector.completed {
		background: var(--color-gold, #d4a574);
	}

	/* Step Content Card */
	.step-content-card {
		background: var(--color-surface, #1f2937);
		border-radius: 1.5rem;
		border: 1px solid rgba(255, 255, 255, 0.05);
		overflow: hidden;
	}

	.step-content {
		padding: 2rem 1.5rem;
		min-height: 320px;
	}

	@media (min-width: 640px) {
		.step-content {
			padding: 2.5rem 2rem;
		}
	}

	/* Navigation */
	.navigation {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1.25rem 1.5rem;
		background: rgba(0, 0, 0, 0.2);
		border-top: 1px solid rgba(255, 255, 255, 0.05);
	}

	@media (min-width: 640px) {
		.navigation {
			padding: 1.25rem 2rem;
		}
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.step-number,
		.step-connector {
			transition: none;
		}
	}
</style>
