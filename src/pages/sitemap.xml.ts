import { getCollection } from 'astro:content';
import { SITE } from '../config';

export async function GET() {
  const cases = await getCollection('cases');
  const paths = ['/', '/about/', ...cases.map((c) => `/work/${c.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE.url}${p}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
