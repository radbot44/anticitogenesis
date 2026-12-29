import test from 'node:test';
import assert from 'node:assert/strict';
import {citation, summary} from '../src/utils/citations.mjs';
import {preview} from '../src/utils/social-card.mjs';

const site='https://project.example';
const story={
  caseId:'CASE-0001', href:'/cases/example/', pubDate:new Date('2026-12-14'),
  author:'Anticitogenesis Forensic Desk', title:'A 5% rise in R&D, or a $5 typo?',
  summary:'A test finding.', explanation:'A number changed.',
  ledger:{
    slug:'example', wikipedia_article:'Example', verdict:'STAGE_1_OPEN_ECHO',
    red_team_audit:{summary:'An external echo was found.'}, sha256_fingerprint:'a'.repeat(64),
    timeline:{
      t0_origin:{timestamp:'2010-02-01',diff_url:'https://en.wikipedia.org/?diff=120'},
      t1_minus_1d_snapshot:{timestamp:'2011-05-21',revid:150},
      t1_external_source:{publisher_or_work:'Daily Example',verified_true_pub_date_iso:null,url:'https://paper.example/item'},
      t2_launder_attachment:null
    }
  }
};

test('citation formats preserve the publication date, byline, escaped headline and stable URL',()=>{
  const {text, bib, ris, url}=citation(story,site);
  assert.equal(url,site+story.href);
  for(const form of [text,bib,ris]) {
    assert.ok(form.includes(url) && form.includes(story.caseId));
    assert.ok(form.includes(story.author));
    assert.ok(!form.includes('2010'));
  }
  assert.ok(bib.includes('author = {{Anticitogenesis Forensic Desk}}'));
  assert.ok(bib.includes('5\\% rise in R\\&D, or a \\$5 typo?'));
  assert.ok(ris.startsWith('TY  - ELEC\r\n') && ris.endsWith('ER  - \r\n'));
  assert.ok(ris.includes('DA  - 2026/12/14'));
  assert.ok(citation({...story,author:'A. Writer'},site).bib.includes('author = {A. Writer}'));
});

test('summary retains missing dates, missing return and the revision used for comparison',()=>{
  const record=summary(story,site,'Open echo');
  for (const value of ['Date unverified','No return citation established','No current Wikipedia observation',
    'oldid=150',story.explanation,story.ledger.sha256_fingerprint]) assert.ok(record.includes(value));
  assert.doesNotMatch(record,/undefined|null|Cited back/);
});

test('build-time social card generator emits distinct 1200×630 PNGs for different headlines',async()=>{
  const png=await preview(story,'Open echo');
  assert.equal(png.toString('ascii',1,4),'PNG');
  assert.equal(png.readUInt32BE(16),1200);
  assert.equal(png.readUInt32BE(20),630);
  const alternative=await preview({...story,title:'A different title with a macron in Ryū'},'Open echo');
  assert.ok(!png.equals(alternative));
});
