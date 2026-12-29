import fs from 'node:fs';
import path from 'node:path';
import {teams,root,roster,working} from './catalog.mjs';
import {fileURLToPath} from 'node:url';

export function prompts(rows){
  return teams.map(team=>{
    const count=rows.filter(r=>r.team===team).length;
    const text=`You are Astra Team ${team} for Anticitogenesis. Work directly in the existing shared M:/anticitogenesis checkout. Read AGENTS.md, artwork/README.md and artwork/teams/${team}.json. Run npm run art -- start ${team}. Complete all ${count} assigned investigations in one continuous pass. Do not stop between cases or wait for approval.

Work only under scratch/artwork/${team}/. Keep finished work. For each case read its monograph, ledger and editorial copy. Inspect the six sourced examples in scratch/artwork/pilots.png. Find and visually verify authentic, relevant source images, favoring reusable material. No AI imagery or generative editing. Make an individual 2:1 editorial collage around one evidenced clue. Record URLs, credits, alt text, role, rights and evidence in copy.json. Keep uncertain rights pending. Design with the shared toolkit and your own design.mjs. Render each with npm run art -- render ${team} CASE-XXXX. Inspect inspect.png and output/large.webp, refine, then run npm run art -- finish ${team} CASE-XXXX --inspected.

If genuinely blocked, record a specific reason with npm run art -- hold ${team} CASE-XXXX "reason" and continue. Never fabricate images, sources or permissions. No shared edits, imports, builds, commits, pushes, deployments or external submissions. End with npm run art -- check ${team} and report totals, held IDs, rights questions and any factual discrepancies. Finish the whole manifest.`;
    return {team,count,text};
  });
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const list=prompts(roster());
  fs.mkdirSync(working,{recursive:true});
  fs.writeFileSync(path.join(root,'artwork/HANDOFFS.md'),'# Astra artwork assignments\n\nSend one block per chat in the same checkout.\n\n'+list.map(p=>'## Team '+p.team+'\n\n'+p.text+'\n').join('\n'));
  for(const p of list)fs.writeFileSync(path.join(working,'Team-'+p.team+'.txt'),p.text+'\n');
}
