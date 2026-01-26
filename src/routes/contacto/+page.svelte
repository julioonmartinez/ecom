<!--
  Contact Page
  Location, hours, and contact information with WhatsApp integration.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - Surface layer for cards
  - Bento Grid layout
-->
<script lang="ts">
	import {
		MapPin,
		Clock,
		MessageCircle,
		Zap,
		ShoppingCart,
		Package,
		Coins,
		Flame,
		Map,
		ExternalLink
	} from 'lucide-svelte';

	// WhatsApp configuration - easy to update
	const WHATSAPP_NUMBER = '523513470978';
	const BUSINESS_NAME = 'La Nutria - Cortes Selectos';
	const ADDRESS = 'Av. Principal #123, Centro, Zamora, Michoacán';

	const businessHours = [
		{ day: 'Lunes a Viernes', hours: '8:00 AM - 8:00 PM' },
		{ day: 'Sábado', hours: '8:00 AM - 8:00 PM' },
		{ day: 'Domingo', hours: '8:00 AM - 2:00 PM' }
	];

	const quickActions = [
		{
			message: 'Hola, quiero hacer un pedido',
			label: 'Hacer un pedido',
			icon: ShoppingCart,
			external: true
		},
		{
			message: 'Hola, quiero saber sobre la disponibilidad de productos',
			label: 'Consultar disponibilidad',
			icon: Package,
			external: true
		},
		{
			message: 'Hola, quiero información sobre precios al mayoreo',
			label: 'Precios al mayoreo',
			icon: Coins,
			external: true
		}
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

		<!-- Contact Bento Grid -->
		<div class="bento-grid">
			<!-- Map/Location Card (Large) -->
			<div class="bento-card bento-large">
				<div class="card-header">
					<div class="card-icon-wrapper">
						<MapPin size={20} strokeWidth={1.5} />
					</div>
					<h2 class="card-title">Ubicación</h2>
				</div>

				<!-- Map Placeholder -->
				<div class="map-container">
					<div class="map-placeholder">
						<Map size={40} strokeWidth={1} />
						<p>Mapa interactivo</p>
						<a
							href="https://maps.google.com/?q=Zamora,Michoacán"
							target="_blank"
							rel="noopener noreferrer"
							class="map-link"
						>
							<span>Abrir en Google Maps</span>
							<ExternalLink size={14} strokeWidth={2} />
						</a>
					</div>
				</div>

				<div class="address">
					<p class="address-text">{ADDRESS}</p>
				</div>
			</div>

			<!-- Hours Card -->
			<div class="bento-card">
				<div class="card-header">
					<div class="card-icon-wrapper">
						<Clock size={20} strokeWidth={1.5} />
					</div>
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
			<div class="bento-card whatsapp-card">
				<div class="card-header">
					<div class="card-icon-wrapper whatsapp">
						<MessageCircle size={20} strokeWidth={1.5} />
					</div>
					<h2 class="card-title">WhatsApp</h2>
				</div>
				<p class="card-text">La forma más rápida de contactarnos y hacer tus pedidos.</p>
				<a
					href={getWhatsAppLink()}
					class="whatsapp-button"
					target="_blank"
					rel="noopener noreferrer"
				>
					<MessageCircle size={20} strokeWidth={2} />
					<span>Enviar Mensaje</span>
				</a>
			</div>

			<!-- Quick Actions Card -->
			<div class="bento-card">
				<div class="card-header">
					<div class="card-icon-wrapper accent">
						<Zap size={20} strokeWidth={1.5} />
					</div>
					<h2 class="card-title">Acciones Rápidas</h2>
				</div>
				<div class="quick-actions">
					{#each quickActions as action}
						<a
							href={getWhatsAppLink(action.message)}
							class="quick-action"
							target="_blank"
							rel="noopener noreferrer"
						>
							<action.icon size={16} strokeWidth={2} />
							<span>{action.label}</span>
						</a>
					{/each}
					<a href="/calculadora" class="quick-action calculator">
						<Flame size={16} strokeWidth={2} />
						<span>Calcular mi parrillada</span>
					</a>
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
		padding-top: calc(var(--header-height) + 1.5rem);
		padding-bottom: 6rem;
		min-height: 100vh;
		background: var(--color-canvas);
	}

	.container {
		max-width: 1280px;
		margin: 0 auto;
		padding: 0 1.5rem;
	}

	/* Page Header */
	.page-header {
		text-align: center;
		margin-bottom: 2.5rem;
	}

	.page-title {
		font-family: var(--font-heading);
		font-size: clamp(1.75rem, 5vw, 2.5rem);
		font-weight: 700;
		color: var(--color-text-primary);
		margin: 0 0 0.5rem;
		letter-spacing: -0.02em;
	}

	.page-subtitle {
		font-family: var(--font-body);
		font-size: 1rem;
		color: var(--color-text-secondary);
		margin: 0;
	}

	/* Bento Grid */
	.bento-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
	}

	@media (min-width: 768px) {
		.bento-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.bento-grid {
			grid-template-columns: repeat(2, 1fr);
		}

		.bento-large {
			grid-row: span 2;
		}
	}

	/* Bento Card */
	.bento-card {
		background: var(--color-surface);
		border-radius: 1.5rem;
		border: 1px solid var(--color-border);
		padding: 1.5rem;
	}

	.card-header {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 1rem;
	}

	.card-icon-wrapper {
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-surface-glass);
		border-radius: 0.75rem;
		color: var(--color-gold);
	}

	.card-icon-wrapper.whatsapp {
		background: rgba(37, 211, 102, 0.15);
		color: #25d366;
	}

	.card-icon-wrapper.accent {
		background: rgba(180, 2, 12, 0.15);
		color: var(--color-primary);
	}

	.card-title {
		font-family: var(--font-heading);
		font-size: 1.125rem;
		font-weight: 700;
		color: var(--color-text-primary);
		margin: 0;
	}

	.card-text {
		font-family: var(--font-body);
		font-size: 0.9375rem;
		color: var(--color-text-secondary);
		margin: 0 0 1rem;
		line-height: 1.5;
	}

	/* Map Card */
	.map-container {
		margin-bottom: 1rem;
	}

	.map-placeholder {
		aspect-ratio: 16 / 10;
		background: var(--color-canvas-elevated);
		border-radius: 1rem;
		border: 1px solid var(--color-border);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		color: var(--color-text-muted);
	}

	.map-placeholder p {
		font-size: 0.875rem;
		margin: 0;
	}

	.map-link {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		color: var(--color-primary);
		font-weight: 500;
		font-size: 0.875rem;
		text-decoration: none;
		transition: color 0.15s ease;
	}

	.map-link:hover {
		color: var(--color-primary-light);
	}

	.address-text {
		font-family: var(--font-body);
		font-size: 1rem;
		color: var(--color-text-primary);
		margin: 0;
		line-height: 1.6;
	}

	/* Hours */
	.hours-list {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.hours-row {
		display: flex;
		justify-content: space-between;
		padding: 0.625rem 0;
		border-bottom: 1px solid var(--color-border);
	}

	.hours-row:last-child {
		border-bottom: none;
	}

	.hours-day {
		font-family: var(--font-body);
		font-size: 0.9375rem;
		color: var(--color-text-secondary);
	}

	.hours-time {
		font-family: var(--font-mono);
		font-size: 0.875rem;
		color: var(--color-gold);
		font-weight: 500;
		font-feature-settings: 'tnum';
	}

	/* WhatsApp Button */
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
		transform: scale(1.03);
		box-shadow: 0 10px 30px rgba(37, 211, 102, 0.3);
	}

	/* Quick Actions */
	.quick-actions {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.quick-action {
		display: flex;
		align-items: center;
		gap: 0.625rem;
		padding: 0.75rem 1rem;
		background: var(--color-canvas-elevated);
		color: var(--color-text-secondary);
		border-radius: 0.75rem;
		border: 1px solid var(--color-border);
		text-decoration: none;
		font-family: var(--font-body);
		font-size: 0.875rem;
		font-weight: 500;
		transition:
			background-color 0.15s ease,
			color 0.15s ease,
			transform 0.15s ease;
	}

	.quick-action:hover {
		background: var(--color-surface-hover);
		color: var(--color-text-primary);
		transform: translateX(4px);
	}

	.quick-action.calculator {
		background: var(--color-primary);
		color: white;
		border-color: var(--color-primary);
	}

	.quick-action.calculator:hover {
		background: var(--color-primary-dark);
		transform: scale(1.02);
	}

	/* FAQ Section */
	.faq-section {
		margin-top: 4rem;
		padding-top: 3rem;
		border-top: 1px solid var(--color-border);
	}

	.faq-title {
		font-family: var(--font-heading);
		font-size: 1.5rem;
		font-weight: 700;
		color: var(--color-text-primary);
		text-align: center;
		margin: 0 0 2rem;
		letter-spacing: -0.02em;
	}

	.faq-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
	}

	@media (min-width: 768px) {
		.faq-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	.faq-item {
		padding: 1.25rem;
		background: var(--color-surface);
		border-radius: 1rem;
		border: 1px solid var(--color-border);
	}

	.faq-question {
		font-family: var(--font-heading);
		font-size: 0.9375rem;
		font-weight: 600;
		color: var(--color-text-primary);
		margin: 0 0 0.5rem;
	}

	.faq-answer {
		font-family: var(--font-body);
		font-size: 0.8125rem;
		color: var(--color-text-secondary);
		line-height: 1.6;
		margin: 0;
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.whatsapp-button,
		.quick-action {
			transition: none;
		}
	}
</style>
