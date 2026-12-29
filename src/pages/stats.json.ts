import type { APIRoute } from 'astro';
import { SITE_ORIGIN } from '../consts';
import { getHomeCases, getHomeStats } from '../utils/home-cases';

export const GET: APIRoute = async ({ site }) => {
  const cases = await getHomeCases();
  const latestCases = cases
    .map(({ entry, title, summary }) => ({ ...entry.data, title, summary }))
    .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf() || b.caseId.localeCompare(a.caseId))
    .slice(0, 3)
    .map((entry) => ({
      title: entry.title,
      label: entry.wikipediaArticle,
      summary: entry.summary,
      url: new URL(`/cases/${entry.ledgerSlug}/`, site ?? SITE_ORIGIN).href,
      publishedAt: entry.pubDate.toISOString().slice(0, 10),
    }));

  return new Response(JSON.stringify({ schemaVersion: 1, stats: getHomeStats(cases), latestCases }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
