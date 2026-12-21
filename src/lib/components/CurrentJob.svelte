<script lang="ts">
  import type { CurrentJob } from '$lib/content';
  import Flow from './Flow.svelte';

  let { job }: { job: CurrentJob } = $props();
</script>

<article>
  <div class="intro">
    <div>
      <h3>{job.name}</h3>
      <p class="summary">{job.summary}</p>
    </div>
    <dl class="facts">
      {#each job.facts as fact (fact.label)}
        <div>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      {/each}
    </dl>
  </div>

  <div>
    <h4>{job.flow.title}</h4>
    <Flow steps={job.flow.steps} label={job.flow.title} />
  </div>

  <div class="challenges">
    <h4>{job.challenges.title}</h4>
    <dl>
      {#each job.challenges.items as challenge (challenge.title)}
        <div>
          <dt>{challenge.title}</dt>
          <dd>{challenge.text}</dd>
        </div>
      {/each}
    </dl>
  </div>

  <div class="areas">
    <h4>{job.areasTitle}</h4>
    <dl>
      {#each job.areas as area (area.title)}
        <div>
          <dt>{area.title}</dt>
          <dd>{area.text}</dd>
        </div>
      {/each}
    </dl>
  </div>
</article>

<style>
  article {
    display: grid;
    gap: clamp(2.5rem, 6vw, 4.5rem);
  }

  .intro {
    display: grid;
    gap: 2rem var(--gap);
  }

  h3 {
    font-size: clamp(2.5rem, 6vw, 4.25rem);
    line-height: 1;
    letter-spacing: -0.035em;
  }

  .summary {
    max-width: 36rem;
    margin-top: 1.25rem;
    font-size: clamp(1.2rem, 2vw, 1.4rem);
    line-height: 1.45;
  }

  .facts {
    display: grid;
    align-content: start;
  }

  .facts div {
    padding-block: 0.65rem;
    border-bottom: 1px solid var(--line);
  }

  .facts dt {
    color: var(--muted);
    font-size: 0.9375rem;
  }

  h4 {
    margin: 0 0 1.25rem;
    font-size: 1.375rem;
    font-weight: 650;
    line-height: 1.25;
    letter-spacing: -0.015em;
    text-wrap: balance;
  }

  .challenges {
    padding: clamp(1.5rem, 4vw, 3rem);
    border-radius: 8px;
    background: var(--surface);
  }

  .challenges dl div {
    display: grid;
    gap: 0.5rem var(--gap);
    padding-block: 1.5rem;
    border-top: 1px solid var(--line);
  }

  .challenges dl div:last-child {
    padding-bottom: 0;
  }

  .challenges dt {
    font-size: clamp(1.35rem, 2.4vw, 1.7rem);
    font-weight: 650;
    line-height: 1.2;
    letter-spacing: -0.02em;
    text-wrap: balance;
  }

  .areas dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
    gap: 2rem clamp(1.5rem, 4vw, 3.5rem);
  }

  .areas dt {
    margin-bottom: 0.25rem;
    font-weight: 650;
  }

  .areas dd {
    color: var(--muted);
  }

  @media (min-width: 56rem) {
    .intro {
      grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    }

    .challenges dl div {
      grid-template-columns: 1fr 1fr;
    }
  }
</style>
