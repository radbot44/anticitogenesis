import fs from 'node:fs';
import path from 'node:path';
import {eventsFor} from '../utils/evidence.mjs';

function fields(obj,allowed){
  if(!obj||typeof obj!=='object'||Array.isArray(obj)||Object.keys(obj).some(k=>!allowed.includes(k)))
    throw Error('Unexpected story fields');
}
function text(value){
  if(typeof value!=='string'||!value.trim()||/[<>\x00-\x1f]|\b(?:CITO|CASE)-\d+\b/.test(value))
    throw Error('Expected plain reader prose without markup or internal IDs');
  return value;
}
// Supplement the timeline with named HTTPS links already cited in the monograph.
// Only simple inline links with a unique label qualify. Authors cannot supply URLs.
function references(markdown=''){
  const links=new Map();
  for(const [,label,href] of markdown.matchAll(/\[([^\]\n]+)\]\((https:\/\/[^\s()]+)\)/g)){
    links.set(label,links.has(label)?null:href);
  }
  return links;
}

// Resolve references against the same event objects as the timeline and popovers.
export function prepareNarrative(data,records){
  fields(data,['byline','paragraphs']);
  if(!Array.isArray(data.paragraphs)||!data.paragraphs.length)throw Error('Missing story paragraphs');
  const sources=new Map(records.map(record=>{
    const {rows,bridges}=eventsFor({ledger:record.ledger});
    return [record.ledger.slug,{events:[...rows,...bridges],links:references(record.markdown)}];
  }));
  let citations=0;
  const paragraphs=data.paragraphs.map(p=>{
    fields(p,['heading','text','links']);
    const prose=text(p.text);
    const parts=[];
    let cursor=0;
    if(p.links!==undefined&&!Array.isArray(p.links))throw Error('Expected story links');
    for(const link of p.links??[]){
      fields(link,['phrase','step','reference','slug']);
      const phrase=text(link.phrase);
      const at=prose.indexOf(phrase,cursor);
      const source=sources.get(link.slug??records[0].ledger.slug);
      if(at<0||!source)throw Error('Missing or out-of-order phrase or unknown record for '+phrase);
      if(('step' in link)===('reference' in link))throw Error('Choose one evidence step or monograph reference');
      const event=source.events.find(e=>e.key===link.step);
      const href=source.links.get(link.reference);
      if(!event?.url&&!href)throw Error('Unknown or ambiguous evidence for '+phrase);
      parts.push({text:prose.slice(cursor,at)},{text:phrase,event,href});
      cursor=at+phrase.length;
      if(event)citations++;
    }
    parts.push({text:prose.slice(cursor)});
    return {heading:p.heading===undefined?null:text(p.heading),parts};
  });
  if(!citations)throw Error('Link the story to its evidence');
  return {byline:text(data.byline),paragraphs};
}

export function narratives(root,ledgers,copy){
  const dir=path.join(root,'src/stories'),stories=new Map();
  if(!fs.existsSync(dir))return stories;
  for(const name of fs.readdirSync(dir)){
    const id=name.slice(0,-5);
    const main=ledgers.find(l=>l.case_id===id);
    if(!/^CASE-\d{4,5}\.json$/.test(name)||!main||copy.get(id)?.mergedInto)
      throw Error('Expected a primary story ID in src/stories/'+name);
    const records=[main,...ledgers.filter(l=>copy.get(l.case_id)?.mergedInto===id)];
    try{
      const data=JSON.parse(fs.readFileSync(path.join(dir,name),'utf8'));
      stories.set(id,prepareNarrative(data,records.map(ledger=>({
        ledger,markdown:fs.readFileSync(path.join(root,'src/content/cases',ledger.slug+'.md'),'utf8')
      }))));
    }catch(err){throw Error(name+' '+err.message)}
  }
  return stories;
}
