<!--
  Footer.svelte
  Main site footer with navigation, contact info, and social links.
  
  Design System: Dark Mode + Bento Grid Style
  - No emojis, SVG icons only (lucide-svelte)
  - Surface layer for background
-->
<script lang="ts">
	import {
		MapPin,
		MessageCircle,
		Heart,
		Beef,
		PiggyBank,
		Bird,
		Salad,
		Package
	} from 'lucide-svelte';

	// WhatsApp number - easy to update
	const WHATSAPP_NUMBER = '523513470978';
	const WHATSAPP_MESSAGE = encodeURIComponent('¡Hola! Me gustaría hacer un pedido.');

	const currentYear = new Date().getFullYear();

	const categoryLinks = [
		{ href: '/catalogo?categoria=res', label: 'Res', icon: Beef },
		{ href: '/catalogo?categoria=cerdo', label: 'Cerdo', icon: PiggyBank },
		{ href: '/catalogo?categoria=aves', label: 'Aves', icon: Bird },
		{ href: '/catalogo?categoria=complementos', label: 'Complementos', icon: Salad }
		// STANDBY: Paquetes feature - uncomment when ready
		// { href: '/catalogo?categoria=paquetes', label: 'Paquetes', icon: Package }
	];
</script>

<footer class="footer">
	<div class="footer-container">
		<!-- Brand Section -->
		<div class="footer-brand">
			<a href="/" class="logo">
				<span class="logo-text">La Nutria</span>
			</a>
			<p class="tagline">Cortes selectos para paladares exigentes</p>
			<p class="location">
				<MapPin size={14} strokeWidth={2} />
				<span>Zamora, Michoacán</span>
			</p>
		</div>

		<!-- Navigation Links -->
		<nav class="footer-nav" aria-label="Enlaces del pie de página">
			<h3 class="footer-heading">Navegación</h3>
			<ul class="footer-links">
				<li><a href="/">Inicio</a></li>
				<li><a href="/catalogo">Catálogo</a></li>
				<li><a href="/calculadora">Calculadora</a></li>
				<!-- STANDBY: Cajas de Carne feature - uncomment when ready
			<li><a href="/cajas">Cajas de Carne</a></li>
			-->
				<li><a href="/blog">Blog</a></li>
				<li><a href="/contacto">Contacto</a></li>
			</ul>
		</nav>

		<!-- Categories -->
		<nav class="footer-nav" aria-label="Categorías">
			<h3 class="footer-heading">Categorías</h3>
			<ul class="footer-links">
				{#each categoryLinks as category}
					<li>
						<a href={category.href}>
							<category.icon size={14} strokeWidth={2} />
							<span>{category.label}</span>
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<!-- Contact -->
		<div class="footer-contact">
			<h3 class="footer-heading">Contáctanos</h3>
			<a
				href="https://wa.me/{WHATSAPP_NUMBER}?text={WHATSAPP_MESSAGE}"
				class="whatsapp-link"
				target="_blank"
				rel="noopener noreferrer"
			>
				<MessageCircle size={18} strokeWidth={2} />
				<span>WhatsApp</span>
			</a>
			<div class="hours">
				<p class="hours-label">Horario:</p>
				<p class="hours-schedule">Lunes a Sábado: 8:00 - 20:00</p>
				<p class="hours-schedule">Domingo: 8:00 - 14:00</p>
			</div>
		</div>
	</div>

	<!-- Bottom Bar -->
	<div class="footer-bottom">
		<div class="footer-bottom-container">
			<p class="copyright">
				© {currentYear} La Nutria. Todos los derechos reservados.
			</p>
			<p class="made-with">
				<span>Hecho con</span>
				<Heart size={14} strokeWidth={2} fill="currentColor" />
				<span>en Zamora, Michoacán</span>
			</p>
		</div>
	</div>
</footer>

<style>
	.footer {
		background: var(--color-surface);
		border-top: 1px solid var(--color-border);
		margin-top: 4rem;
	}

	.footer-container {
		max-width: 1280px;
		margin: 0 auto;
		padding: 3rem 1.5rem;
		display: grid;
		gap: 2.5rem;
		grid-template-columns: 1fr;
	}

	@media (min-width: 768px) {
		.footer-container {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.footer-container {
			grid-template-columns: 2fr 1fr 1fr 1.5fr;
		}
	}

	/* Brand */
	.footer-brand {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.logo {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		text-decoration: none;
		color: var(--color-text-primary);
	}

	.logo-text {
		font-family: var(--font-heading);
		font-size: 1.5rem;
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	.tagline {
		font-family: var(--font-accent);
		font-style: italic;
		color: var(--color-gold);
		font-size: 1rem;
		margin: 0;
	}

	.location {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		color: var(--color-text-secondary);
		font-size: 0.875rem;
		margin: 0;
	}

	/* Navigation */
	.footer-heading {
		font-family: var(--font-heading);
		font-size: 0.6875rem;
		font-weight: 600;
		color: var(--color-text-muted);
		margin: 0 0 1rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}

	.footer-links {
		display: flex;
		flex-direction: column;
		gap: 0.625rem;
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.footer-links a {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		color: var(--color-text-secondary);
		text-decoration: none;
		font-size: 0.875rem;
		transition: color 0.15s ease;
	}

	.footer-links a:hover {
		color: var(--color-gold);
	}

	/* Contact */
	.footer-contact {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.whatsapp-link {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: #25d366;
		font-weight: 600;
		font-size: 0.9375rem;
		text-decoration: none;
		transition: opacity 0.15s ease;
	}

	.whatsapp-link:hover {
		opacity: 0.8;
	}

	.hours {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.hours-label {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--color-text-secondary);
		margin: 0;
	}

	.hours-schedule {
		font-family: var(--font-mono);
		font-size: 0.8125rem;
		color: var(--color-text-muted);
		margin: 0;
		font-feature-settings: 'tnum';
	}

	/* Bottom Bar */
	.footer-bottom {
		border-top: 1px solid var(--color-border);
		background: var(--color-canvas);
		padding-bottom: 6rem;
	}

	.footer-bottom-container {
		max-width: 1280px;
		margin: 0 auto;
		padding: 1rem 1.5rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.625rem;
		text-align: center;
	}

	@media (min-width: 768px) {
		.footer-bottom-container {
			flex-direction: row;
			justify-content: space-between;
		}
	}

	.copyright {
		font-size: 0.8125rem;
		color: var(--color-text-muted);
		margin: 0;
	}

	.made-with {
		display: flex;
		align-items: center;
		gap: 0.25rem;
		font-size: 0.8125rem;
		color: var(--color-text-muted);
		margin: 0;
	}

	.made-with :global(svg) {
		color: var(--color-primary);
	}

	/* Reduced motion */
	@media (prefers-reduced-motion: reduce) {
		.footer-links a,
		.whatsapp-link {
			transition: none;
		}
	}
</style>
