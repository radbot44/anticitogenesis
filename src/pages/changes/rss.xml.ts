import type { APIRoute } from 'astro';
import { feed } from '../../utils/feeds';
import { changes } from '../../utils/changes.mjs';
import catalog from '../../../public/packs/catalog.min.json';
import { getHomeCases } from '../../utils/home-cases';

export const GET:APIRoute=async({site})=>feed(site,'/changes/','Changes',
  'New investigations, evidence reviews and observed changes to Wikipedia references.',
  changes(await getHomeCases(),catalog.entries).map(e=>({
    title:e.label+' · '+e.title,href:e.href,description:e.text,date:e.date,category:e.label,
    id:'anticitogenesis:'+e.id
  })));
