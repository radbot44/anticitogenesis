import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';

export const sizes={small:420,card:840,large:1500};
export const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
export const read=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
export const caseId=/^CASE-\d{4,5}$/;
const hex=/^[a-f0-9]{64}$/;
const ensure=(ok,msg)=>{if(!ok) throw Error(msg)};
function keys(obj,allowed) {
  ensure(obj && typeof obj==='object' && !Array.isArray(obj),'Expected object');
  for(const key of Object.keys(obj)) ensure(allowed.split(' ').includes(key),'Unexpected field '+key);
}
function list(items,min,max){
  ensure(Array.isArray(items)&&items.length>=min&&items.length<=max,'Expected '+min+'–'+max+' entries');
  return items;
}
function plain(text,max=300){
  ensure(typeof text==='string' && text.trim() && text.length<=max && !/[<>\x00-\x1f]|[A-Z]:[\\/]|\/working_dir\//i.test(text),'Missing or invalid text (max '+max+')');
}
function url(value){
  ensure(typeof value==='string' && /^https?:\/\/[^\s<>"\\]+$/i.test(value) && value.length<=2048,'Expected public source URL');
  const u=new URL(value);
  ensure(!u.username&&!u.password&&u.hostname.includes('.')&&!/(\.local|\.internal|\.localhost|\.test|\d)$|(^|\.)drive\.google\.com$/i.test(u.hostname)
    && ![...u.searchParams.keys()].some(k=>/signature|^token$|api[_-]?key/i.test(k)),'Use a stable public source URL');
}
export function validateLeads(data){
  keys(data,'clue candidates');
  plain(data.clue,500);
  const seen=new Set();
  for(const row of list(data.candidates,1,4)){
    keys(row,'page image description credit rights relevance');
    url(row.page);
    if(row.image) url(row.image);
    for(const field of ['description','credit','rights','relevance']) plain(row[field],500);
    ensure(!seen.has(row.image||row.page),'Duplicate candidate');
    seen.add(row.image||row.page);
  }
}
export const pendingRights=copy=>copy.sources.some(s=>/\b(unknown|pending|unclear|unverified|unresolved|tbd)\b/i.test(s.rights));
export function validateCopy(data,release=false){
  keys(data,'alt caption sources evidence authentic');
  ensure(data.authentic===true,'Confirm authentic source imagery only');
  plain(data.alt,240);
  plain(data.caption,650);
  for(const link of list(data.evidence,1,6)){
    keys(link,'label url'); plain(link.label,120); url(link.url);
  }
  const seen=new Set();
  for(const s of list(data.sources,1,8)){
    keys(s,'file page image credit rights license role');
    ensure(typeof s.file==='string' && /^[\w-]+\.(?:jpg|jpeg|png|webp)$/i.test(s.file) && !seen.has(s.file.toLowerCase()),'Invalid or duplicate source filename');
    seen.add(s.file.toLowerCase());
    url(s.page); if(s.image!==undefined) url(s.image);
    plain(s.credit); plain(s.rights);
    if(s.license!==undefined) url(s.license);
    ensure(['subject','evidence','context'].includes(s.role),'Missing image role');
  }
  if(release)ensure(!pendingRights(data),'Resolve image rights before import');
}
export function verifyRecord(dir,id,release=false,root=process.cwd()){
  const record=read(path.join(dir,'record.json'));
  keys(record,'version caseId copy originals outputs');
  ensure(record.version===1 && record.caseId===id && caseId.test(id),'Invalid artwork identity');
  validateCopy(record.copy);
  if(release && pendingRights(record.copy)){
    // An editorial decision covers only the exact reviewed composition and credits.
    // It confers no license and cannot be supplied inside a proposed bundle.
    const file=path.join(root,'artwork/editorial-use.json');
    ensure(fs.existsSync(file) && read(file)[id]===digest(JSON.stringify(record)),
      'Resolve image rights or record an explicit editorial decision before import');
  }
  const {originals,outputs}=record;
  keys(originals,record.copy.sources.map(s=>s.file).join(' '));
  for(const {file} of record.copy.sources) ensure(hex.test(originals[file]),'Missing source digest '+file);
  keys(outputs,Object.keys(sizes).join(' '));
  const expected=['record.json'];
  for(const [key,width] of Object.entries(sizes)){
    const file=key+'.webp';
    expected.push(file);
    const buf=fs.readFileSync(path.join(dir,file));
    // Static, opaque WebP from the toolkit uses one lossy VP8 chunk.
    const ok=buf.toString('ascii',0,4)==='RIFF' && buf.readUInt32LE(4)+8===buf.length &&
      buf.toString('ascii',8,16)==='WEBPVP8 ' && buf.readUInt16LE(26)===width && buf.readUInt16LE(28)===width/2;
    ensure(ok && buf.length<=width*600 && digest(buf)===outputs[key],'Invalid WebP dimensions, size or checksum for '+file);
  }
  ensure(fs.readdirSync(dir).every(f=>expected.includes(f)),'Unexpected bundle member');
  return record;
}
export function publishedArt(root,id){
  const dir=path.join(root,'public/artwork',id);
  if(!fs.existsSync(dir)) return;
  return artworkUrls(read(path.join(dir,'record.json')));
}
export function artworkUrls({caseId:id,copy,outputs}){
  return {...copy,...Object.fromEntries(Object.keys(sizes).map(key=>[key,'/artwork/'+id+'/'+key+'.webp?v='+outputs[key].slice(0,12)]))};
}
export function checkArtwork(root,ledgers,copy){
  const ids=new Set(ledgers.map(l=>l.case_id));
  for(const folder of ['src/visuals','public/artwork']){
    const dir=path.join(root,folder);
    if(!fs.existsSync(dir)) continue;
    for(const file of fs.readdirSync(dir)){
      const leads=folder==='src/visuals';
      const id=leads?file.replace(/\.json$/,''):file;
      try{
        ensure(ids.has(id)&&caseId.test(id)&&(!leads||file===id+'.json'),'Unknown case');
        if(leads) validateLeads(read(path.join(dir,file)));
        else {
          ensure(!copy.get(id)?.mergedInto,'Use the primary investigation');
          verifyRecord(path.join(dir,id),id,true,root);
        }
      }catch(error){throw Error(folder+'/'+file+': '+error.message)}
    }
  }
}
