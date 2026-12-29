import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import sharp from 'sharp';
import {assign,manifest,catalog,roster,teams} from '../scripts/artwork/catalog.mjs';
import {prompts} from '../scripts/artwork/prompts.mjs';
import {read,validateCopy,checkArtwork,verifyRecord,publishedArt,sizes,digest} from '../src/utils/artwork.mjs';

const batch=read('artwork/batch.json');
const rows=roster();
test('every primary investigation has a single owner, new cases do not reshuffle the batch',()=>{
  const jobs=prompts(rows);
  assert.equal(jobs.length,12);
  for(const job of jobs){
    assert.equal(job.count,batch.counts[job.team]);
    assert.ok(job.text.includes('artwork/teams/'+job.team+'.json'));
  }
  const manifests=Object.fromEntries(teams.map(t=>[t,read(manifest(t))]));
  const added=assign([...catalog(),{id:'CASE-99999'}],batch,manifests);
  assert.equal(added.at(-1).team,'New');
  assert.deepEqual(added.slice(0,-1),rows);
  manifests.B.cases[1]=manifests.A.cases[0];
  assert.throws(()=>assign(rows,batch,manifests),/repeated/);
});
test('six original sourced recipes link to real source metadata, no implicit publication',()=>{
  assert.equal(batch.pilots.length,6);
  for(const id of batch.pilots){
    validateCopy(read('artwork/examples/'+id+'.json'));
    assert.ok(fs.existsSync('artwork/examples/'+id+'.mjs'));
  }
  const pilot=read('artwork/examples/CASE-0129.json');
  assert.throws(()=>validateCopy(pilot,true),/rights/);
  for(const change of [{authentic:false},{sources:[]},{evidence:[]},{alt:''},{unknown:true}]){
    assert.throws(()=>validateCopy({...pilot,...change}));
  }
  for(const bad of [{file:'../photo.jpg'},{page:'javascript:alert(0)'},{page:'http://localhost/'},{role:'invented'}]){
    assert.throws(()=>validateCopy({...pilot,sources:[{...pilot.sources[0],...bad}]}));
  }
});
test('approved bundles require matching canonical IDs, WebP dimensions, digests and exact file list',async t=>{
  fs.mkdirSync('scratch',{recursive:true});
  const root=fs.mkdtempSync('scratch/art-test-');
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const id='CASE-0061',dir=path.join(root,'public/artwork',id);
  assert.equal(publishedArt(root,id),undefined);
  fs.mkdirSync(dir,{recursive:true});
  const copy=read('artwork/examples/'+id+'.json');
  const outputs={};
  for(const [name,width] of Object.entries(sizes)){
    const data=await sharp({create:{width,height:width/2,channels:3,background:'#cc6633'}}).webp().toBuffer();
    outputs[name]=digest(data);
    fs.writeFileSync(path.join(dir,name+'.webp'),data);
  }
  const originals={[copy.sources[0].file]:digest('test')};
  fs.writeFileSync(path.join(dir,'record.json'),JSON.stringify({caseId:id,version:1,copy,outputs,originals}));
  const ledgers=[{case_id:id}];
  checkArtwork(root,ledgers,new Map());
  assert.match(publishedArt(root,id).card,/card\.webp\?v=/);
  assert.throws(()=>checkArtwork(root,ledgers,new Map([[id,{mergedInto:'CASE-0001'}]])),/primary/);
  assert.throws(()=>verifyRecord(dir,'CASE-0099'),/identity/);
  const record=read(path.join(dir,'record.json'));
  const pending=structuredClone(record);
  pending.copy.sources[0].rights='Copyright · pending review';
  const save=r=>fs.writeFileSync(path.join(dir,'record.json'),JSON.stringify(r));
  save(pending);
  assert.throws(()=>checkArtwork(root,ledgers,new Map()),/rights/);
  fs.mkdirSync(path.join(root,'artwork'));
  fs.writeFileSync(path.join(root,'artwork/editorial-use.json'),JSON.stringify({[id]:digest(JSON.stringify(pending))}));
  checkArtwork(root,ledgers,new Map());
  assert.equal(publishedArt(root,id).sources[0].rights,pending.copy.sources[0].rights);
  pending.copy.caption+=' Updated.';
  save(pending);
  assert.throws(()=>checkArtwork(root,ledgers,new Map()),/rights/);
  save(record);
  fs.writeFileSync(path.join(dir,'leak.jpg'),'x');
  assert.throws(()=>verifyRecord(dir,id),/Unexpected/);
  fs.unlinkSync(path.join(dir,'leak.jpg'));
  fs.appendFileSync(path.join(dir,'small.webp'),'x');
  assert.throws(()=>verifyRecord(dir,id),/checksum/);
});
