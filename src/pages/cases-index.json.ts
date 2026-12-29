import { getHomeCases } from '../utils/home-cases';
import type { APIRoute } from 'astro';
import { SITE_ORIGIN } from '../consts';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const cases = (await getHomeCases())
    .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf() || b.caseId.localeCompare(a.caseId))
    .map((entry) => ({
      label: entry.wikipediaArticle,
      title: entry.title,
      url: new URL(`/cases/${entry.ledgerSlug}/`, site ?? SITE_ORIGIN).href,
      publishedAt: entry.pubDate.toISOString().slice(0, 10),
    }));

  return new Response(JSON.stringify({ schemaVersion: 1, cases }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
