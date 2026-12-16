// Production allows crawling (except /preview/) and points to the sitemap; every other build disallows all.
import type { APIRoute } from 'astro';
import site from '../data/site.json';
import { production } from '../lib/env';

const PROD = `User-agent: *\nDisallow: /preview/\n\nSitemap: ${site.url}/sitemap.xml\n`;
const PREVIEW = 'User-agent: *\nDisallow: /\n';

export const GET: APIRoute = () =>
  new Response(production ? PROD : PREVIEW, {
    headers: { 'Content-Type': 'text/plain' },
  });
