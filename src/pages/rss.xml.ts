import { publication } from '../utils/home-cases';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_TITLE, SITE_TAGLINE, SITE_ORIGIN } from '../consts';

function escXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const base = (site ? site.toString() : SITE_ORIGIN).replace(/\/$/, '');
  const cases = (await getCollection('cases')).sort((a, b) =>
    b.data.caseId.localeCompare(a.data.caseId)
  );

  const items = cases
    .map((c) => {
      const url = `${base}/cases/${c.data.ledgerSlug}/`;
      const pub = new Date(c.data.pubDate).toUTCString();
      return `    <item>
      <title>${escXml(`${c.data.caseId}: ${publication(c).title}`)}</title>
      <link>${escXml(url)}</link>
      <guid isPermaLink="true">${escXml(url)}</guid>
      <pubDate>${escXml(pub)}</pubDate>
      <description>${escXml(publication(c).summary)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escXml(SITE_TITLE)}</title>
    <description>${escXml(SITE_TAGLINE)}</description>
    <link>${escXml(base)}/</link>
    <atom:link href="${escXml(base)}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
