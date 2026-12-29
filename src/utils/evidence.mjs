import {isLoop} from './editorial.mjs';

export const revision = id => 'https://en.wikipedia.org/w/index.php?oldid=' + id;

// Display only. Keep the original transcription available alongside this reading view.
export function readable(s) {
  return s?.replace(/<!--[\s\S]*?-->/g,'').replace(/<ref\b[^>]*\/>|<ref\b[^>]*>[\s\S]*?<\/ref>/gi,'')
    .replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g,'$1').replace(/'{2,5}/g,'')
    .replace(/\{\{(?:citation needed|fact|cn|by whom|failed verification)\b[^}]*}}/gi,'')
    .replace(/&nbsp;/g,' ').replace(/&mdash;/g,'—').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
}

export function eventsFor(story) {
  const {ledger, t3} = story;
  const {t0_origin:a,t1_minus_1d_snapshot:b,t1_external_source:c,t2_launder_attachment:d, intermediate_bridges=[]} = ledger.timeline;
  const closed = isLoop(ledger.verdict);
  const page = ledger.wikipedia_article;
  const rows = [
    {key:'origin', name:'Wikipedia edit', day:a.timestamp.slice(0,10), by:a.wikipedia_article || page, url:a.diff_url,
      text:readable(a.verbatim_clause), label:'Inspect edit', raw:a.verbatim_clause},
    {key:'snapshot', name:'Wikipedia comparison', day:b.timestamp.slice(0,10), by:b.wikipedia_article || page,
      url:revision(b.revid), text:readable(b.verbatim_clause), label:'See revision', raw:b.verbatim_clause,
      note:b.had_citation_needed_tag ? 'A request for a citation was present.' : ''},
    {key:'source',name:'Outside publication',day:c.verified_true_pub_date_iso,by:c.publisher_or_work,url:c.url,
      text:c.verbatim_echo_quote || 'No verified excerpt available.',note:c.title,label:'Read source'},
  ];
  if (d) rows.push({key:'return',name:closed?'Cited back':'Reference added',day:d.timestamp.slice(0,10),by:page,
    text:d.secondary_propagation_note || d.edit_comment || 'Inspect the revision to see the placement of the reference.',
    url:d.diff_url,label:'Inspect citation'});
  if (t3) rows.push({key:'removal',name:'Citation removed',day:t3.timestamp.slice(0,10),by:page,
    text:story.reviewNote || (ledger.timeline.t3_remediation?.revid===t3.revid && ledger.timeline.t3_remediation.note) || 'The citation no longer accompanied this claim.',
    url:t3.diff_url,label:'Inspect removal'});
  const bridges = intermediate_bridges.map((item,i)=>({key:'bridge-'+i,name:'Related evidence',day:item.date,
    by:item.source,text:item.verbatim_quote,note:item.note,url:item.url,label:'Check source'}));
  // Keep undated sources in evidence order, with related records explicitly separate.
  return {rows, bridges, closed};
}

// One publication can connect multiple pages. Keep each pre-publication
// snapshot for comparison, but plot the outside publication only once.
export function trailFor(story) {
  const base=eventsFor(story);
  if(!story.records || story.records.length===1) return base;
  const rows=[], bridges=[];
  for(const record of story.records){
    const events=eventsFor(record);
    const suffix=record.caseId===story.caseId?'':'-'+record.caseId;
    for(const event of events.rows){
      if(event.key==='snapshot' || (event.key==='source' && suffix)) continue;
      const name=event.key==='source' ? event.by :
        ({origin:'Claim on ',return:'Cited on ',removal:'Removed from '})[event.key]+event.by;
      rows.push({...event,kind:event.key,key:event.key+suffix,name});
    }
    bridges.push(...events.bridges.map(e=>({...e,key:e.key+suffix})));
  }
  rows.sort((a,b)=>a.day.localeCompare(b.day));
  return {...base,rows,bridges};
}

// Align the two excerpts in order, preserving punctuation. A shared run (or a
// distinctive long word/number) is a reading aid, never a finding of copying.
export function comparison(left,right) {
  const split = s => (s.match(/[\p{L}\p{N}]+|[^\p{L}\p{N}]+/gu)||[]).map(text=>({text,kind:''}));
  const parts = [split(left),split(right)];
  const [a,b] = parts.map(tokens=>tokens.filter(x=>/[\p{L}\p{N}]/u.test(x.text)).slice(0,600));
  const table = Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
  for(let i=a.length-1;i>=0;i--) for(let j=b.length-1;j>=0;j--)
    table[i][j] = a[i].text.toLowerCase()===b[j].text.toLowerCase()
      ? table[i+1][j+1]+1 : Math.max(table[i+1][j],table[i][j+1]);
  let i=0,j=0;
  while(i<a.length && j<b.length) {
    if(a[i].text.toLowerCase()===b[j].text.toLowerCase()) {
      a[i++].kind=b[j++].kind='same';
    } else if(table[i+1][j]>=table[i][j+1]) i++;
    else j++;
  }
  for(const words of [a,b]) {
    for(const [n,w] of words.entries()) {
      if(w.kind && w.text.length<5 && !/\d/.test(w.text) && !words[n-1]?.kind && !words[n+1]?.kind) w.kind='';
    }
    for(const w of words) if(!w.kind && (w.text.length>3 || /\d/.test(w.text))) w.kind='different';
  }
  return parts;
}
