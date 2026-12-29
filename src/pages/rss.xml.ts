import type { APIRoute } from 'astro';
import { feed } from '../utils/feeds';
import { getHomeCases } from '../utils/home-cases';
import { SITE_TAGLINE } from '../consts';

export const GET:APIRoute=async({site})=>{
  const cases=await getHomeCases();
  cases.sort((a,b)=>+b.pubDate-+a.pubDate || b.caseId.localeCompare(a.caseId));
  return feed(site,'/','Investigations',SITE_TAGLINE,cases.map(s=>({
    title:s.title,href:s.href,description:s.summary,date:s.pubDate.toISOString(),
    image:s.href+'preview.png',category:s.subject
  })));
};
