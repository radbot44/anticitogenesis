import connections from './connections.json' with {type:'json'};
import {features,isLoop} from '../utils/editorial.mjs';

const themes=new Map();
for(const [label,group] of Object.entries(connections)){
  for(const number of group){
    const id='CASE-'+String(number).padStart(4,'0');
    if(!themes.has(id))themes.set(id,[]);
    themes.get(id).push(label);
  }
}
export function recommend(story,all){
  // Give the most specific shared topic priority over broad categories.
  const groups=[...(themes.get(story.caseId)??[])].sort((a,b)=>connections[a].length-connections[b].length);
  const ranked=all.filter(other=>other.caseId!==story.caseId).map(other=>{
    const theme=groups.find(label=>themes.get(other.caseId)?.includes(label));
    const sameSource=other.domain && other.domain===story.domain;
    const samePattern=other.pattern===story.pattern && story.pattern!=='Other';
    const sameSubject=other.subject===story.subject && story.subject!=='Other';
    const score=(theme?20+60/connections[theme].length:0)+(samePattern?4:0)+(sameSource?3:0)+(sameSubject?3:0);
    const reason=theme || (samePattern&&sameSubject ? other.subject+' · '+other.pattern :
      sameSource?'Also in '+other.publisher:samePattern?'Shared pattern · '+other.pattern:
      sameSubject?'More in '+other.subject:'Another investigation');
    return {other,reason,score,theme};
  }).sort((a,b)=>b.score-a.score||b.other.caseId.localeCompare(a.other.caseId));
  return ranked;
}
export function discoveryPool(stories){
  return stories.map(s=>({id:s.caseId,href:s.href,
    aliases:s.records.slice(1).map(r=>r.caseId),weight:features.includes(s.caseId)&&isLoop(s.verdict)?3:isLoop(s.verdict)?2:1}));
}
export function minutes(text){
  return Math.max(1,Math.ceil(text.replace(/\]\([^)]*\)/g,']').split(/\s+/).filter(Boolean).length/225));
}
