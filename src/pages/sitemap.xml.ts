import type { APIRoute } from 'astro';
import { getHomeCases } from '../utils/home-cases';
import { groupSources } from '../utils/sources.mjs';
import { documentResponse, xml } from '../utils/feeds';
import { SITE_ORIGIN } from '../consts';

export const GET:APIRoute=async({site})=>{
  const cases=await getHomeCases();
  const urls=['/','/cases/','/reading/','/changes/','/packs/','/methodology/','/sources/','/data/',
    ...cases.map(s=>s.href),...groupSources(cases).map(g=>g.href)];
  return documentResponse(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u=>'<url><loc>'+xml(new URL(u,site??SITE_ORIGIN).href)+'</loc></url>').join('\n')}
</urlset>`);
};
