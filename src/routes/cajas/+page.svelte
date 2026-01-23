<!--
  Meat Boxes Page
  Subscription boxes landing page.
-->
<script lang="ts">
	import { meatBoxes, calculateSavings, getFrequencyLabel } from '$lib/data/meatBoxes';
	import Image from '$lib/presentation/components/common/Image.svelte';
	import Button from '$lib/presentation/components/common/Button.svelte';

	const WHATSAPP_NUMBER = '524411234567';

	function getWhatsAppLink(boxName: string): string {
		const message = encodeURIComponent(
			`¡Hola! Me interesa suscribirme a la ${boxName}. ¿Me pueden dar más información?`
		);
		return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
	}
</script>

<svelte:head>
	<title>Cajas de Carne - Suscripciones | La Nutria</title>
	<meta
		name="description"
		content="Suscríbete a nuestras cajas de carne y recibe cortes selectos cada semana. Ahorra hasta 20% con las suscripciones de La Nutria."
	/>
</svelte:head>

<div class="boxes-page">
	<div class="container">
		<!-- Hero -->
		<header class="page-header">
			<span class="header-badge">📦 Suscripciones</span>
			<h1 class="page-title">Cajas de Carne</h1>
			<p class="page-subtitle">
				Recibe los mejores cortes en tu puerta. Sin filas, sin preocupaciones, siempre fresco.
			</p>
		</header>

		<!-- Benefits -->
		<div class="benefits-bar">
			<div class="benefit">
				<span class="benefit-icon">💰</span>
				<span class="benefit-text">Hasta 20% de ahorro</span>
			</div>
			<div class="benefit">
				<span class="benefit-icon">🚚</span>
				<span class="benefit-text">Entrega a domicilio</span>
			</div>
			<div class="benefit">
				<span class="benefit-icon">⏸️</span>
				<span class="benefit-text">Cancela cuando quieras</span>
			</div>
		</div>

		<!-- Boxes Grid -->
		<div class="boxes-grid">
			{#each meatBoxes as box (box.id)}
				<article class="box-card" class:featured={box.featured}>
					{#if box.featured}
						<span class="featured-badge">⭐ Popular</span>
					{/if}

					<div class="box-image">
						<Image src={box.image} alt={box.name} aspectRatio="16 / 9" />
					</div>

					<div class="box-content">
						<div class="box-header">
							<span class="box-frequency">{getFrequencyLabel(box.frequency)}</span>
							<span class="box-servings">👥 {box.servings} personas</span>
						</div>

						<h2 class="box-name">{box.name}</h2>
						<p class="box-description">{box.description}</p>

						<!-- Contents -->
						<div class="box-contents">
							<h3 class="contents-title">Contenido:</h3>
							<ul class="contents-list">
								{#each box.contents as item}
									<li>
										<span class="content-name">{item.name}</span>
										<span class="content-qty">{item.quantity}</span>
									</li>
								{/each}
							</ul>
						</div>

						<!-- Price -->
						<div class="box-pricing">
							<div class="price-info">
								<span class="current-price">${box.price}</span>
								<span class="original-price">${box.originalPrice}</span>
								<span class="savings-badge">-{calculateSavings(box)}%</span>
							</div>
							<span class="price-period">/{getFrequencyLabel(box.frequency).toLowerCase()}</span>
						</div>

						<!-- Benefits -->
						<ul class="box-benefits">
							{#each box.benefits as benefit}
								<li>✓ {benefit}</li>
							{/each}
						</ul>

						<!-- CTA -->
						<a
							href={getWhatsAppLink(box.name)}
							class="subscribe-btn"
							target="_blank"
							rel="noopener noreferrer"
						>
							Suscribirme
						</a>
					</div>
				</article>
			{/each}
		</div>

		<!-- FAQ Section -->
		<section class="faq-section">
			<h2 class="faq-title">Preguntas Frecuentes</h2>
			<div class="faq-grid">
				<div class="faq-item">
					<h3>¿Cómo funciona la suscripción?</h3>
					<p>
						Elige tu caja, selecciona la frecuencia y nosotros nos encargamos del resto. Recibirás
						tu caja en la fecha acordada.
					</p>
				</div>
				<div class="faq-item">
					<h3>¿Puedo modificar el contenido?</h3>
					<p>
						¡Sí! Puedes personalizar tu caja avisando con 48 horas de anticipación a tu próxima
						entrega.
					</p>
				</div>
				<div class="faq-item">
					<h3>¿Hay compromiso mínimo?</h3>
					<p>
						No hay mínimo. Puedes pausar o cancelar en cualquier momento sin penalización alguna.
					</p>
				</div>
				<div class="faq-item">
					<h3>¿Cuál es el área de entrega?</h3>
					<p>
						Entregamos en Zamora y municipios cercanos. Consulta si llegamos a tu zona por WhatsApp.
					</p>
				</div>
			</div>
		</section>
	</div>
</div>

<style>
	.boxes-page {
		padding-top: calc(var(--header-height) + var(--space-6));
		min-height: 100vh;
	}

	.container {
		max-width: var(--container-xl);
		margin: 0 auto;
		padding: 0 var(--space-4) var(--space-8);
	}

	/* Header */
	.page-header {
		text-align: center;
		margin-bottom: var(--space-8);
	}

	.header-badge {
		display: inline-block;
		padding: var(--space-2) var(--space-4);
		background-color: var(--color-gold);
		color: var(--color-black);
		font-family: var(--font-display);
		font-size: var(--text-sm);
		font-weight: var(--font-bold);
		border-radius: var(--radius-full);
		margin-bottom: var(--space-4);
	}

	.page-title {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0 0 var(--space-3);
	}

	@media (min-width: 768px) {
		.page-title {
			font-size: var(--text-4xl);
		}
	}

	.page-subtitle {
		font-size: var(--text-lg);
		color: var(--color-gray-300);
		max-width: 600px;
		margin: 0 auto;
	}

	/* Benefits Bar */
	.benefits-bar {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-5);
		padding: var(--space-5);
		background-color: var(--color-charcoal);
		border-radius: var(--radius-xl);
		margin-bottom: var(--space-8);
	}

	.benefit {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}

	.benefit-icon {
		font-size: var(--text-xl);
	}

	.benefit-text {
		font-size: var(--text-sm);
		color: var(--color-gray-200);
		font-weight: var(--font-medium);
	}

	/* Boxes Grid */
	.boxes-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-6);
		margin-bottom: var(--space-9);
	}

	@media (min-width: 768px) {
		.boxes-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	/* Box Card */
	.box-card {
		position: relative;
		background-color: var(--color-charcoal);
		border-radius: var(--radius-2xl);
		overflow: hidden;
		border: 2px solid transparent;
		transition: border-color var(--transition-fast);
	}

	.box-card.featured {
		border-color: var(--color-gold);
	}

	.featured-badge {
		position: absolute;
		top: var(--space-3);
		right: var(--space-3);
		padding: var(--space-1) var(--space-3);
		background-color: var(--color-gold);
		color: var(--color-black);
		font-size: var(--text-xs);
		font-weight: var(--font-bold);
		border-radius: var(--radius-full);
		z-index: 1;
	}

	.box-content {
		padding: var(--space-5);
	}

	.box-header {
		display: flex;
		justify-content: space-between;
		margin-bottom: var(--space-3);
	}

	.box-frequency {
		font-size: var(--text-sm);
		color: var(--color-primary);
		font-weight: var(--font-semibold);
		text-transform: uppercase;
	}

	.box-servings {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
	}

	.box-name {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0 0 var(--space-2);
	}

	.box-description {
		font-size: var(--text-sm);
		color: var(--color-gray-300);
		line-height: var(--leading-relaxed);
		margin: 0 0 var(--space-4);
	}

	/* Contents */
	.box-contents {
		padding: var(--space-3);
		background-color: var(--color-gray-800);
		border-radius: var(--radius-lg);
		margin-bottom: var(--space-4);
	}

	.contents-title {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
		margin: 0 0 var(--space-2);
	}

	.contents-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
	}

	.contents-list li {
		display: flex;
		justify-content: space-between;
		font-size: var(--text-sm);
	}

	.content-name {
		color: var(--color-gray-200);
	}

	.content-qty {
		color: var(--color-gold);
		font-weight: var(--font-medium);
	}

	/* Pricing */
	.box-pricing {
		margin-bottom: var(--space-4);
	}

	.price-info {
		display: flex;
		align-items: baseline;
		gap: var(--space-2);
	}

	.current-price {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
	}

	.original-price {
		font-size: var(--text-lg);
		color: var(--color-gray-500);
		text-decoration: line-through;
	}

	.savings-badge {
		padding: var(--space-1) var(--space-2);
		background-color: var(--color-success);
		color: var(--color-white);
		font-size: var(--text-xs);
		font-weight: var(--font-bold);
		border-radius: var(--radius-sm);
	}

	.price-period {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
	}

	/* Benefits */
	.box-benefits {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		margin-bottom: var(--space-5);
	}

	.box-benefits li {
		font-size: var(--text-sm);
		color: var(--color-gray-300);
	}

	/* CTA */
	.subscribe-btn {
		display: block;
		width: 100%;
		padding: var(--space-4);
		background-color: var(--color-primary);
		color: var(--color-white);
		font-family: var(--font-display);
		font-size: var(--text-lg);
		font-weight: var(--font-bold);
		text-align: center;
		text-decoration: none;
		border-radius: var(--radius-lg);
		transition:
			background-color var(--transition-fast),
			transform var(--transition-fast);
	}

	.subscribe-btn:hover {
		background-color: var(--color-primary-dark);
		transform: translateY(-2px);
		color: var(--color-white);
	}

	/* FAQ */
	.faq-section {
		padding-top: var(--space-8);
		border-top: 1px solid var(--color-gray-800);
	}

	.faq-title {
		font-family: var(--font-display);
		font-size: var(--text-2xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		text-align: center;
		margin: 0 0 var(--space-6);
	}

	.faq-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-4);
	}

	@media (min-width: 768px) {
		.faq-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	.faq-item {
		padding: var(--space-4);
		background-color: var(--color-charcoal);
		border-radius: var(--radius-lg);
	}

	.faq-item h3 {
		font-family: var(--font-display);
		font-size: var(--text-base);
		font-weight: var(--font-semibold);
		color: var(--color-white);
		margin: 0 0 var(--space-2);
	}

	.faq-item p {
		font-size: var(--text-sm);
		color: var(--color-gray-300);
		line-height: var(--leading-relaxed);
		margin: 0;
	}
</style>
