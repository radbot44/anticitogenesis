import {trailFor, revision} from './evidence.mjs';
import {statusLabels} from './observations.mjs';

export const downloads = [
  {name:'summary.txt', label:'Summary (.txt)', mime:'text/plain'},
  {name:'citation.bib', label:'BibTeX', mime:'application/x-bibtex'},
  {name:'citation.ris', label:'RIS', mime:'application/x-research-info-systems'}
];

const line = value => value.replace(/\s+/g, ' ').trim();
const texSymbols = {
  '\\':'\\textbackslash{}', '~':'\\textasciitilde{}', '^':'\\textasciicircum{}'
};
const tex = value => value.replace(/[\\$%#_&{}^~]/g, ch => texSymbols[ch] ?? '\\'+ch);

// Keep publication, source and audit dates distinct. Credit the displayed byline.
export function citation(story, site) {
  const date = story.pubDate.toISOString().slice(0,10);
  const title = line(story.title);
  const author = line(story.author);
  const id = story.caseId;
  const ids=story.records?.map(r=>r.caseId).join(', ') || id;
  const url = new URL(story.href,site).href;
  const corporate = author.startsWith('Anticitogenesis');
  const text = author+'. “'+title+'” Anticitogenesis, '+date+'. '+ids+'. '+url;
  const bib = [
    '@misc{anticitogenesis-'+id.toLowerCase()+',',
    '  author = {'+(corporate ? '{'+tex(author)+'}' : tex(author))+'},',
    '  title = {{'+tex(title)+'}},',
    '  year = {'+date.slice(0,4)+'},',
    '  date = {'+date+'},',
    '  publisher = {Anticitogenesis},',
    '  note = {'+ids+'},',
    '  url = {'+url+'}',
    '}', ''
  ].join('\n');
  const ris = [
    'TY  - ELEC', 'TI  - '+title, 'AU  - '+author+(corporate ? ',' : ''),
    'PY  - '+date.slice(0,4), 'DA  - '+date.replaceAll('-','/'),
    'PB  - Anticitogenesis', 'ID  - '+id, ...(ids!==id?['N1  - '+ids]:[]), 'UR  - '+url, 'ER  - ', ''
  ].join('\r\n');
  return {text, bib, ris, url};
}

export function summary(story, site, verdict) {
  const {ledger} = story;
  const {rows, bridges} = trailFor(story);
  const {text, url} = citation(story,site);
  const evidence = event => [
    [event.day || 'Date unverified',event.name,event.by].join(' · '),
    event.note, event.url
  ].filter(Boolean).join('\n');
  return [
    text, story.summary,
    [verdict,story.explanation,ledger.red_team_audit.summary].filter(Boolean).join('\n'),
    'Evidence trail', ...rows.map(evidence),
    !ledger.timeline.t2_launder_attachment && 'No return citation established.',
    bridges.length && 'Related sources', ...bridges.map(evidence),
    ...(story.records || [story]).flatMap(({caseId,checked,head,wikiStatus,reviewNote,ledger})=>[
    caseId+' · '+ledger.wikipedia_article,
    checked && head
      ? 'Wikipedia status on '+checked.slice(0,10)+' · '+statusLabels[wikiStatus]+'\n'+revision(head.revid)
      : 'No current Wikipedia observation for this evidence version.',
    reviewNote,
    'Evidence ledger · '+new URL('/ledgers/'+ledger.slug+'.json',url).href,
    'Research SHA-256 · '+ledger.sha256_fingerprint]),
    'Original investigation · CC BY 4.0 · https://creativecommons.org/licenses/by/4.0/'
  ].filter(Boolean).join('\n\n')+'\n';
}
