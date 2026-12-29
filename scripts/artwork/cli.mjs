import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import {root,teams,roster,working,directory,state,write,exists,current} from './catalog.mjs';
import {digest,verifyRecord} from '../../src/utils/artwork.mjs';

function init(row){
  const dir=directory(row);
  fs.mkdirSync(dir,{recursive:true});
  if(!exists(path.join(dir,'copy.json')))write(path.join(dir,'copy.json'),{
    authentic:false,alt:'',caption:'',sources:[{file:'subject.jpg',page:'',credit:'',rights:'pending',role:'subject'}],
    evidence:[{label:'',url:''}]
  });
  if(!exists(path.join(dir,'design.mjs')))fs.copyFileSync(path.join(root,'artwork/starter.mjs'),path.join(dir,'design.mjs'));
}
async function transfer(row){
  const dir=directory(row),out=path.join(dir,'output');
  const record=verifyRecord(out,row.id,true,root);
  current(dir,record);
  if(state(row,true).status!=='Finished')throw Error(row.id+' requires inspection and resolution of any hold');
  const target=path.join(root,'public/artwork',row.id);
  if(exists(target))throw Error('Existing artwork requires a separate revision');
  fs.mkdirSync(path.dirname(target),{recursive:true});
  const tmp=fs.mkdtempSync(path.join(working,'import-'));
  try{
    fs.cpSync(out,tmp,{recursive:true});
    const check=verifyRecord(tmp,row.id,true,root);
    if(JSON.stringify(check)!==JSON.stringify(record))throw Error('Files changed during import');
    for(const name of Object.keys(check.outputs))await sharp(fs.readFileSync(path.join(tmp,name+'.webp'))).raw().toBuffer();
    fs.renameSync(tmp,target);
  }finally{fs.rmSync(tmp,{recursive:true,force:true})}
  console.log('Imported '+row.id);
}
async function run(){
  const [action,team,id,...args]=process.argv.slice(2);
  const all=roster();
  if(action==='import-batch'){
    if(team!=='--approved'||!id)throw Error('Provide --approved and the reviewed case IDs');
    const selected=[...new Set([id,...args])].map(key=>{
      const row=all.find(r=>r.id===key);
      if(!row)throw Error('Unknown primary investigation '+key);
      const result=state(row,true);
      if(result.status!=='Finished'||result.issue)throw Error(key+': '+(result.issue||result.status));
      return row;
    });
    for(const row of selected)await transfer(row);
    return;
  }
  if(action==='audit'){
    for(const t of [...teams,'Pilot','New'])console.log(t,all.filter(r=>r.team===t).length);
    console.log(all.length+' canonical investigations, no overlap or gaps');
    return;
  }
  if(![...teams,'Pilot','New'].includes(team))throw Error('Specify team A–L, Pilot or New');
  const rows=all.filter(r=>r.team===team);
  if(['start','check'].includes(action)){
    if(action==='start')for(const row of rows)if(state(row).status==='Open')init(row);
    let pending=0;
    for(const r of rows){
      const s=state(r,true);
      console.log(r.id,s.status,r.slug,s.issue||'',r.lead||'');
      if(!['Finished','Integrated','Held'].includes(s.status))pending++;
    }
    if(action==='check'&&pending)throw Error(pending+' unfinished');
    return;
  }
  const row=rows.find(r=>r.id===id);
  if(!row)throw Error('No such primary investigation assigned to '+team);
  const dir=directory(row);
  if(action==='import'){
    if(args[0]!=='--approved')throw Error('Coordinator must confirm approval using --approved');
    return transfer(row);
  }
  if(state(row).status==='Integrated')throw Error('Already integrated');
  if(action==='render')return (await import('./render.mjs')).render(row);
  if(action==='hold'){
    const reason=args.join(' ').trim();
    if(reason.length<10)throw Error('Supply a specific reason');
    init(row);
    write(path.join(dir,'hold.json'),{reason});
    return;
  }
  if(action==='finish'){
    if(args[0]!=='--inspected')throw Error('Inspect both sizes and pass --inspected');
    if(exists(path.join(dir,'hold.json')))throw Error('Render again after resolving hold');
    const record=verifyRecord(path.join(dir,'output'),id);
    current(dir,record);
    write(path.join(dir,'inspection.json'),{record:digest(JSON.stringify(record))});
    console.log(id,'Finished',state(row).issue||'');
    return;
  }
  throw Error('Use audit, start, render, finish, hold, check or import');
}
run().catch(e=>{console.error(e.message);process.exitCode=1});
