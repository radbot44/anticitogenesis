import assert from 'node:assert/strict';
import test from 'node:test';
import {changes} from '../src/utils/changes.mjs';

const story={
  caseId:'CASE-0001',title:'Example',href:'/cases/example/',summary:'A case',pubDate:new Date('2020-02-01'),
  ledger:{wikipedia_article:'An example',red_team_audit:{reviewed_at:'2020-02-01T00:00:00Z'},verdict:'NEEDS_REVIEW'}
};
const removed={revid:4,parentid:3,timestamp:'2020-01-03T00:00:00Z'};

test('removal, later observation and second removal have distinct links and dates',()=>{
  const t3={revid:15,parentid:14,timestamp:'2020-06-01T00:00:00Z'};
  const intervals=[
    {removed,present:{revid:9,timestamp:'2020-04-02T10:30:00Z'},observed_at:'2020-05-01T11:00:00Z'},
    {removed:t3}
  ];
  const events=changes([{...story,t3,intervals}]);
  assert.deepEqual(events.map(e=>e.kind),['removed','returned','published','earlier']);
  assert.equal(events[1].date,'2020-05-01');
  assert.match(events[1].link,/diff=9&oldid=4$/);
  assert.match(events[0].link,/diff=15&oldid=14$/);
  assert.deepEqual(changes([{...story,t3}]).map(e=>e.kind),['removed','published']);
});

test('same-day evidence updates report the verdict at each review and preserve unique feed IDs',()=>{
  const history=['CERTIFIED_CITOGENESIS','CIRCULAR_TEXTUAL_ECHO','NEEDS_REVIEW'].map(previous_verdict=>({
    previous_verdict,date:'2020-07-01',findings:['Comparison']
  }));
  const rows=changes([{...story,ledger:{...story.ledger,review_history:history}}]);
  assert.equal(new Set(rows.map(e=>e.id)).size,rows.length);
  assert.equal(rows.filter(e=>e.kind==='reviewed').length,1);
  assert.equal(rows.find(e=>e.previous==='CERTIFIED_CITOGENESIS').verdict,'CIRCULAR_TEXTUAL_ECHO');
});

test('pack reviews link directly to their audit row without duplicating case histories',()=>{
  const row={cito_id:'CITO-12345', wikipedia_article:'Film',verdict:'TRAP_A_ANACHRONISTIC_CITE',
    review_history:[{date:'2020-07-01',previous_verdict:'NEEDS_REVIEW',findings:['Earlier report']}]};
  const events=changes([], [row,{...row,monograph_slug:'full'}]);
  assert.equal(events.length,1);
  assert.equal(events[0].href,'/packs/?q=CITO-12345');
  assert.equal(events[0].kind,'revised');
});
