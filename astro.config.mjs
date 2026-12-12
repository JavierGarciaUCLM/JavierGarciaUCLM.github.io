import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";
import { readFileSync } from 'node:fs';

// Páginas que solo redirigen a otra (URLs antiguas de posts y etiquetas). El sitemap se genera
// con el sitio ya escrito en dist/, así que basta con mirar el HTML de cada página.
function isRedirectPage(pageUrl) {
  try {
    const file = new URL(`./dist${decodeURIComponent(new URL(pageUrl).pathname)}index.html`, import.meta.url);
    return readFileSync(file, 'utf8').includes('http-equiv="refresh"');
  } catch {
    return false;
  }
}


export default defineConfig({
  site: 'https://javiergarciatercero.es',
  compressHTML: true,
  // El proyecto Divino pasó a llamarse mapa.wine: las URLs antiguas siguen funcionando.
  redirects: {
    '/projects/Divino': '/projects/mapa-wine/',
    '/projects/es/Divino': '/projects/es/mapa-wine/',
  },
  integrations: [
    mdx(),
    sitemap({
      // Notes y Store siguen publicados, pero solo se llega escribiendo la URL.
      // Tampoco las URLs antiguas que solo redirigen a la nueva.
      filter: (page) => !page.includes('/store/') && !page.includes('/notes/') && !isRedirectPage(page),
      serialize(item) {
        if (item.url.includes('/blog/') && !item.url.includes('/tag/')) {
          return { ...item, changefreq: 'monthly', priority: 0.8 };
        }
        if (item.url === 'https://javiergarciatercero.es/') {
          return { ...item, changefreq: 'weekly', priority: 1.0 };
        }
        return { ...item, changefreq: 'monthly', priority: 0.5 };
      },
    }),
    tailwind(),
  ],
});