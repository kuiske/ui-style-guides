import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { sourcesPlugin, dropTitlePlugin, disagreementLabelPlugin, quotesPlugin } from './src/lib/sources-plugin.mjs';

const base = '/';

export default defineConfig({
  base,
  trailingSlash: 'always',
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
