import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import {groupInvestigations,sourceKey,validateInvestigations} from '../src/utils/investigations.mjs';
import {trailFor} from '../src/utils/evidence.mjs';
import {changes} from '../src/utils/changes.mjs';
import {editorial} from '../src/utils/editorial.mjs';

const ledgers=fs.readdirSync('public/ledgers').filter(f=>f.endsWith('.json'))
  .map(file=>JSON.parse(fs.readFileSync('public/ledgers/'+file,'utf8')))
  .filter(l=>['CASE-0175','CASE-0176'].includes(l.case_id));
const copy=editorial('.');

test('duplicate detection recognizes a source through archive and tracking variations',()=>{
  const [a,b]=structuredClone(ledgers);
  assert.equal(ledgers.length,2);
  const source=b.timeline.t1_external_source;
  source.url='https://web.archive.org/web/20201103000000/'+source.url+'?utm_medium=rss#x';
  source.verbatim_echo_quote=source.verbatim_echo_quote.toUpperCase().replaceAll(' ','   ');
  assert.match(validateInvestigations([a,b],new Map()).join(),/quoted passage/);
  source.verbatim_echo_quote='Another passage on a different topic';
  assert.deepEqual(validateInvestigations([a,b],new Map()),[]);
  b.claim_text=a.claim_text;
  assert.match(validateInvestigations([a,b],new Map()).join(),/same source and claim/);
  assert.notEqual(sourceKey('https://example.org/?id=1'),sourceKey('https://example.org/?id=2'));
});

test('reviewed merge keeps both paths and emits one publication',()=>{
  assert.deepEqual(validateInvestigations(ledgers,copy),[]);
  const records=ledgers.map(ledger=>({ledger,caseId:ledger.case_id,pubDate:new Date('2026-12-28'),href:ledger.slug}));
  const stories=groupInvestigations(records,copy);
  assert.equal(stories.length,1);
  assert.equal(stories[0].caseId,'CASE-0175');
  assert.deepEqual(trailFor(stories[0]).rows.map(e=>e.day.slice(0,4)),['2005','2015','2016','2018','2026']);
  assert.equal(changes(stories).filter(e=>e.kind==='published').length,1);
  records[0].wikiStatus='FIXED';
  assert.equal(groupInvestigations(records,copy)[0].wikiStatus,'MIXED');
  for(const target of ['CASE-0176','CASE-9999']){
    assert.match(validateInvestigations(ledgers,new Map([['CASE-0176',{mergedInto:target}]])).join(),/Invalid investigation merge/);
  }
});
