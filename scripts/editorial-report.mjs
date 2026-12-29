import fs from 'node:fs';
import { editorial, features } from '../src/utils/editorial.mjs';

const records = fs.readdirSync('public/ledgers').filter(f=>f.endsWith('.json'))
  .map(file=>JSON.parse(fs.readFileSync('public/ledgers/'+file,'utf8')));
const copy = editorial('.', new Set(records.map(c=>c.case_id)));
const cases = records.filter(c=>!copy.get(c.case_id)?.mergedInto);
const groups = {
  'Needs display copy': cases.filter(c=>!copy.has(c.case_id)),
  'New nominations for homepage review': cases.filter(c=>copy.get(c.case_id)?.suggestFeature &&
    !features.includes(c.case_id) && c.verdict==='CERTIFIED_CITOGENESIS'),
  'Inactive homepage slots': cases.filter(c=>features.includes(c.case_id) &&
    (!copy.has(c.case_id) || c.verdict!=='CERTIFIED_CITOGENESIS'))
};
const lines = ['## Editorial coverage', (cases.length-groups['Needs display copy'].length)+' of '+cases.length+' investigations have display copy.'];
for(const [label,rows] of Object.entries(groups)) {
  lines.push('', '### '+label+' ('+rows.length+')', ...rows.map(c=>'- '+c.case_id+' · '+c.slug));
}
const report = lines.join('\n')+'\n';
process.stdout.write(report);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
