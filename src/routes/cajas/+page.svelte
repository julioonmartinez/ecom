<!--
  Cajas Route - STANDBY
  This feature is temporarily disabled. Redirects to home.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	onMount(() => {
		// Redirect to home page - feature in standby
		goto('/', { replaceState: true });
	});
</script>

<svelte:head>
	<title>Próximamente | La Nutria</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="standby-page">
	<p>Redirigiendo...</p>
</div>

<style>
	.standby-page {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--color-gray-400);
	}
</style>
