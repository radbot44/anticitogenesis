import fs from 'node:fs';
import {openSync} from 'fontkit';
import sharp from 'sharp';
import {strand, ticks} from './helix.mjs';
import {trailFor} from './evidence.mjs';
import {sourceFor} from './sources.mjs';

// Render paths from the same bundled fonts as the reader edition. The build
// machine needs no installed fonts, network access or browser.
function typeface(name, wght) {
  const faces=['latin','latin-ext'].map(subset=>
    openSync('node_modules/@fontsource-variable/'+name+'/files/'+name+'-'+subset+'-wght-normal.woff2')
      .getVariation({wght}));
  return text => {
    const runs=[];
    for (const ch of text.normalize()) {
      const face=faces.find(f=>f.hasGlyphForCodePoint(ch.codePointAt(0))) || faces[0];
      if (runs.at(-1)?.face!==face) runs.push({face,text:''});
      runs.at(-1).text+=ch;
    }
    const shaped=runs.map(({face,text})=>face.layout(text));
    return {shaped, unit:faces[0].unitsPerEm, width:shaped.reduce((sum,r)=>sum+r.advanceWidth,0)/faces[0].unitsPerEm};
  };
}

const sans=typeface('dm-sans',640);
const serif=typeface('newsreader',510);
const mark=fs.readFileSync('public/logo-mark.svg','utf8');
const tones=['#82baff','#6de4bd','#ff9287','#f8cf67'];
const helix=tones.map((color,n)=>
  '<path stroke="'+color+'" opacity=".44" d="'+ticks.filter((_,i)=>i%4===n).join('')+'"/>'
).join('')+'<path stroke="'+tones[1]+'" d="'+strand(-1)+'"/><path stroke="'+tones[0]+'" d="'+strand(1)+'"/>';

function draw(run,size,x,y,color,anchor=0) {
  const scale=size/run.unit;
  let cursor=0;
  const paths=[];
  for (const part of run.shaped) {
    part.glyphs.forEach((glyph,i)=>{
      const {xOffset,yOffset,xAdvance}=part.positions[i];
      const path=glyph.path.toSVG();
      if (path) paths.push('<path transform="translate('+(cursor+xOffset)+' '+yOffset+')" d="'+path+'"/>');
      cursor+=xAdvance;
    });
  }
  return '<g fill="'+color+'" transform="translate('+(x-anchor*size*run.width)+' '+y+') scale('+scale+' '+(-scale)+')">'+paths.join('')+'</g>';
}

// Find the largest readable setting, then balance the lines at that size.
function block(face,text,x,centerY,width,height,max,color,anchor=0) {
  const words=text.trim().split(/\s+/).map(w=>({w,width:face(w).width}));
  const gap=face(' ').width;
  let best;
  for(let count=1;count<=Math.min(6,words.length);count++) {
    const target=words.reduce((s,v)=>s+v.width+gap,0)/count;
    const lines=[''];
    let used=0;
    for(const item of words) {
      if(used && lines.length<count && used+(gap+item.width)/2>target) {
        lines.push('');
        used=0;
      }
      lines[lines.length-1]+=(used?' ':'')+item.w;
      used+=item.width+gap;
    }
    const runs=lines.map(face);
    const size=Math.min(max,height/runs.length,width/Math.max(...runs.map(r=>r.width)));
    if (!best || size>best.size) best={runs,size};
    if (size===max) break;
  }
  const {runs,size}=best;
  return runs.map((r,i)=>draw(r,size,x,centerY+size*(i-(runs.length-1)/2+.31),color,anchor)).join('');
}

export async function preview(story,verdict) {
  const {rows,closed}=trailFor(story);
  const origin=rows[0], source=rows[2], back=rows.find(e=>e.key==='return');
  const publication=sourceFor(story.ledger.timeline.t1_external_source).name;
  const multiple=story.records?.length>1;
  const steps=multiple?rows.filter(e=>e.kind!=='removal').map((e,i,all)=>[
    e,e.kind==='source'?publication:(e.kind==='origin'?'Edit · ':'Cited · ')+e.by,
    e.kind==='source'?tones[0]:e.kind==='origin'?tones[1]:tones[2],211+i*778/(all.length-1)
  ]):[
    [origin,'Wikipedia edit',tones[1],211],
    [source,publication,tones[0],600],
    [back,back?.name || 'No return found',back ? tones[2] : '#acbaca',989]
  ];
  const parts=[
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">',
    '<defs><radialGradient id="wash" cx=".6" cy="1" r=".95"><stop stop-color="#173344"/><stop offset="1" stop-color="#090f17"/></radialGradient></defs>',
    '<rect width="1200" height="630" fill="url(#wash)"/>',
    '<g transform="translate(52 31) scale(.83)">'+mark+'</g>',
    draw(sans('Anticitogenesis'),29,118,68,'#f2f5fa'),
    draw(sans(story.caseId+'   /   '+verdict),23,1140,65,'#6de4bd',1),
    '<path d="M60 109H1140" stroke="#314359" stroke-width="2"/>',
    block(serif,story.title,60,237,1080,204,79,'#f2f5fa'),
    '<g transform="translate(0 394) scale(2.857 1.15)" fill="none" stroke-width="1.5">'+helix+'</g>',
    closed && back ? '<path d="M989 553V568Q989 587 970 587H230Q211 587 211 568V554m-9 10 9-11 9 11" fill="none" stroke-width="3" stroke="#ff9287"/>' : ''
  ];
  for (const [event,label,color,x] of steps) {
    parts.push(draw(sans(event ? event.day || 'Date unverified' : '—'),28,x,391,color,.5));
    parts.push('<circle cx="'+x+'" cy="458" r="17" stroke="'+color+'" stroke-width="3" fill="#090f17"/>');
    if(event) parts.push('<circle cx="'+x+'" cy="458" r="10" fill="'+color+'"/>');
    parts.push(block(sans,label,x,528,multiple?182:338,68,multiple?20:25,'#ecf0f8',.5));
  }
  parts.push('</svg>');
  return sharp(Buffer.from(parts.join(''))).png().toBuffer();
}
