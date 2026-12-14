import type { APIRoute } from 'astro';
import { navigation, sitePath } from '../data/clinic';

const paths = [...new Set(['', ...navigation.flatMap(({ path, children }) => [
  path,
  ...children.map((child) => child.path).filter((childPath) => !childPath.includes('#')),
])])];

export const GET: APIRoute = ({ site }) => {
  const entries = paths.map((path) => {
    const loc = new URL(sitePath(path), site).href.replaceAll('&', '&amp;');
    return `  <url><loc>${loc}</loc></url>`;
  });
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(sitemap, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
