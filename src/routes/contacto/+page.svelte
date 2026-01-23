<!--
  Contact Page
  Location, hours, and contact information with WhatsApp integration.
-->
<script lang="ts">
	// WhatsApp configuration - easy to update
	const WHATSAPP_NUMBER = '524411234567';
	const BUSINESS_NAME = 'La Nutria - Cortes Selectos';
	const ADDRESS = 'Av. Principal #123, Centro, Zamora, Michoacán';

	const businessHours = [
		{ day: 'Lunes a Viernes', hours: '8:00 AM - 8:00 PM' },
		{ day: 'Sábado', hours: '8:00 AM - 8:00 PM' },
		{ day: 'Domingo', hours: '8:00 AM - 2:00 PM' }
	];

	function getWhatsAppLink(message: string = ''): string {
		const encodedMessage = encodeURIComponent(message || '¡Hola! Me gustaría más información.');
		return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
	}
</script>

<svelte:head>
	<title>Contacto y Ubicación | La Nutria - Zamora, Michoacán</title>
	<meta
		name="description"
		content="Visítanos en Zamora, Michoacán. Horarios, ubicación y contacto por WhatsApp. La Nutria - Cortes selectos para paladares exigentes."
	/>
</svelte:head>

<div class="contact-page">
	<div class="container">
		<!-- Page Header -->
		<header class="page-header">
			<h1 class="page-title">Contáctanos</h1>
			<p class="page-subtitle">
				Estamos aquí para atenderte. Visítanos o contáctanos por WhatsApp.
			</p>
		</header>

		<!-- Content Grid -->
		<div class="contact-grid">
			<!-- Map/Location Card -->
			<div class="contact-card map-card">
				<div class="card-header">
					<span class="card-icon">📍</span>
					<h2 class="card-title">Ubicación</h2>
				</div>

				<!-- Map Placeholder -->
				<div class="map-container">
					<div class="map-placeholder">
						<span class="map-icon">🗺️</span>
						<p>Mapa interactivo</p>
						<a
							href="https://maps.google.com/?q=Zamora,Michoacán"
							target="_blank"
							rel="noopener noreferrer"
							class="map-link"
						>
							Abrir en Google Maps
						</a>
					</div>
				</div>

				<div class="address">
					<p class="address-text">{ADDRESS}</p>
				</div>
			</div>

			<!-- Info Cards -->
			<div class="info-cards">
				<!-- Hours Card -->
				<div class="contact-card">
					<div class="card-header">
						<span class="card-icon">🕐</span>
						<h2 class="card-title">Horarios</h2>
					</div>
					<div class="hours-list">
						{#each businessHours as schedule}
							<div class="hours-row">
								<span class="hours-day">{schedule.day}</span>
								<span class="hours-time">{schedule.hours}</span>
							</div>
						{/each}
					</div>
				</div>

				<!-- WhatsApp Card -->
				<div class="contact-card whatsapp-card">
					<div class="card-header">
						<span class="card-icon">💬</span>
						<h2 class="card-title">WhatsApp</h2>
					</div>
					<p class="card-text">La forma más rápida de contactarnos y hacer tus pedidos.</p>
					<a
						href={getWhatsAppLink()}
						class="whatsapp-button"
						target="_blank"
						rel="noopener noreferrer"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="currentColor"
						>
							<path
								d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
							/>
						</svg>
						Enviar Mensaje
					</a>
				</div>

				<!-- Quick Actions -->
				<div class="contact-card">
					<div class="card-header">
						<span class="card-icon">⚡</span>
						<h2 class="card-title">Acciones Rápidas</h2>
					</div>
					<div class="quick-actions">
						<a
							href={getWhatsAppLink('Hola, quiero hacer un pedido')}
							class="quick-action"
							target="_blank"
							rel="noopener noreferrer"
						>
							🛒 Hacer un pedido
						</a>
						<a
							href={getWhatsAppLink('Hola, quiero saber sobre la disponibilidad de productos')}
							class="quick-action"
							target="_blank"
							rel="noopener noreferrer"
						>
							📦 Consultar disponibilidad
						</a>
						<a
							href={getWhatsAppLink('Hola, quiero información sobre precios al mayoreo')}
							class="quick-action"
							target="_blank"
							rel="noopener noreferrer"
						>
							💰 Precios al mayoreo
						</a>
						<a href="/calculadora" class="quick-action calculator"> 🔥 Calcular mi parrillada </a>
					</div>
				</div>
			</div>
		</div>

		<!-- FAQ Section -->
		<section class="faq-section">
			<h2 class="faq-title">Preguntas Frecuentes</h2>
			<div class="faq-grid">
				<div class="faq-item">
					<h3 class="faq-question">¿Hacen entregas a domicilio?</h3>
					<p class="faq-answer">
						Sí, realizamos entregas en el área de Zamora y alrededores. Contáctanos por WhatsApp
						para más detalles.
					</p>
				</div>
				<div class="faq-item">
					<h3 class="faq-question">¿Cuál es el pedido mínimo?</h3>
					<p class="faq-answer">
						No hay pedido mínimo para recoger en tienda. Para entregas a domicilio, el mínimo es de
						$500 MXN.
					</p>
				</div>
				<div class="faq-item">
					<h3 class="faq-question">¿Puedo encargar cortes especiales?</h3>
					<p class="faq-answer">
						¡Por supuesto! Podemos preparar cortes especiales según tus necesidades. Solo avísanos
						con anticipación.
					</p>
				</div>
				<div class="faq-item">
					<h3 class="faq-question">¿Aceptan tarjetas?</h3>
					<p class="faq-answer">
						Aceptamos efectivo, transferencias y próximamente tarjetas de débito/crédito.
					</p>
				</div>
			</div>
		</section>
	</div>
</div>

<style>
	.contact-page {
		padding-top: calc(var(--header-height) + var(--space-6));
		min-height: 100vh;
	}

	.container {
		max-width: var(--container-xl);
		margin: 0 auto;
		padding: 0 var(--space-4) var(--space-8);
	}

	/* Page Header */
	.page-header {
		text-align: center;
		margin-bottom: var(--space-8);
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
		margin: 0;
	}

	/* Contact Grid */
	.contact-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-5);
	}

	@media (min-width: 1024px) {
		.contact-grid {
			grid-template-columns: 1fr 1fr;
		}
	}

	/* Contact Card */
	.contact-card {
		background-color: var(--color-charcoal);
		border-radius: var(--radius-xl);
		padding: var(--space-5);
	}

	.card-header {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		margin-bottom: var(--space-4);
	}

	.card-icon {
		font-size: var(--text-2xl);
	}

	.card-title {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: var(--font-bold);
		color: var(--color-white);
		margin: 0;
	}

	.card-text {
		color: var(--color-gray-300);
		margin: 0 0 var(--space-4);
	}

	/* Map Card */
	.map-card {
		height: 100%;
	}

	.map-container {
		margin-bottom: var(--space-4);
	}

	.map-placeholder {
		aspect-ratio: 16 / 9;
		background-color: var(--color-gray-800);
		border-radius: var(--radius-lg);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
	}

	.map-icon {
		font-size: 48px;
	}

	.map-placeholder p {
		color: var(--color-gray-400);
		margin: 0;
	}

	.map-link {
		color: var(--color-primary);
		font-weight: var(--font-medium);
		text-decoration: underline;
	}

	.address-text {
		font-size: var(--text-lg);
		color: var(--color-white);
		margin: 0;
		line-height: var(--leading-relaxed);
	}

	/* Info Cards */
	.info-cards {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
	}

	/* Hours */
	.hours-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.hours-row {
		display: flex;
		justify-content: space-between;
		padding: var(--space-2) 0;
		border-bottom: 1px solid var(--color-gray-800);
	}

	.hours-row:last-child {
		border-bottom: none;
	}

	.hours-day {
		color: var(--color-gray-200);
	}

	.hours-time {
		color: var(--color-gold);
		font-weight: var(--font-medium);
	}

	/* WhatsApp Button */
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

	/* Quick Actions */
	.quick-actions {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.quick-action {
		display: block;
		padding: var(--space-3) var(--space-4);
		background-color: var(--color-gray-800);
		color: var(--color-gray-200);
		border-radius: var(--radius-md);
		text-decoration: none;
		transition:
			background-color var(--transition-fast),
			color var(--transition-fast);
	}

	.quick-action:hover {
		background-color: var(--color-gray-700);
		color: var(--color-white);
	}

	.quick-action.calculator {
		background-color: var(--color-primary);
		color: var(--color-white);
	}

	.quick-action.calculator:hover {
		background-color: var(--color-primary-dark);
	}

	/* FAQ Section */
	.faq-section {
		margin-top: var(--space-9);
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

	.faq-question {
		font-family: var(--font-display);
		font-size: var(--text-base);
		font-weight: var(--font-semibold);
		color: var(--color-white);
		margin: 0 0 var(--space-2);
	}

	.faq-answer {
		font-size: var(--text-sm);
		color: var(--color-gray-300);
		line-height: var(--leading-relaxed);
		margin: 0;
	}
</style>
