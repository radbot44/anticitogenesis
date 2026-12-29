import fs from 'node:fs';
import {editorial} from './src/utils/editorial.mjs';
import { defineConfig } from 'astro/config';
import { validateSite } from './scripts/validate-site.mjs';

const siteUrl = process.env.SITE_URL || 'https://atcg.callahan.here';

function anticitogenesisBuildGate() {
  return {
    name: 'anticitogenesis-schema-and-invariant-gate',
    hooks: {
      'astro:build:done': ({dir})=>{
        // Cloudflare serves a permanent redirect. The static page also
        // redirects on other hosts, including offline previews.
        const cases=fs.readdirSync('public/ledgers').filter(f=>f.endsWith('.json'))
          .map(f=>JSON.parse(fs.readFileSync('public/ledgers/'+f,'utf8')));
        const slugs=new Map(cases.map(l=>[l.case_id,'/cases/'+l.slug]));
        const rules=[];
        for(const [id,row] of editorial(process.cwd())) {
          if(!row.mergedInto) continue;
          const from=slugs.get(id),to=slugs.get(row.mergedInto);
          rules.push(from+' '+to+'/ 301',from+'/ '+to+'/ 301',from+'/* '+to+'/:splat 301');
        }
        if(rules.length) fs.writeFileSync(new URL('_redirects',dir),rules.join('\n')+'\n');
      },
      'astro:build:start': () => {
        const result = validateSite();
        if (!result.ok) {
          const msg = result.errors.map((e) => `  - ${e}`).join('\n');
          throw new Error(`Anticitogenesis pre-build gate failed (${result.errors.length} error(s)):\n${msg}`);
        }
        console.log(
          `[Anticitogenesis Gate] Verified ${result.stats.monographs} case monographs, ${result.stats.packEntries} pack entries (${result.stats.circularFindings} circular/citogenesis findings, ${result.stats.negativeControls} negative controls).`
        );
      },
    },
  };
}

export default defineConfig({
  site: siteUrl,
  output: 'static',
  integrations: [anticitogenesisBuildGate()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
