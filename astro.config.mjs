// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production URL. All canonical tags, Open Graph URLs, JSON-LD and the sitemap derive from it.
const SITE = 'https://vijai.info';

export default defineConfig({
  site: SITE,
  // Old WordPress URLs used trailing slashes; keeping them avoids redirect hops and preserves rankings.
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      // style-tile is a temporary design artefact and must never be indexed
      filter: (page) => !page.includes('/404') && !page.includes('/style-tile'),
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        const path = new URL(item.url).pathname;
        if (path === '/') item.priority = 1.0;
        else if (path === '/courses/' || path.includes('master') || path.includes('haldwani')) item.priority = 0.9;
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
});
