<script lang="ts">
  import type { Content, Lang } from '$lib/content';
  import Menu from './Menu.svelte';
  import ThemeToggle from './ThemeToggle.svelte';

  let { t, lang }: { t: Content; lang: Lang } = $props();

  // Cada idioma se muestra con su propio nombre, sin importar el de la página.
  const languages = [
    { lang: 'es', name: 'Español', href: '/' },
    { lang: 'en', name: 'English', href: '/en' }
  ] as const;

  const ids = ['experience', 'projects', 'skills', 'contact'] as const;

  let active = $state('');

  // Marca la última sección que ya pasó el tercio superior de la pantalla.
  function updateActive() {
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    active = atBottom
      ? 'contact'
      : (ids.findLast((id) => {
          const section = document.getElementById(id);
          return section && section.getBoundingClientRect().top <= innerHeight / 3;
        }) ?? '');
  }

  $effect(updateActive);
</script>

<svelte:window onscroll={updateActive} onresize={updateActive} />

{#snippet sectionLinks()}
  {#each ids as id (id)}
    <a href="#{id}" aria-current={active === id ? 'location' : undefined}>{t.nav[id]}</a>
  {/each}
{/snippet}

<header>
  <div class="wrap bar">
    <a class="name" href="#top">Francisco Maggi</a>
    <nav class="sections" aria-label={t.menu}>{@render sectionLinks()}</nav>
    <div class="tools">
      <Menu label={t.language}>
        {#each languages as option (option.lang)}
          <a
            href={option.href}
            lang={option.lang}
            hreflang={option.lang}
            aria-current={option.lang === lang ? 'true' : undefined}
            data-sveltekit-noscroll
          >
            {option.name}
            {#if option.lang === lang}
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path d="M3 8.5l3.5 3.5L13 5" fill="none" stroke="currentColor" stroke-width="2" />
              </svg>
            {/if}
          </a>
        {/each}
      </Menu>
      <ThemeToggle label={t.theme} />
      <nav class="compact" aria-label={t.menu}>
        <Menu label={t.menu}>{@render sectionLinks()}</Menu>
      </nav>
    </div>
  </div>
</header>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 10;
    border-bottom: 1px solid var(--line);
    background: var(--bg);
  }

  .bar {
    display: flex;
    align-items: center;
    gap: 1rem 2rem;
    min-height: 4rem;
  }

  .name {
    margin-right: auto;
    padding-block: 0.6rem;
    color: inherit;
    font-weight: 650;
    line-height: 1.15;
    text-decoration: none;
  }

  .sections {
    display: flex;
    gap: 1.75rem;
  }

  .sections a {
    padding-block: 0.6rem;
    color: var(--muted);
    text-decoration: none;
  }

  .sections a:hover {
    color: var(--accent);
  }

  .sections a[aria-current] {
    color: var(--text);
    box-shadow: 0 2px var(--accent);
  }

  .tools {
    display: flex;
    align-items: center;
    gap: 1.25rem;
  }

  .compact {
    display: none;
  }

  @media (max-width: 56rem) {
    .sections {
      display: none;
    }

    .compact {
      display: block;
    }
  }

  @media (max-width: 30rem) {
    .bar {
      gap: 0.75rem;
    }

    .tools {
      gap: 1rem;
      font-size: 1rem;
    }
  }
</style>
