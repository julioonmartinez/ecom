<!--
  StepGuests.svelte
  First step of the calculator wizard - Guest count input.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - JetBrains Mono for numbers
  - Surface layer for cards
-->
<script lang="ts">
	import { User, Users, Baby, Minus, Plus } from 'lucide-svelte';

	interface Props {
		/** Number of men */
		men: number;
		/** Number of women */
		women: number;
		/** Number of children */
		children: number;
		/** Callback when values change */
		onChange: (field: 'men' | 'women' | 'children', value: number) => void;
	}

	let { men, women, children, onChange }: Props = $props();

	// Total guests calculation
	let totalGuests = $derived(men + women + children);

	function increment(field: 'men' | 'women' | 'children') {
		const current = field === 'men' ? men : field === 'women' ? women : children;
		onChange(field, current + 1);
	}

	function decrement(field: 'men' | 'women' | 'children') {
		const current = field === 'men' ? men : field === 'women' ? women : children;
		if (current > 0) {
			onChange(field, current - 1);
		}
	}

	// Guest types with icons
	const guestTypes = [
		{ field: 'men' as const, label: 'Hombres', description: '350g aprox. por persona', icon: User },
		{
			field: 'women' as const,
			label: 'Mujeres',
			description: '250g aprox. por persona',
			icon: Users
		},
		{
			field: 'children' as const,
			label: 'Niños',
			description: '150g aprox. por persona',
			icon: Baby
		}
	];

	function getCount(field: 'men' | 'women' | 'children'): number {
		if (field === 'men') return men;
		if (field === 'women') return women;
		return children;
	}
</script>

<div class="step-guests">
	<h2 class="step-title">¿Cuántas personas asistirán?</h2>
	<p class="step-subtitle">Indica el número de invitados para calcular la cantidad de carne</p>

	<div class="guest-inputs">
		{#each guestTypes as guest}
			{@const count = getCount(guest.field)}
			<div class="guest-input">
				<div class="guest-icon-wrapper">
					<guest.icon size={24} strokeWidth={1.5} />
				</div>
				<div class="guest-info">
					<span class="guest-label">{guest.label}</span>
					<span class="guest-description">{guest.description}</span>
				</div>
				<div class="guest-controls">
					<button
						class="control-btn"
						onclick={() => decrement(guest.field)}
						disabled={count === 0}
						aria-label="Disminuir {guest.label.toLowerCase()}"
					>
						<Minus size={18} strokeWidth={2} />
					</button>
					<span class="guest-count">{count}</span>
					<button
						class="control-btn"
						onclick={() => increment(guest.field)}
						aria-label="Aumentar {guest.label.toLowerCase()}"
					>
						<Plus size={18} strokeWidth={2} />
					</button>
				</div>
			</div>
		{/each}
	</div>

	<!-- Total -->
	<div class="total-guests">
		<span class="total-label">Total de invitados:</span>
		<span class="total-count">{totalGuests}</span>
	</div>
</div>

<style>
	.step-guests {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.step-title {
		font-family: var(--font-heading);
		font-size: 1.375rem;
		font-weight: 700;
		color: var(--color-text-primary);
		text-align: center;
		margin: 0;
		letter-spacing: -0.02em;
	}

	.step-subtitle {
		font-family: var(--font-body);
		font-size: 0.875rem;
		color: var(--color-text-secondary);
		text-align: center;
		margin: 0;
	}

	.guest-inputs {
		display: flex;
		flex-direction: column;
		gap: 0.625rem;
	}

	.guest-input {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.75rem;
		background: var(--color-canvas-elevated);
		border-radius: 1rem;
		border: 1px solid rgba(255, 255, 255, 0.05);
	}

	.guest-icon-wrapper {
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-surface-glass);
		border-radius: 0.625rem;
		color: var(--color-gold);
		flex-shrink: 0;
	}

	.guest-info {
		flex: 1;
		min-width: 0; /* Allow text to shrink */
		display: flex;
		flex-direction: column;
		gap: 0.125rem;
	}

	.guest-label {
		font-family: var(--font-heading);
		font-size: 0.9375rem;
		font-weight: 600;
		color: var(--color-text-primary);
	}

	.guest-description {
		font-family: var(--font-body);
		font-size: 0.6875rem;
		color: var(--color-text-muted);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.guest-controls {
		display: flex;
		align-items: center;
		gap: 0.25rem;
		flex-shrink: 0; /* Prevent controls from shrinking */
	}

	.control-btn {
		width: 36px;
		height: 36px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-surface);
		color: var(--color-text-primary);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 0.5rem;
		cursor: pointer;
		transition:
			background-color 0.15s ease,
			transform 0.15s ease,
			border-color 0.15s ease;
	}

	.control-btn:hover:not(:disabled) {
		background: var(--color-primary);
		border-color: var(--color-primary);
		transform: scale(1.05);
	}

	.control-btn:active:not(:disabled) {
		transform: scale(0.95);
	}

	.control-btn:disabled {
		opacity: 0.3;
		cursor: not-allowed;
	}

	.guest-count {
		font-family: var(--font-mono);
		font-size: 1.25rem;
		font-weight: 600;
		color: var(--color-text-primary);
		min-width: 32px;
		text-align: center;
		font-feature-settings: 'tnum';
	}

	.total-guests {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		padding: 1rem;
		background: var(--color-surface);
		border-radius: 1rem;
		border: 1px solid rgba(255, 255, 255, 0.05);
	}

	.total-label {
		font-family: var(--font-body);
		font-size: 0.9375rem;
		color: var(--color-text-secondary);
	}

	.total-count {
		font-family: var(--font-mono);
		font-size: 1.75rem;
		font-weight: 700;
		color: var(--color-gold);
		font-feature-settings: 'tnum';
	}

	/* Desktop: slightly larger elements */
	@media (min-width: 640px) {
		.guest-input {
			padding: 1rem;
			gap: 1rem;
		}

		.guest-icon-wrapper {
			width: 48px;
			height: 48px;
		}

		.control-btn {
			width: 40px;
			height: 40px;
		}

		.guest-count {
			font-size: 1.5rem;
			min-width: 40px;
		}

		.guest-description {
			white-space: normal;
		}
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.control-btn {
			transition: none;
		}
	}
</style>
