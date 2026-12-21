<script lang="ts">
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>{page.status} · Francisco Maggi</title>
</svelte:head>

<main>
  <h1>{page.status === 404 ? 'Esta página no existe' : 'Algo salió mal'}</h1>
  <p><a href="/">Volver al inicio</a> · <a href="/en" lang="en">Back to home</a></p>
</main>

<style>
  main {
    display: grid;
    align-content: center;
    gap: 1rem;
    min-height: 100vh;
    padding: 2rem;
  }
</style>
