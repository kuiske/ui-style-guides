import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { pagefindDev } from './src/lib/pagefind-dev.mjs';
import { sourcesPlugin, dropTitlePlugin, disagreementLabelPlugin, quotesPlugin } from './src/lib/sources-plugin.mjs';

// GitHub Pages serves the site from /<repo>/ unless it has a custom domain;
// the workflow passes the path in. Always one trailing slash.
const base = `${(process.env.BASE_PATH ?? '').replace(/\/+$/, '')}/`;

export default defineConfig({
  site: process.env.SITE_ORIGIN || undefined,
  base,
  trailingSlash: 'always',
  integrations: [pagefindDev({ base })],
  fonts: [
    {
      // Reading text: a serif drawn for long passages on screen.
      provider: fontProviders.fontsource(),
      name: 'Source Serif 4',
      cssVariable: '--font-text',
      weights: ['300 900'],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      // Headings, navigation, tables and source lines: designed for legibility.
      provider: fontProviders.fontsource(),
      name: 'Atkinson Hyperlegible Next',
      cssVariable: '--font-ui',
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
  markdown: {
    processor: satteri({ hastPlugins: [sourcesPlugin({ base }), dropTitlePlugin, disagreementLabelPlugin, quotesPlugin] }),
  },
});
