import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from 'js-yaml';
import {editorial} from '../../src/utils/editorial.mjs';
import {read,caseId,digest,verifyRecord,pendingRights} from '../../src/utils/artwork.mjs';

export const root=fileURLToPath(new URL('../../',import.meta.url));
export const teams=[...'ABCDEFGHIJKL'];
export const working=path.join(root,'scratch/artwork');
export const exists=fs.existsSync;
export const write=(file,data)=>fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n');
export const manifest=team=>path.join(root,'artwork/teams',team+'.json');
export const directory=row=>path.join(working,row.team,row.id);

export function catalog(){
  const copy=editorial(root);
  return fs.readdirSync(path.join(root,'public/ledgers')).filter(f=>f.endsWith('.json')).flatMap(file=>{
    const l=read(path.join(root,'public/ledgers',file)),id=l.case_id;
    const c=copy.get(id);
    if(c?.mergedInto)return [];
    const md='src/content/cases/'+l.slug+'.md';
    const title=c?.headline??load(fs.readFileSync(path.join(root,md),'utf8').split('---')[1]).title;
    const lead='src/visuals/'+id+'.json';
    return [{id,slug:l.slug,title,subject:c?.subject??'Other',md,ledger:'public/ledgers/'+file,
      verdict:l.verdict,lead:exists(path.join(root,lead))?lead:null}];
  }).sort((a,b)=>Number(a.id.slice(5))-Number(b.id.slice(5)));
}
export function assign(rows,batch,manifests){
  const owners=new Map(),byId=new Map(rows.map(r=>[r.id,r]));
  function take(id,team){
    if(!caseId.test(id)||!byId.has(id)||owners.has(id))throw Error('Missing, merged or repeated assignment '+id);
    owners.set(id,team);
  }
  for(const id of batch.pilots)take(id,'Pilot');
  for(const team of teams){
    const list=manifests[team];
    if(list.team!==team||list.cases.length!==batch.counts[team])throw Error('Wrong count or team '+team);
    for(const {id,slug} of list.cases){
      take(id,team);
      if(byId.get(id).slug!==slug||Number(id.slice(5))>batch.through)throw Error('Stale assignment '+id);
    }
  }
  return rows.map(r=>{
    if(!owners.has(r.id)&&Number(r.id.slice(5))<=batch.through)throw Error('Assignment gap '+r.id);
    return {...r,team:owners.get(r.id)??'New'};
  });
}
export function roster(){
  return assign(catalog(),read(path.join(root,'artwork/batch.json')),Object.fromEntries(teams.map(t=>[t,read(manifest(t))])));
}
export function inputs(dir,copy){
  return Object.fromEntries(copy.sources.map(({file})=>[file,digest(fs.readFileSync(path.join(dir,file)))]));
}
export function current(dir,record){
  const spec=read(path.join(dir,'copy.json'));
  const hash=digest(fs.readFileSync(path.join(dir,'design.mjs')));
  if(JSON.stringify(spec)!==JSON.stringify(record.copy)||hash!==fs.readFileSync(path.join(dir,'recipe.sha256'),'utf8')||
    JSON.stringify(inputs(dir,record.copy))!==JSON.stringify(record.originals))throw Error('Source or recipe changed. Render again.');
}
export function state(row,strict=false){
  const dir=directory(row),out=path.join(dir,'output'),pub=path.join(root,'public/artwork',row.id);
  try{
    if(exists(pub)){
      const record=verifyRecord(pub,row.id,true,root);
      return {status:'Integrated',record,issue:pendingRights(record.copy)?'Editorial use approved · source rights pending':''};
    }
    if(exists(path.join(dir,'hold.json')))return {status:'Held',issue:read(path.join(dir,'hold.json')).reason};
    if(!exists(path.join(out,'record.json')))return {status:exists(path.join(dir,'copy.json'))?'Working':'Open'};
    const record=verifyRecord(out,row.id);
    if(strict)current(dir,record);
    const signoff=path.join(dir,'inspection.json');
    let issue='';
    try{verifyRecord(out,row.id,true,root)}catch(e){issue=e.message}
    const inspected=exists(signoff)&&read(signoff).record===digest(JSON.stringify(record));
    return {status:inspected?'Finished':'Review',record,issue};
  }catch(e){return {status:'Issue',issue:e.message}}
}
