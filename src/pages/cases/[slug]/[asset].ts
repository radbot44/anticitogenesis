import type { APIRoute } from 'astro';
import { SITE_ORIGIN } from '../../../consts';
import { getHomeCases } from '../../../utils/home-cases';
import { humanizeVerdict } from '../../../utils/sequencing';
import { citation, downloads, summary } from '../../../utils/citations.mjs';
import { preview } from '../../../utils/social-card.mjs';

const assets = [...downloads, {name:'preview.png', mime:'image/png'}];

export async function getStaticPaths() {
  const stories = await getHomeCases();
  return stories.flatMap(story => assets.map(asset => ({
    params: {slug:story.ledger.slug, asset:asset.name}, props: {story, asset}
  })));
}

export const GET: APIRoute = async ({site, props}) => {
  const {story, asset} = props;
  const origin = site ?? SITE_ORIGIN;
  const verdict = humanizeVerdict(story.ledger.verdict);
  if (asset.name === 'preview.png') {
    const png = await preview(story,verdict);
    return new Response(new Uint8Array(png), {headers:{'Content-Type':asset.mime}});
  }
  const text = asset.name === 'summary.txt'
    ? summary(story,origin,verdict)
    : citation(story,origin)[asset.name === 'citation.bib' ? 'bib' : 'ris'];
  return new Response(text, {headers:{'Content-Type':asset.mime+'; charset=utf-8'}});
};
