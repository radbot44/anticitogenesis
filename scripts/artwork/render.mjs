import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {chromium} from 'playwright-core';
import {sizes,read,validateCopy,verifyRecord,digest} from '../../src/utils/artwork.mjs';
import {inputs,write,directory} from './catalog.mjs';

const ink='#161d24',paper='#fff2d7',coral='#ef4937',mint='#80f2cc';
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function tag(x,y,w,h,angle,color,text,size,fill=ink,family='Georgia',weight=700){
  return `<g transform="translate(${x} ${y}) rotate(${angle})"><path fill="${color}" d="M1,0 H${w} l-3,6 2,5 -2,7 2,8 -3,7 3,4 -1,${h-39} -9,2 H0 l2,-10 -2,-6 3,-7 -2,-4 1,-8 Z"/>
  <text data-fit="${w-35}" x="${w/2}" y="${h/2+size*.33}" text-anchor="middle" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}">${escape(text)}</text></g>`;
}
function line(d,stroke=coral,width=6){
  return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
export async function render(row){
  const dir=directory(row),out=path.join(dir,'output'),design=path.join(dir,'design.mjs');
  const copy=read(path.join(dir,'copy.json'));
  validateCopy(copy);
  const originals=inputs(dir,copy);
  for(const {file} of copy.sources){
    const meta=await sharp(path.join(dir,file)).metadata();
    if(!['png','jpeg','webp'].includes(meta.format)||meta.pages>1)throw Error('Use a still photograph or scan: '+file);
  }
  const photo=(index,css='')=>'<img src="'+copy.sources[index].file+'" style="'+css+'">';
  // Only the local creator invokes their own recipe. Review and import read data only.
  const recipe=digest(fs.readFileSync(design));
  const compose=(await import(pathToFileURL(design).href)).default;
  const {html,css='',svg='',grain=.21}=compose({tag,line,photo,paper,ink,coral,mint});
  if(svg.includes('Replace with the clue'))throw Error('Replace the starter annotation before rendering');
  const markup=`<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' file:; style-src 'unsafe-inline'">
  <style>*{box-sizing:border-box}body{margin:0}figure{margin:0;width:1000px;height:500px;position:relative;overflow:hidden;background:#101b28}
  figure img,figure div{position:absolute}figure>svg,.grain{position:absolute;inset:0;width:100%;height:100%}
  figure>svg{filter:drop-shadow(2px 5px 4px #040e1a66)}
  .grain{background:radial-gradient(#142127 19%,transparent 26%) 0 0 / 4px 4px;opacity:${grain};mix-blend-mode:multiply}
  ${css}</style><figure>${html}<svg viewBox="0 0 1000 500">${svg}</svg><div class="grain"></div></figure>`;
  const file=path.join(dir,'layout.html');
  fs.writeFileSync(file,markup);
  const browser=await chromium.launch({channel:'chrome'});
  let src;
  try{
    const page=await browser.newPage({viewport:{width:1000,height:500},deviceScaleFactor:1.5});
    await page.goto(pathToFileURL(file).href);
    await page.evaluate(async filenames=>{
      const images=[...document.images];
      if(!filenames.every(name=>images.some(i=>i.getAttribute('src')===name)))throw Error('Place every credited source');
      for(const img of images){
        if(!filenames.includes(img.getAttribute('src')))throw Error('Uncredited image');
        await img.decode();
        const r=img.getBoundingClientRect();
        if(!r.width||!r.height||r.left>=1000||r.top>=500||r.bottom<=0||r.right<=0)throw Error('Off-canvas source');
      }
      for(const text of document.querySelectorAll('text[data-fit]')){
        if(text.getComputedTextLength()>Number(text.dataset.fit)){
          text.setAttribute('textLength',text.dataset.fit);
          text.setAttribute('lengthAdjust','spacingAndGlyphs');
        }
      }
    },copy.sources.map(s=>s.file));
    src=await page.locator('figure').screenshot();
  }finally{await browser.close()}
  fs.mkdirSync(out,{recursive:true});
  const outputs={};
  for(const [name,width] of Object.entries(sizes)){
    const bytes=await sharp(src).resize(width).webp({quality:name==='large'?88:82}).toBuffer();
    fs.writeFileSync(path.join(out,name+'.webp'),bytes);
    outputs[name]=digest(bytes);
  }
  await sharp(path.join(out,'card.webp')).resize(360).png().toFile(path.join(dir,'inspect.png'));
  write(path.join(out,'record.json'),{version:1,caseId:row.id,copy,originals,outputs});
  fs.writeFileSync(path.join(dir,'recipe.sha256'),recipe);
  verifyRecord(out,row.id);
  fs.rmSync(path.join(dir,'hold.json'),{force:true});
  fs.rmSync(path.join(dir,'inspection.json'),{force:true});
  console.log('Inspect',path.join(dir,'inspect.png'),'and output/large.webp');
}
