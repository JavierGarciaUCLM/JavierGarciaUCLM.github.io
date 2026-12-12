import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";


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
      // Tampoco las URLs antiguas de etiquetas ("/blog/tag/IA/"), que solo redirigen a las nuevas en minúsculas.
      filter: (page) => !page.includes('/store/') && !page.includes('/notes/')
        && (!page.includes('/tag/') || /\/tag\/[a-z0-9-]+\/(\d+\/)?$/.test(page)),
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