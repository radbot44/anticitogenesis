import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';

// Works in shallow checkouts and local builds. Ignore Git metadata, OS line
// endings and build time. Bot imports and monitor updates also change this ID.
export function edition(root=process.cwd()){
  const hash=createHash('sha256');
  const include=relative=>{
    const filename=path.join(root,relative);
    if(fs.statSync(filename).isDirectory()){
      for(const child of fs.readdirSync(filename).sort()) include(relative+'/'+child);
    }else{
      const bytes=fs.readFileSync(filename);
      hash.update(relative+'\0');
      hash.update(/\.(json|m?js|md|astro|ts|css|svg|txt)$/.test(relative)
        ? bytes.toString('utf8').replaceAll('\r\n','\n') : bytes);
      hash.update('\0');
    }
  };
  for(const name of ['src','public','package-lock.json','astro.config.mjs','scripts/dataset.mjs','scripts/edition.mjs']) include(name);
  return hash.digest('hex');
}
