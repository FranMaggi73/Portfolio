<script lang="ts">
  let { label }: { label: string } = $props();

  function toggle() {
    const root = document.documentElement;
    const current =
      root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Sin almacenamiento, el tema dura lo que dura la visita.
    }
  }
</script>

<button type="button" onclick={toggle} aria-label={label} title={label}>
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2" />
    <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
  </svg>
</button>

<style>
  button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    margin-inline: -12px;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    cursor: pointer;
  }

  button:hover {
    color: var(--accent);
  }
</style>
