<script lang="ts">
  import type { Snippet } from 'svelte';

  let { label, children }: { label: string; children: Snippet } = $props();
  let details: HTMLDetailsElement;

  function onclick(event: MouseEvent) {
    const target = event.target as Element;
    // Se cierra al elegir una opción o al hacer clic afuera.
    if (!details.contains(target) || target.closest('a')) details.open = false;
  }

  function onkeydown(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !details.open) return;
    details.open = false;
    details.querySelector('summary')?.focus();
  }
</script>

<svelte:document {onclick} {onkeydown} />

<details bind:this={details}>
  <summary>
    {label}
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.75" />
    </svg>
  </summary>
  <div class="panel">{@render children()}</div>
</details>

<style>
  details {
    position: relative;
  }

  summary {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 44px;
    cursor: pointer;
    list-style: none;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary:hover {
    color: var(--accent);
  }

  details[open] svg {
    transform: rotate(180deg);
  }

  .panel {
    position: absolute;
    top: 100%;
    right: 0;
    min-width: 11rem;
    padding: 0.375rem;
    border: 1px solid var(--line);
    border-radius: 6px;
    background: var(--bg);
    box-shadow: 0 8px 24px rgb(0 0 0 / 0.14);
  }

  .panel :global(a) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 44px;
    padding-inline: 0.75rem;
    border-radius: 4px;
    color: var(--text);
    text-decoration: none;
  }

  .panel :global(a:hover) {
    background: var(--surface);
  }

  .panel :global(a[aria-current]) {
    color: var(--accent);
    font-weight: 650;
  }
</style>
