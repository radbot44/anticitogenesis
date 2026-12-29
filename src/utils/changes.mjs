// Historical edits and observations are distinct. A later live revision can
// bound a reappearance without identifying the edit that restored the source.
export const kinds = {
  published:'Investigation published', revised:'Finding changed', reviewed:'Evidence updated',
  removed:'Removed after audit', earlier:'Removed before audit', returned:'Seen again'
};

// A review records its incoming verdict. The next review (or the current
// ledger) supplies the outcome, even for multiple reviews on the same date.
export function reviewHistory(ledger) {
  const history=ledger.review_history ?? [];
  return history.map((r,i)=>({
    ...r, sequence:i+1, latest:i===history.length-1,
    verdict:history[i+1]?.previous_verdict ?? ledger.verdict
  })).reverse();
}

export function changes(stories, entries=[]) {
  const rows = [];
  const catalogOnly=entries.filter(e=>!e.monograph_slug && e.review_history?.length).map(e=>({
    caseId:e.cito_id, title:e.wikipedia_article, href:'/packs/?q='+e.cito_id, ledger:e
  }));
  const records=stories.flatMap(story=>[story,...(story.records || []).slice(1).map(r=>({
    ...r,href:story.href,title:story.title,companion:true
  }))]);
  for (const s of [...records,...catalogOnly]) {
    const {ledger:l,caseId,title,href} = s;
    const add = (kind,date,text,anchor='',extra={}) => rows.push({
      id:[caseId,kind,date.slice(0,10),extra.key || '1'].join('-'),
      kind,date:date.slice(0,10),text,title,caseId,href:href+anchor,
      label:kinds[kind],article:l.wikipedia_article,records:(s.records??[]).map(r=>r.caseId),...extra
    });
    for(const r of reviewHistory(l)) {
      const changed=r.previous_verdict!==r.verdict;
      add(changed?'revised':'reviewed', r.date, r.findings[0], s.pubDate?'#finding':'',
        {key:String(r.sequence),previous:r.previous_verdict,verdict:r.verdict,latest:r.latest});
    }
    if(!s.pubDate) continue;
    if(!s.companion) add('published',s.pubDate.toISOString(),s.summary);
    const record=s.records?.[0] ?? s;
    const intervals = new Map((record.intervals || []).map(e=>[e.removed.revid,e]));
    if(record.t3 && !intervals.has(record.t3.revid)) intervals.set(record.t3.revid,{removed:record.t3});
    for(const {removed,present,observed_at} of intervals.values()) {
      const earlier=removed.timestamp<l.red_team_audit.reviewed_at;
      add(earlier?'earlier':'removed',removed.timestamp,
        'The reference no longer accompanied the checked claim on '+l.wikipedia_article+'.',
        '#finding',{key:String(removed.revid),link:'https://en.wikipedia.org/w/index.php?diff='+removed.revid+'&oldid='+removed.parentid});
      if(present) add('returned',observed_at,
        'The reference was present again by revision '+present.revid+'. The comparison spans the interval since removal.',
        '#finding',{key:String(present.revid),link:'https://en.wikipedia.org/w/index.php?diff='+present.revid+'&oldid='+removed.revid});
    }
  }
  return rows.sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));
}
