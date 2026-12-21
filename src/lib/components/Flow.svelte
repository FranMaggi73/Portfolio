<script lang="ts">
  let { steps, label }: { steps: string[]; label: string } = $props();
</script>

<ol aria-label={label}>
  {#each steps as step (step)}
    <li>{step}</li>
  {/each}
</ol>

<style>
  ol {
    display: grid;
    grid-auto-columns: 1fr;
    grid-auto-flow: column;
    gap: 1rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    position: relative;
    padding-top: 1.75rem;
    font-weight: 550;
    line-height: 1.35;
    text-wrap: balance;
  }

  /* Línea continua entre pasos, con un punto al comienzo de cada uno. */
  li::before {
    content: '';
    position: absolute;
    top: 6px;
    left: 0;
    right: -1rem;
    height: 2px;
    background: var(--accent);
  }

  li:last-child::before {
    display: none;
  }

  li::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--accent);
  }

  @media (max-width: 44rem) {
    ol {
      grid-auto-flow: row;
      gap: 0;
    }

    li {
      padding: 0 0 1.1rem 2rem;
    }

    li:last-child {
      padding-bottom: 0;
    }

    li::before {
      top: 12px;
      bottom: -12px;
      left: 6px;
      right: auto;
      width: 2px;
      height: auto;
    }

    li::after {
      top: 5px;
    }
  }
</style>
