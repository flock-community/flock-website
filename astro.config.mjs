// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import imageDimensions from './src/integrations/image-dimensions.ts';
import pathPrefix from './src/integrations/path-prefix.ts';

export default defineConfig({
  site: 'https://www.flock.community',
  outDir: '_site',
  // outside node_modules, so CI can keep the optimized images between runs (npm ci clears node_modules)
  cacheDir: '.cache/astro',
  // GitHub Pages serves /foo from foo.html
  build: { format: 'file' },
  trailingSlash: 'never',
  // old case pages that moved
  redirects: { '/cases/aigentic-your-tireless-ai-employee': '/ai' },
  // imageDimensions runs before pathPrefix: it reads the unprefixed image paths
  integrations: [react(), imageDimensions(), pathPrefix(process.env.PATH_PREFIX || '/')],
  // keep quotes as written: the original site doesn't use curly quotes
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
