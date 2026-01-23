<!--
  StepGuests.svelte
  First step of the calculator wizard - Guest count input.
-->
<script lang="ts">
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
</script>

<div class="step-guests">
	<h2 class="step-title">¿Cuántas personas asistirán?</h2>
	<p class="step-subtitle">Indica el número de invitados para calcular la cantidad de carne</p>

	<div class="guest-inputs">
		<!-- Men -->
		<div class="guest-input">
			<div class="guest-icon">👨</div>
			<div class="guest-info">
				<span class="guest-label">Hombres</span>
				<span class="guest-description">350g aprox. por persona</span>
			</div>
			<div class="guest-controls">
				<button
					class="control-btn"
					onclick={() => decrement('men')}
					disabled={men === 0}
					aria-label="Disminuir hombres"
				>
					−
				</button>
				<span class="guest-count">{men}</span>
				<button class="control-btn" onclick={() => increment('men')} aria-label="Aumentar hombres">
					+
				</button>
			</div>
		</div>

		<!-- Women -->
		<div class="guest-input">
			<div class="guest-icon">👩</div>
			<div class="guest-info">
				<span class="guest-label">Mujeres</span>
				<span class="guest-description">250g aprox. por persona</span>
			</div>
			<div class="guest-controls">
				<button
					class="control-btn"
					onclick={() => decrement('women')}
					disabled={women === 0}
					aria-label="Disminuir mujeres"
				>
					−
				</button>
				<span class="guest-count">{women}</span>
				<button
					class="control-btn"
					onclick={() => increment('women')}
					aria-label="Aumentar mujeres"
				>
					+
				</button>
			</div>
		</div>

		<!-- Children -->
		<div class="guest-input">
			<div class="guest-icon">👧</div>
			<div class="guest-info">
				<span class="guest-label">Niños</span>
				<span class="guest-description">150g aprox. por persona</span>
			</div>
			<div class="guest-controls">
				<button
					class="control-btn"
					onclick={() => decrement('children')}
					disabled={children === 0}
					aria-label="Disminuir niños"
				>
					−
				</button>
				<span class="guest-count">{children}</span>
				<button
					class="control-btn"
					onclick={() => increment('children')}
					aria-label="Aumentar niños"
				>
					+
				</button>
			</div>
		</div>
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
		gap: var(--space-6);
	}

	.step-title {
		font-family: var(--font-display);
		font-size: var(--text-2xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		text-align: center;
		margin: 0;
	}

	.step-subtitle {
		font-size: var(--text-base);
		color: var(--color-gray-300);
		text-align: center;
		margin: 0;
	}

	.guest-inputs {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.guest-input {
		display: flex;
		align-items: center;
		gap: var(--space-4);
		padding: var(--space-4);
		background-color: var(--color-charcoal);
		border-radius: var(--radius-xl);
	}

	.guest-icon {
		font-size: 40px;
		flex-shrink: 0;
	}

	.guest-info {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
	}

	.guest-label {
		font-family: var(--font-display);
		font-size: var(--text-lg);
		font-weight: var(--font-semibold);
		color: var(--color-white);
	}

	.guest-description {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
	}

	.guest-controls {
		display: flex;
		align-items: center;
		gap: var(--space-3);
	}

	.control-btn {
		width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: var(--color-gray-800);
		color: var(--color-white);
		border: 1px solid var(--color-gray-700);
		border-radius: var(--radius-md);
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		cursor: pointer;
		transition: background-color var(--transition-fast);
	}

	.control-btn:hover:not(:disabled) {
		background-color: var(--color-primary);
		border-color: var(--color-primary);
	}

	.control-btn:disabled {
		opacity: 0.4;
		cursor: not-allowed;
	}

	.guest-count {
		font-family: var(--font-display);
		font-size: var(--text-2xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		min-width: 48px;
		text-align: center;
	}

	.total-guests {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-3);
		padding: var(--space-4);
		background-color: var(--color-gray-800);
		border-radius: var(--radius-lg);
	}

	.total-label {
		font-size: var(--text-lg);
		color: var(--color-gray-300);
	}

	.total-count {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-bold);
		color: var(--color-gold);
	}
</style>
