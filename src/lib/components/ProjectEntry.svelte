<script lang="ts">
  import type { Project } from '$lib/content';
  import Flow from './Flow.svelte';

  interface Props {
    project: Project;
    labels: { flowLabel: string; repo: string; demo: string };
  }

  let { project, labels }: Props = $props();
</script>

<article id={project.id}>
  <div class="split">
    <header>
      <h3>{project.name}</h3>
      <p class="muted">{project.year}</p>
    </header>
    <div class="text">
      <p class="summary">{project.summary}</p>
      <p>{project.detail}</p>
    </div>
  </div>

  <Flow steps={project.flow} label="{labels.flowLabel}: {project.name}" />

  <div class="split end">
    <p class="muted">{project.stack.join(', ')}</p>
    <p class="links">
      {#if project.demo}
        <a class="button" href={project.demo} target="_blank" rel="noopener">
          {labels.demo}<span class="visually-hidden">: {project.name}</span>
        </a>
      {/if}
      <a href={project.repo} target="_blank" rel="noopener">
        {labels.repo}<span class="visually-hidden">: {project.name}</span>
      </a>
    </p>
  </div>
</article>

<style>
  article {
    display: grid;
    gap: clamp(1.75rem, 4vw, 2.5rem);
    padding-block: clamp(2.5rem, 6vw, 4rem);
    border-top: 1px solid var(--line);
  }

  h3 {
    font-size: clamp(1.9rem, 3.5vw, 2.5rem);
    line-height: 1.08;
    letter-spacing: -0.025em;
  }

  h3 + p {
    margin-top: 0.4rem;
  }

  .text {
    display: grid;
    gap: 0.75rem;
    max-width: 42rem;
  }

  .summary {
    font-size: 1.3rem;
    font-weight: 600;
    line-height: 1.35;
  }

  .end {
    align-items: center;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 1.5rem;
    font-weight: 600;
  }

  .links a:not(.button) {
    padding-block: 0.6rem;
  }
</style>
