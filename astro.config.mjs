// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { satteri } from '@astrojs/markdown-satteri';
import imageDimensions from './src/integrations/image-dimensions.ts';
import pathPrefix from './src/integrations/path-prefix.ts';
import astroAgentAnnotate from 'astro-agent-annotate';

export default defineConfig({
  site: 'https://www.flock.community',
  outDir: '_site',
  // outside node_modules, so CI can keep the optimized images between runs (npm ci clears node_modules)
  cacheDir: '.cache/astro',
  // GitHub Pages serves /foo from foo.html
  build: { format: 'file' },
  trailingSlash: 'never',
  // imageDimensions runs before pathPrefix: it reads the unprefixed image paths
  integrations: [
    react(),
    imageDimensions(),
    pathPrefix(process.env.PATH_PREFIX || '/'),
    // dev only: Alt+click an element to leave a note for Claude (see README.md)
    astroAgentAnnotate(),
  ],
  // keep quotes as written: the original site doesn't use curly quotes
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  // the dev toolbar hosts astro-agent-annotate; it only exists during npm run dev
  devToolbar: { enabled: true },
});
