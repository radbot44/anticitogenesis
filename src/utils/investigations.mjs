import {isLoop} from './editorial.mjs';

// Treat archives as access paths to a work. Keep meaningful query parameters,
// path case and diacritics so unrelated articles don't collapse into one.
export function sourceKey(raw){
  const original=raw.trim().replace(/^https?:\/\/web\.archive\.org\/web\/[^/]+\//i,'');
  const url=new URL(original);
  for(const key of [...url.searchParams.keys()]){
    if(/^(utm_.*|fbclid|gclid)$/i.test(key)) url.searchParams.delete(key);
  }
  url.searchParams.sort();
  return url.host.replace(/^www\./,'')+url.pathname.replace(/\/+$/,'')+url.search;
}

const wording=text=>text?.normalize('NFKC').toLowerCase().replace(/[’‘']/gu,'')
  .replace(/[^\p{Letter}\p{Number}]+/gu,' ').trim() || '';

export function validateInvestigations(ledgers,copy,entries=[]){
  const records=new Map(ledgers.map(l=>[l.case_id,l]));
  const bySlug=new Map(ledgers.map(l=>[l.slug,l.case_id]));
  const parent=id=>copy.get(id)?.mergedInto ?? id;
  const seen=new Map();
  const errors=[];
  const source=l=>l.timeline.t1_external_source;
  const match=(id,url,kind,value)=>{
    if(!value) return;
    const key=JSON.stringify([sourceKey(url),kind,value]);
    const other=seen.get(key);
    if(other && parent(other)!==parent(id)){
      errors.push('Possible duplicate investigation '+id+' and '+other+
        ' (same source and '+kind+'). Review together before publication.');
    }else seen.set(key,id);
  };
  for(const l of ledgers){
    const id=l.case_id, target=copy.get(id)?.mergedInto;
    const outside=source(l), passage=wording(outside.verbatim_echo_quote);
    if(target){
      const primary=records.get(target);
      if(!primary || target===id || parent(target)!==target ||
        !passage || passage!==wording(source(primary).verbatim_echo_quote) ||
        sourceKey(outside.url)!==sourceKey(source(primary).url) ||
        outside.verified_true_pub_date_iso!==source(primary).verified_true_pub_date_iso ||
        l.verdict!==primary.verdict || !isLoop(l.verdict) || l.pageid===primary.pageid)
        errors.push('Invalid investigation merge '+id+' into '+target);
    }
    match(id,outside.url,'quoted passage',passage);
    match(id,outside.url,'claim',wording(l.claim_text));
  }
  for(const e of entries){
    if(!e.monograph_slug && e.t1_url && /^https?:\/\//i.test(e.t1_url))
      match(e.cito_id,e.t1_url,'claim',wording(e.claim_text));
    if(e.monograph_slug && !bySlug.has(e.monograph_slug)) errors.push('Missing record '+e.monograph_slug);
  }
  return errors;
}

export function groupInvestigations(records,copy){
  const members=new Map();
  for(const r of records){
    const parent=copy.get(r.caseId)?.mergedInto;
    if(!parent) continue;
    if(!members.has(parent)) members.set(parent,[]);
    members.get(parent).push(r);
  }
  return records.filter(r=>!copy.get(r.caseId)?.mergedInto).map(r=>{
    const records=[r,...members.get(r.caseId)??[]];
    const wikiStatus=records.every(v=>v.wikiStatus===r.wikiStatus)?r.wikiStatus:'MIXED';
    return {...r,records,wikiStatus};
  });
}
