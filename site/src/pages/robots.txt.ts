import type { APIRoute } from 'astro';
import { sitePath } from '../data/clinic';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(sitePath('sitemap.xml'), site);

  return new Response(`User-agent: *\nAllow: /\nSitemap: ${sitemap.href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
