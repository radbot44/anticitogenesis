import {editorial} from '../src/utils/editorial.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

export function dataset(root=process.cwd()){
  const read=file=>JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
  const ledgers=fs.readdirSync(path.join(root,'public/ledgers')).filter(f=>f.endsWith('.json'))
    .map(f=>read('public/ledgers/'+f)).sort((a,b)=>a.case_id.localeCompare(b.case_id,'en'));
  const catalog=read('public/packs/catalog.min.json');
  const copy=editorial(root);
  const mergedInto=Object.fromEntries(ledgers.filter(l=>copy.get(l.case_id)?.mergedInto)
    .map(l=>[l.case_id,copy.get(l.case_id).mergedInto]));
  const json=JSON.stringify({schemaVersion:1,mergedInto,license:'CC BY 4.0. Wikipedia excerpts retain CC BY-SA attribution via revision links.',catalog,ledgers})+'\n';
  const digest=createHash('sha256').update(json).digest('hex');
  const version='v1-'+digest.slice(0,16);
  const file='anticitogenesis-'+version+'.json';
  return {json,digest,version,file,checksum:digest+'  '+file+'\n',cases:ledgers.length,entries:catalog.entries.length};
}

if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const {file,json,checksum}=dataset();
  fs.mkdirSync('scratch',{recursive:true});
  fs.writeFileSync('scratch/'+file,json);
  fs.writeFileSync('scratch/SHA256SUMS.txt',checksum);
  process.stdout.write(checksum);
}
