<script lang="ts">
  import CurrentJob from '$lib/components/CurrentJob.svelte';
  import ProjectEntry from '$lib/components/ProjectEntry.svelte';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import { contactLinks, EMAIL, SITE } from '$lib/content/links';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
  const t = $derived(data.t);
  const url = $derived(data.lang === 'en' ? `${SITE}/en` : `${SITE}/`);

  // Al cambiar de idioma sin recargar, el atributo lang también tiene que cambiar.
  $effect(() => {
    document.documentElement.lang = data.lang;
  });
</script>

<svelte:head>
  <title>{t.meta.title}</title>
  <meta name="description" content={t.meta.description} />
  <link rel="canonical" href={url} />
  <link rel="alternate" hreflang="es" href="{SITE}/" />
  <link rel="alternate" hreflang="en" href="{SITE}/en" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={t.meta.title} />
  <meta property="og:description" content={t.meta.description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content="{SITE}/og-{data.lang}.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={t.hero.heading} />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<a class="skip" href="#main">{t.skip}</a>

<SiteHeader {t} lang={data.lang} />

<main id="main">
  <section class="wrap hero">
    <h1>{t.hero.heading}</h1>
    <div class="split">
      <p class="muted">{t.hero.role}</p>
      <div>
        <p class="lead">{t.hero.intro}</p>
        <p class="actions">
          <a class="button" href={t.cv.file} target="_blank" rel="noopener">{t.cv.label}</a>
          <a href="https://github.com/FranMaggi73" target="_blank" rel="noopener">GitHub</a>
        </p>
      </div>
    </div>
  </section>

  <section id="experience">
    <div class="wrap">
      <h2>{t.experience.title}</h2>
      <CurrentJob job={t.experience.current} />
      {#each t.experience.items as job (job.id)}
        <article class="split job">
          <div>
            <h3>{job.company}</h3>
            <p class="muted">{job.period}</p>
          </div>
          <div>
            <p class="role">{job.role}</p>
            <ul>
              {#each job.points as point (point)}
                <li>{point}</li>
              {/each}
            </ul>
          </div>
        </article>
      {/each}
    </div>
  </section>

  <section id="projects">
    <div class="wrap">
      <h2>{t.projects.title}</h2>
      {#each t.projects.items as project (project.id)}
        <ProjectEntry {project} labels={t.projects} />
      {/each}
    </div>
  </section>

  <section id="skills">
    <div class="wrap">
      <h2>{t.skills.title}</h2>
      <dl>
        {#each t.skills.groups as group (group.name)}
          <div class="split skill">
            <dt>{group.name}</dt>
            <dd>{group.items.join(', ')}</dd>
          </div>
        {/each}
      </dl>
    </div>
  </section>
</main>

<footer id="contact">
  <div class="wrap">
    <h2>{t.contact.title}</h2>
    <p>{t.contact.text}</p>
    <p class="email"><a href="mailto:{EMAIL}">{EMAIL}</a></p>
    <ul>
      {#each contactLinks as link (link.href)}
        <li><a href={link.href} target="_blank" rel="noopener">{link.label}</a></li>
      {/each}
    </ul>
  </div>
</footer>

<style>
  .skip {
    position: fixed;
    top: -4rem;
    left: 1rem;
    z-index: 20;
    padding: 0.75rem 1rem;
    background: var(--accent);
    color: var(--on-accent);
  }

  .skip:focus {
    top: 1rem;
  }

  .hero {
    padding-block: clamp(3rem, 8vw, 6.5rem) clamp(4rem, 9vw, 7rem);
  }

  h1 {
    max-width: 17ch;
    font-size: clamp(2.6rem, 8vw, 6rem);
    line-height: 1;
    letter-spacing: -0.04em;
  }

  .hero .split {
    margin-top: clamp(2rem, 5vw, 3.5rem);
  }

  .lead {
    max-width: 38rem;
    font-size: 1.25rem;
    line-height: 1.5;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 1.5rem;
    margin-top: 2rem;
    font-weight: 600;
  }

  #experience,
  #projects,
  #skills {
    padding-block: clamp(3.5rem, 8vw, 6.5rem);
  }

  #experience {
    border-top: 1px solid var(--line);
  }

  /* El último proyecto ya trae su propio espacio abajo. */
  #projects {
    padding-bottom: clamp(1rem, 3vw, 2.5rem);
    background: var(--surface);
  }

  h2 {
    margin-bottom: clamp(2rem, 4vw, 3rem);
    font-size: clamp(1.6rem, 3vw, 2rem);
    line-height: 1.1;
    letter-spacing: -0.025em;
  }

  .job {
    margin-top: clamp(3rem, 7vw, 5rem);
    padding-top: clamp(2.5rem, 6vw, 4rem);
    border-top: 1px solid var(--line);
  }

  .job h3 {
    font-size: clamp(1.9rem, 3.5vw, 2.5rem);
    line-height: 1.08;
    letter-spacing: -0.025em;
  }

  .job h3 + p {
    margin-top: 0.4rem;
  }

  .role {
    font-size: 1.3rem;
    font-weight: 600;
    line-height: 1.35;
  }

  .job ul {
    display: grid;
    gap: 0.5rem;
    max-width: 42rem;
    margin-top: 0.9rem;
    padding-left: 1.1rem;
  }

  .job li::marker {
    color: var(--accent);
  }

  .skill {
    row-gap: 0.25rem;
    padding-block: 1.1rem;
    border-top: 1px solid var(--line);
  }

  dt {
    font-weight: 650;
  }

  footer {
    padding-block: clamp(3.5rem, 8vw, 6.5rem);
    background: var(--band);
    color: #fff;
  }

  footer a {
    color: inherit;
  }

  footer :focus-visible {
    outline-color: #fff;
  }

  footer h2 {
    margin-bottom: 0.75rem;
    font-size: clamp(2.6rem, 7vw, 5rem);
    line-height: 1;
    letter-spacing: -0.04em;
  }

  .email {
    margin-top: 2.5rem;
    font-size: clamp(1.25rem, 4vw, 2.25rem);
    font-weight: 600;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }

  footer ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1.75rem;
    margin-top: 1rem;
    padding: 0;
    list-style: none;
  }

  footer li a {
    display: inline-block;
    padding-block: 0.6rem;
  }
</style>
