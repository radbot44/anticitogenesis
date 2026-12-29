// Isolated coordinator proof. The ordinary build never reads scratch submissions.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import base from '../../astro.config.mjs';
import {roster,state,directory,working} from './catalog.mjs';
import {artworkUrls,verifyRecord} from '../../src/utils/artwork.mjs';

const target=path.resolve(working,'preview');
const proofs={};
const proposals=[];
for(const row of roster()){
  const result=state(row,true);
  if(result.status==='Issue')throw Error(row.id+' '+result.issue);
  if(result.status!=='Finished')continue;
  proofs[row.id]=artworkUrls(result.record);
  proposals.push(row);
}
export default {
  ...base,
  outDir:'./scratch/artwork/preview',
  vite:{define:{__ARTWORK_PROOFS__:JSON.stringify(proofs)}},
  integrations:[...base.integrations,{
    name:'local-artwork-proof',
    hooks:{
      'astro:config:done':({config})=>{
        if(path.resolve(fileURLToPath(config.outDir))!==target)throw Error('Preview requires isolated scratch output');
      },
      'astro:build:done':({dir})=>{
        if(path.resolve(fileURLToPath(dir))!==target)throw Error('Unexpected preview destination');
        for(const row of proposals){
          const dest=path.join(target,'artwork',row.id);
          fs.cpSync(path.join(directory(row),'output'),dest,{recursive:true,force:false,errorOnExist:true});
          const checked=verifyRecord(dest,row.id);
          if(JSON.stringify(artworkUrls(checked))!==JSON.stringify(proofs[row.id]))throw Error('Changed during preview '+row.id);
        }
        fs.writeFileSync(path.join(target,'robots.txt'),'User-agent: *\nDisallow: /\n');
        console.log('Local proof includes '+proposals.length+' unpublished designs');
      }
    }
  }]
};
