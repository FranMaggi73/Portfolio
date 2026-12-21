# Portafolio de Francisco Maggi

Sitio estático en español (`/`) e inglés (`/en`), hecho con SvelteKit y Svelte 5.
Publicado en https://portfolio-ilx4.vercel.app

## Desarrollo

Requiere Node.js 22.18 o superior y pnpm.

```bash
pnpm install
pnpm dev
```

| Comando      | Qué hace                                   |
| ------------ | ------------------------------------------ |
| `pnpm build` | Genera el sitio                            |
| `pnpm check` | Revisa los tipos                           |
| `pnpm lint`  | Revisa formato y estilo                    |
| `pnpm test`  | Compara el contenido entre los dos idiomas |

## Cambiar el contenido

Los textos están en `src/lib/content/es.ts` y `src/lib/content/en.ts`. Para agregar un
proyecto, sumalo a `projects.items` en los dos archivos, con el mismo `id`.

Los CV son `static/CV-Francisco-Maggi-ES.pdf` y `static/CV-Francisco-Maggi-EN.pdf`.
