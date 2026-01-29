<!--
  Root Layout
  Provides global styles, header, footer, and mobile navigation.
  Includes View Transitions API for smooth page navigation.
-->
<script lang="ts">
	import { PUBLIC_SITE_URL } from '$env/static/public';
	import '$lib/styles/variables.css';
	import '$lib/styles/reset.css';
	import '$lib/styles/typography.css';
	import '$lib/styles/animations.css';
	import '$lib/styles/transitions.css';

	import Header from '$lib/presentation/components/layout/Header.svelte';
	import Footer from '$lib/presentation/components/layout/Footer.svelte';
	import MobileNav from '$lib/presentation/components/layout/MobileNav.svelte';
	import AddToCartToast from '$lib/presentation/components/common/AddToCartToast.svelte';
	import { cart } from '$lib/presentation/stores/cartStore.svelte';
	import { onNavigate } from '$app/navigation';

	let { children } = $props();

	// Cart count from store
	let cartCount = $derived(cart.totalItems);

	// Mobile menu state
	let menuOpen = $state(false);

	function toggleMenu() {
		menuOpen = !menuOpen;
	}

	// View Transitions API integration for smooth page navigation
	onNavigate((navigation) => {
		// Check if View Transitions API is supported
		if (!document.startViewTransition) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<title>La Nutria | Cortes Selectos - Zamora, Michoacán</title>
	<meta
		name="description"
		content="La Nutria - Carnicería selecta en Zamora, Michoacán. Cortes premium de res, cerdo y aves. Calcula tu parrillada y ordena por WhatsApp."
	/>
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<meta name="theme-color" content="#8B0000" />
	<meta name="author" content="La Nutria" />
	<meta name="robots" content="index, follow" />

	<!-- Canonical URL -->
	<link rel="canonical" href="{PUBLIC_SITE_URL}/" />

	<!-- Open Graph / Facebook -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content="{PUBLIC_SITE_URL}/" />
	<meta property="og:title" content="La Nutria | Cortes Selectos" />
	<meta
		property="og:description"
		content="Carnicería selecta en Zamora, Michoacán. Cortes premium de res, cerdo y aves. Servicio a domicilio."
	/>
	<meta property="og:image" content="{PUBLIC_SITE_URL}/og-image.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="La Nutria - Carne Selecta" />
	<meta property="og:locale" content="es_MX" />
	<meta property="og:site_name" content="La Nutria" />

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:url" content="{PUBLIC_SITE_URL}/" />
	<meta name="twitter:title" content="La Nutria | Cortes Selectos" />
	<meta
		name="twitter:description"
		content="Carnicería selecta en Zamora, Michoacán. Cortes premium de res, cerdo y aves."
	/>
	<meta name="twitter:image" content="{PUBLIC_SITE_URL}/og-image.png" />

	<!-- Schema.org Structured Data -->
	{@html `<script type="application/ld+json">
	{
		"@context": "https://schema.org",
		"@type": "LocalBusiness",
		"name": "La Nutria",
		"description": "Carnicería selecta en Zamora, Michoacán. Cortes premium de res, cerdo y aves.",
		"image": "${PUBLIC_SITE_URL}/og-image.png",
		"logo": "${PUBLIC_SITE_URL}/images/logo.jpeg",
		"url": "${PUBLIC_SITE_URL}",
		"telephone": "+52-351-512-4021",
		"address": {
			"@type": "PostalAddress",
			"streetAddress": "Pino Suárez Sur #398",
			"addressLocality": "Zamora",
			"addressRegion": "Michoacán",
			"postalCode": "59600",
			"addressCountry": "MX"
		},
		"geo": {
			"@type": "GeoCoordinates",
			"latitude": 19.9833,
			"longitude": -102.2833
		},
		"openingHoursSpecification": [
			{
				"@type": "OpeningHoursSpecification",
				"dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
				"opens": "08:00",
				"closes": "17:00"
			},
			{
				"@type": "OpeningHoursSpecification",
				"dayOfWeek": "Sunday",
				"opens": "08:00",
				"closes": "15:00"
			}
		],
		"priceRange": "$$",
		"paymentAccepted": "Cash, Credit Card",
		"currenciesAccepted": "MXN",
		"areaServed": {
			"@type": "City",
			"name": "Zamora"
		},
		"hasOfferCatalog": {
			"@type": "OfferCatalog",
			"name": "Cortes de Carne",
			"itemListElement": [
				{
					"@type": "OfferCatalog",
					"name": "Res"
				},
				{
					"@type": "OfferCatalog",
					"name": "Cerdo"
				},
				{
					"@type": "OfferCatalog",
					"name": "Aves"
				}
			]
		}
	}
	</script>`}
</svelte:head>

<div class="app">
	<Header {cartCount} onMenuToggle={toggleMenu} />

	<main class="main-content">
		{@render children()}
	</main>

	<Footer />

	<MobileNav {cartCount} />
	<AddToCartToast />
</div>

<style>
	.app {
		min-height: 100vh;
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
	}

	.main-content {
		flex: 1;
		/* Account for header on non-hero pages */
	}

	/* Add bottom padding for mobile nav */
	@media (max-width: 1023px) {
		.main-content {
			padding-bottom: var(--mobile-nav-height);
		}
	}
</style>
