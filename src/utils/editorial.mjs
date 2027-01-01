import fs from 'node:fs';
import path from 'node:path';

export const subjects = ['Music','Film & TV','History','Science & nature','Sport','People','Places','Games','Culture','Technology','Food'];
export const collections = ['Public figures','Organizations & groups'];
export const patterns = ['Wording','Names & identities','Dates','Numbers','Attribution','Origins','Quotation','Translation'];
export const isLoop = v => ['CERTIFIED_CITOGENESIS','CIRCULAR_TEXTUAL_ECHO'].includes(v);

// The outbox may publish a case before an editor writes its display copy.
export function editorial(root, ids) {
  const dir = path.join(root, 'src/editorial');
  const entries = new Map();
  if (!fs.existsSync(dir)) return entries;
  for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
    const rows = JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'));
    if (!rows || Array.isArray(rows) || typeof rows !== 'object') throw Error(file + ': expected an object');
    for (const [id, row] of Object.entries(rows)) {
      if (!/^CASE-\d{4,5}$/.test(id) || entries.has(id) || (ids && !ids.has(id)))
        throw Error(file + ': duplicate or unknown case ' + id);
      if (typeof row?.mergedInto==='string' && /^CASE-\d{4,5}$/.test(row.mergedInto) && Object.keys(row).length===1) {
        entries.set(id,row);
        continue;
      }
      const allowed = ['headline','teaser','subject','pattern','collections','suggestFeature','explanation'];
      if (!row || typeof row !== 'object' || Array.isArray(row) || Object.keys(row).some(k=>!allowed.includes(k)) ||
          ('suggestFeature' in row && typeof row.suggestFeature !== 'boolean'))
        throw Error(file + ': invalid editorial fields for ' + id);
      const limits = {headline:85,teaser:210};
      if ('explanation' in row) limits.explanation = 500;
      for (const [field,limit] of Object.entries(limits)) {
        const text = row?.[field];
        if (typeof text !== 'string' || !text.trim() || [...text].length > limit || /[<>\x00-\x1f]/.test(text))
          throw Error(file + ': invalid ' + field + ' for ' + id);
      }
      if ('collections' in row && (!Array.isArray(row.collections) || row.collections.some(v => !collections.includes(v))))
        throw Error(file + ': invalid collection for ' + id);
      if (!subjects.includes(row.subject) || !patterns.includes(row.pattern))
        throw Error(file + ': invalid classification for ' + id);
      entries.set(id,row);
    }
  }
  return entries;
}

// Selection is editorial. Bind each slot to the finding the editor saw.
const selections = new Map([
  ['CASE-0192','CERTIFIED_CITOGENESIS'],
  ['CASE-0193','CIRCULAR_TEXTUAL_ECHO'],
  ['CASE-0194','CIRCULAR_TEXTUAL_ECHO'],
  ['CASE-0198','CERTIFIED_CITOGENESIS'],
  ...['CASE-0003','CASE-0075','CASE-0019','CASE-0072','CASE-0090',
      'CASE-0094','CASE-0032','CASE-0146','CASE-0182','CASE-0114','CASE-0184',
      'CASE-0187'].map(id=>[id,'CERTIFIED_CITOGENESIS']),
  ['CASE-0189','CIRCULAR_TEXTUAL_ECHO']
]);
export const features = [...selections.keys()];
export const selectedFor = (id, verdict) => isLoop(verdict) && selections.get(id) === verdict;
export function eligible(stories) {
  return features.map(id => stories.find(s => s.ledger.case_id === id))
    .filter(s => s?.edited && selectedFor(s.ledger.case_id, s.ledger.verdict));
}

export function sourceDomain(url) {
  const original = url.replace(/^https?:\/\/web\.archive\.org\/web\/[^/]+\//i,'');
  try { return new URL(original).hostname.replace(/^www\./,''); }
  catch { return ''; }
}
