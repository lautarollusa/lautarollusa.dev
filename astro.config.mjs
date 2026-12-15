// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lautarollusa.dev',
  trailingSlash: 'ignore',
  prefetch: { prefetchAll: true },
  integrations: [
    sitemap({
      filter: (page) => !/\/en\/?$/.test(page) && !/\/v2\/?$/.test(page) && !page.includes('/404'),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', es: 'es', ca: 'ca' },
      },
    }),
  ],
});
