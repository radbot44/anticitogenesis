import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {root,working,directory,roster,state} from './catalog.mjs';
import {prompts} from './prompts.mjs';

const port=4348;
const cache=new Map();
function stamp(dir){
  if(!fs.existsSync(dir))return '';
  return fs.readdirSync(dir,{withFileTypes:true}).map(f=>{
    const file=path.join(dir,f.name);
    return f.name+(f.isFile()?fs.statSync(file).mtimeMs:f.name==='output'?stamp(file):'');
  }).join('|');
}
function snapshot(){
  const rows=roster();
  const cases=rows.map(row=>{
    const dir=directory(row),pub=path.join(root,'public/artwork',row.id);
    const signature=stamp(dir)+stamp(pub);
    if(cache.get(row.id)?.signature!==signature)cache.set(row.id,{signature,team:row.team,...state(row,true)});
    const {status,record,issue}=cache.get(row.id);
    return {...row,status,issue,copy:record?.copy,version:record?.outputs.card};
  });
  return {cases,prompts:prompts(rows)};
}
const pages={'/':'index.html','/desk.css':'desk.css','/desk.js':'desk.js'};
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.woff2':'font/woff2'};
const files=new Map(Object.entries(pages).map(([url,name])=>[url,path.join(root,'scripts/artwork',name)]));
for(const font of ['newsreader','dm-sans'])files.set('/'+font+'.woff2',path.join(root,'node_modules/@fontsource-variable',font,'files',font+'-latin-wght-normal.woff2'));
const server=http.createServer((req,res)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Content-Security-Policy',"default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'");
  if(req.method!=='GET'||req.headers.host!=='127.0.0.1:'+port){res.writeHead(403).end();return}
  try{
    const url=req.url.split('?')[0];
    if(url==='/snapshot'){
      const payload=JSON.stringify(snapshot());
      res.writeHead(200,{'Content-Type':'application/json'}).end(payload);
      return;
    }
    let file=files.get(url);
    const match=/^\/image\/(CASE-\d{4,5})\/(card|large)\.webp$/.exec(url);
    if(match){
      const [,id,size]=match,entry=cache.get(id);
      if(entry?.record){
        const parent=entry.status==='Integrated'?path.join(root,'public/artwork',id):path.join(working,entry.team,id,'output');
        file=path.join(parent,size+'.webp');
      }
    }
    if(!file){res.writeHead(404).end();return}
    const data=fs.readFileSync(file);
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]}).end(data);
  }catch(e){res.writeHead(500,{'Content-Type':'text/plain'}).end(e.message)}
});
snapshot();
server.listen(port,'127.0.0.1',()=>console.log('Artwork review at http://127.0.0.1:'+port+'/'));
