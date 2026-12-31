import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import {editorial, eligible, features, isLoop, sourceDomain} from '../src/utils/editorial.mjs';
import {comparison, eventsFor, readable} from '../src/utils/evidence.mjs';
import {observation} from '../src/utils/observations.mjs';

const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const cases=fs.readdirSync('public/ledgers').filter(f=>f.endsWith('.json')).map(f=>read('public/ledgers/'+f));
const snapshot=read('public/observations.json');

test('features require the selected verdict and an edited headline',()=>{
  assert.equal(features.length,new Set(features).size);
  const copy=editorial('.',new Set(cases.map(c=>c.case_id)));
  const stories=cases.map(ledger=>({ledger,edited:copy.has(ledger.case_id)}));
  const [first]=eligible(stories);
  assert.ok(first);
  const echo=eligible(stories).find(s=>s.ledger.verdict==='CIRCULAR_TEXTUAL_ECHO');
  assert.ok(echo);
  assert.deepEqual(eligible([{...echo,ledger:{...echo.ledger,verdict:'CERTIFIED_CITOGENESIS'}}]),[]);
  assert.deepEqual(eligible([{...echo,ledger:{...echo.ledger,case_id:'CASE-9999'},suggestFeature:true}]),[]);
  assert.deepEqual(eligible([{...echo,edited:false}]),[]);
  assert.deepEqual(eligible([{...first,edited:false}]),[]);
  for (const verdict of ['NEEDS_REVIEW','TRAP_F_PARTIAL_OR_DRIFTED_REF','CIRCULAR_TEXTUAL_ECHO']) {
    assert.deepEqual(eligible([{...first,ledger:{...first.ledger,verdict}}]),[]);
  }
});

test('editorial copy rejects duplicate IDs, invalid topics, and unknown cases', t=>{
  fs.mkdirSync('scratch',{recursive:true});
  const root=fs.mkdtempSync(path.join('scratch','copy-'));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const dir=path.join(root,'src/editorial');
  fs.mkdirSync(dir,{recursive:true});
  const save=(file,subject)=>fs.writeFileSync(path.join(dir,file),JSON.stringify({
    'CASE-0001':{headline:'An example',teaser:'A concrete teaser',pattern:'Dates',subject}
  }));
  save('one.json','Other');
  assert.throws(()=>editorial(root),/classification/);
  save('one.json','Music');
  assert.throws(()=>editorial(root,new Set()),/unknown/);
  save('two.json','Music');
  assert.throws(()=>editorial(root),/duplicate/);
});

test('every finding type preserves its own evidence stages',()=>{
  const seen=new Set();
  for(const ledger of cases) {
    const status=observation(ledger,snapshot);
    const {rows,closed}=eventsFor({ledger,...status});
    seen.add(ledger.verdict);
    const timeline=ledger.timeline;
    assert.equal(rows[2].day,timeline.t1_external_source.verified_true_pub_date_iso);
    assert.equal(rows.some(r=>r.key==='return'),!!timeline.t2_launder_attachment);
    assert.equal(rows.some(r=>r.key==='removal'),!!status.t3);
    assert.equal(closed,isLoop(ledger.verdict));
    if(!closed) assert.ok(!rows.some(r=>r.name==='Cited back'));
    for (const row of rows) assert.match(row.url,/^https?:\/\//);
  }
  assert.ok(seen.has('NEEDS_REVIEW') && seen.has('STAGE_1_OPEN_ECHO'));
});

test('comparison preserves original words and punctuation, including a numeric change',()=>{
  const a='They moved in 1950.', b='They moved in 1959.';
  const [before,after]=comparison(a,b);
  assert.equal(before.map(v=>v.text).join(''),a);
  assert.equal(after.map(v=>v.text).join(''),b);
  assert.equal(before.find(v=>v.text==='1950').kind,'different');
  assert.equal(after.find(v=>v.text==='moved').kind,'same');
  assert.equal(readable('[[Hunter|Gow]]{{cn|date=2017}}'),'Gow');
  assert.equal(sourceDomain('https://web.archive.org/web/20250304/https://www.example.org/foo'),'example.org');
});
