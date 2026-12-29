import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { sourceFor, groupSources } from '../src/utils/sources.mjs';

test('source pages reconcile known labels without collapsing titles sharing a host', () => {
  const lookup = publisher_or_work => sourceFor({publisher_or_work,url:'https://books.google.com/'});
  assert.deepEqual(lookup(' CBR  '),lookup('Comic Book Resources (CBR)'));
  assert.deepEqual(lookup('Classic Rock History'),lookup('ClassicRockHistory.com'));
  assert.equal(lookup('Screen Rant (Tamara Jude)').href,'/sources/screen-rant/');
  assert.notEqual(lookup('ComicBook.com').slug,lookup('Comic Book Resources').slug);
  assert.notEqual(lookup('一').slug,lookup('二').slug);
  assert.throws(()=>groupSources(['A*B','A-B'].map(publisher_or_work=>({
    ledger:{timeline:{t1_external_source:{publisher_or_work}}}
  }))),/collision/);
});

test('the publication timeline puts unverified sources last and excludes them from date ranges',()=>{
  const stories = ['2008',null,'2007-03'].map((verified_true_pub_date_iso,i)=>({
    caseId:String(i),pattern:'Dates',subject:'History',
    ledger:{verdict:'NEEDS_REVIEW',timeline:{
      t1_external_source:{publisher_or_work:'Test',verified_true_pub_date_iso,stated_pub_date_iso:'2026-01-01'}
    }}
  }));
  const [group]=groupSources(stories);
  assert.equal(group.span,'2007–2008');
  assert.deepEqual(group.stories.map(s=>s.caseId),['0','2','1']);
  assert.equal(groupSources([stories[1]])[0].span,'');
  assert.deepEqual(group.findings,[['NEEDS_REVIEW',3]]);
});

test('every published ledger contributes to its own source page exactly once',()=>{
  const stories=fs.readdirSync('public/ledgers').filter(file=>file.endsWith('.json')).map(file=>{
    const ledger=JSON.parse(fs.readFileSync('public/ledgers/'+file,'utf8'));
    return {ledger,caseId:ledger.case_id,pattern:'Other',subject:'Other'};
  });
  const groups=groupSources(stories);
  assert.equal(groups.flatMap(g=>g.stories).length,stories.length);
  assert.equal(new Set(groups.map(g=>g.slug)).size,groups.length);
  for(const group of groups) {
    assert.match(group.href,/^\/sources\/[a-z0-9-]+\/$/);
    assert.equal(group.findings.reduce((n,[,count])=>n+count,0),group.stories.length);
    for(const s of group.stories) assert.equal(sourceFor(s.ledger.timeline.t1_external_source).href,group.href);
  }
});
