<!--
  Footer.svelte
  Main site footer with navigation, contact info, and social links.
-->
<script lang="ts">
	// WhatsApp number - easy to update
	const WHATSAPP_NUMBER = '524411234567'; // Replace with actual number
	const WHATSAPP_MESSAGE = encodeURIComponent('¡Hola! Me gustaría hacer un pedido.');
</script>

<footer class="footer">
	<div class="footer-container">
		<!-- Brand Section -->
		<div class="footer-brand">
			<a href="/" class="logo">
				<span class="logo-icon">🦦</span>
				<span class="logo-text">La Nutria</span>
			</a>
			<p class="tagline">Cortes selectos para paladares exigentes</p>
			<p class="location">📍 Zamora, Michoacán</p>
		</div>

		<!-- Navigation Links -->
		<nav class="footer-nav" aria-label="Enlaces del pie de página">
			<h3 class="footer-heading">Navegación</h3>
			<ul class="footer-links">
				<li><a href="/">Inicio</a></li>
				<li><a href="/catalogo">Catálogo</a></li>
				<li><a href="/calculadora">Calculadora</a></li>
				<li><a href="/cajas">Cajas de Carne</a></li>
				<li><a href="/blog">Blog</a></li>
				<li><a href="/contacto">Contacto</a></li>
			</ul>
		</nav>

		<!-- Categories -->
		<nav class="footer-nav" aria-label="Categorías">
			<h3 class="footer-heading">Categorías</h3>
			<ul class="footer-links">
				<li><a href="/catalogo?categoria=res">🥩 Res</a></li>
				<li><a href="/catalogo?categoria=cerdo">🐷 Cerdo</a></li>
				<li><a href="/catalogo?categoria=aves">🍗 Aves</a></li>
				<li><a href="/catalogo?categoria=complementos">🧅 Complementos</a></li>
				<li><a href="/catalogo?categoria=paquetes">📦 Paquetes</a></li>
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
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="currentColor"
				>
					<path
						d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
					/>
				</svg>
				WhatsApp
			</a>
			<p class="hours">
				<strong>Horario:</strong><br />
				Lunes a Sábado: 8:00 - 20:00<br />
				Domingo: 8:00 - 14:00
			</p>
		</div>
	</div>

	<!-- Bottom Bar -->
	<div class="footer-bottom">
		<div class="footer-bottom-container">
			<p class="copyright">
				© {new Date().getFullYear()} La Nutria. Todos los derechos reservados.
			</p>
			<p class="made-with">Hecho con ❤️ en Zamora, Michoacán</p>
		</div>
	</div>
</footer>

<style>
	.footer {
		background-color: var(--color-charcoal);
		border-top: 1px solid var(--color-gray-800);
		margin-top: var(--space-9);
	}

	.footer-container {
		max-width: var(--container-xl);
		margin: 0 auto;
		padding: var(--space-8) var(--space-4);
		display: grid;
		gap: var(--space-6);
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
		gap: var(--space-3);
	}

	.logo {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		text-decoration: none;
		color: var(--color-white);
	}

	.logo-icon {
		font-size: var(--text-3xl);
	}

	.logo-text {
		font-family: var(--font-display);
		font-size: var(--text-2xl);
		font-weight: var(--font-bold);
	}

	.tagline {
		font-family: var(--font-accent);
		font-style: italic;
		color: var(--color-gold);
		font-size: var(--text-lg);
	}

	.location {
		color: var(--color-gray-300);
		font-size: var(--text-sm);
	}

	/* Navigation */
	.footer-heading {
		font-family: var(--font-display);
		font-size: var(--text-base);
		font-weight: var(--font-semibold);
		color: var(--color-white);
		margin-bottom: var(--space-4);
		text-transform: uppercase;
		letter-spacing: var(--tracking-wider);
	}

	.footer-links {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.footer-links a {
		color: var(--color-gray-300);
		text-decoration: none;
		font-size: var(--text-sm);
		transition: color var(--transition-fast);
	}

	.footer-links a:hover {
		color: var(--color-primary);
	}

	/* Contact */
	.footer-contact {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.whatsapp-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		color: #25d366;
		font-weight: var(--font-semibold);
		text-decoration: none;
		transition: opacity var(--transition-fast);
	}

	.whatsapp-link:hover {
		opacity: 0.8;
	}

	.hours {
		font-size: var(--text-sm);
		color: var(--color-gray-300);
		line-height: var(--leading-relaxed);
	}

	/* Bottom Bar */
	.footer-bottom {
		border-top: 1px solid var(--color-gray-800);
		background-color: var(--color-black);
	}

	.footer-bottom-container {
		max-width: var(--container-xl);
		margin: 0 auto;
		padding: var(--space-4);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-2);
		text-align: center;
	}

	@media (min-width: 768px) {
		.footer-bottom-container {
			flex-direction: row;
			justify-content: space-between;
		}
	}

	.copyright {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
	}

	.made-with {
		font-size: var(--text-sm);
		color: var(--color-gray-400);
	}
</style>
