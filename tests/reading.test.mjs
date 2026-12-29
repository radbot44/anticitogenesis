import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parseLibrary,choose,updateCatalog} from '../src/reading/library.mjs';
import {recommend} from '../src/reading/discovery.mjs';
import {prepareNarrative} from '../src/reading/narratives.mjs';
import {catalog} from '../scripts/artwork/catalog.mjs';
import {editorial} from '../src/utils/editorial.mjs';

test('reading history handles invalid, merged and newly published entries',()=>{
  assert.deepEqual(parseLibrary('not json').items,{});
  const data=parseLibrary(JSON.stringify({items:{'CASE-0176':{saved:12,opened:13,progress:5},bad:{}},known:['CASE-0176'],last:10}));
  const stories=[{id:'CASE-0175',aliases:['CASE-0176']},{id:'CASE-0200'}];
  updateCatalog(data,stories,2000000);
  assert.deepEqual(Object.keys(data.items),['CASE-0175']);
  assert.equal(data.items['CASE-0175'].saved,12);
  assert.equal(data.items['CASE-0175'].progress,1);
  assert.deepEqual(data.fresh,['CASE-0200']);
  updateCatalog(data,stories,2000001);
  assert.deepEqual(data.fresh,['CASE-0200']);
  updateCatalog(data,stories,5000000);
  assert.deepEqual(data.fresh,[]);
  assert.deepEqual(updateCatalog(parseLibrary(null),stories,5000).fresh,[]);
});
test('discovery skips current, visited and read entries and handles exhausted or empty results',()=>{
  const pool=['a','b','c','d'].map(id=>({id}));
  const items={a:{read:true,opened:10},b:{opened:1}};
  assert.equal(choose(pool,items,'c').id,'d');
  assert.equal(choose(pool.slice(0,3),items,'c').id,'b');
  items.b.read=true;
  assert.equal(choose(pool.slice(0,2),items).id,'b');
  assert.equal(choose(pool.slice(0,1),items,'a'),undefined);
  assert.equal(choose([],items),undefined);
});
test('relationships point to canonical articles and take precedence over broad subjects',()=>{
  const copy=editorial(process.cwd());
  const all=catalog().map(s=>({...s,...copy.get(s.id),caseId:s.id}));
  const ids=new Set(all.map(s=>s.caseId));
  for(const list of Object.values(JSON.parse(fs.readFileSync('src/reading/connections.json','utf8')))){
    assert.ok(list.length>=2&&new Set(list).size===list.length);
    for(const n of list)assert.ok(ids.has('CASE-'+String(n).padStart(4,'0')));
  }
  const first=id=>recommend(all.find(s=>s.caseId===id),all)[0];
  assert.equal(first('CASE-0174').other.id,'CASE-0120');
  assert.equal(first('CASE-0129').reason,'Anime in translation');
  for(const s of all)assert.ok(recommend(s,all).slice(0,3).every(r=>r.score>0 && r.other!==s));
});
test('a story can reuse a unique monograph link alongside timeline evidence',()=>{
  const ledger=JSON.parse(fs.readFileSync('public/ledgers/kfar-hounah.json','utf8'));
  const ref={phrase:'report',reference:'the report'};
  const source='[the report](https://example.org/report.pdf#page=6)';
  const edit={phrase:'edit',step:'origin'};
  const check=(markdown,links=[edit,ref])=>prepareNarrative({
    byline:'Test',paragraphs:[{text:'An edit and a report.',links}]
  },[{ledger,markdown}]);
  assert.equal(check(source).paragraphs[0].parts[3].href,'https://example.org/report.pdf#page=6');
  for(const bad of ['',source+' '+source,source.replace('https','javascript')])
    assert.throws(()=>check(bad),/Unknown or ambiguous/);
  assert.throws(()=>check(source,[ref]),/Link the story/);
  assert.throws(()=>check(source,[{...ref,step:'snapshot'}]),/Choose one/);
});

test('reader prose can reference only events from its own investigation',()=>{
  const ledger=JSON.parse(fs.readFileSync('public/ledgers/kfar-hounah.json','utf8'));
  const check=(link)=>prepareNarrative({byline:'Test',paragraphs:[{text:'Open the edit.',links:[link]}]},[{ledger}]);
  const link={phrase:'the edit',step:'origin'};
  assert.equal(check(link).paragraphs[0].parts[1].event.url,ledger.timeline.t0_origin.diff_url);
  for(const bad of [{slug:'unknown'},{step:'missing'},{phrase:'absent'},{url:'external'}])
    assert.throws(()=>check({...link,...bad}));
});
