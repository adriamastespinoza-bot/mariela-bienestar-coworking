<script lang="ts">
    import { fly } from 'svelte/transition';
    import Header from '$lib/components/Header.svelte';
    import BotonWhatsapp from '$lib/components/BotonWhatsapp.svelte';
    import { page } from '$app/state';
    import Footer from '$lib/components/Footer.svelte';

    let { children } = $props();

    // Ocultar elementos públicos dentro del panel privado.
    const esZonaPrivada = $derived(
        page.url.pathname.startsWith('/gestion-bienestar')
    );
</script>

<svelte:head>
    <!-- Icono de la pestaña del navegador -->
    <link
        rel="icon"
        type="image/png"
        href="/imagenes/favicon.png"
    />
</svelte:head>

{#if !esZonaPrivada}
    <Header />
{/if}

{#key page.url.pathname}
    <div transition:fly={{ y: 12, duration: 300 }}>
        {@render children()}
    </div>
{/key}

{#if !esZonaPrivada}
    <Footer />
    <BotonWhatsapp />
{/if}