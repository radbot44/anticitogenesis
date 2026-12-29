// Shared by the reader, bookmark controls, and the filtered archive.
const KEY='anticitogenesis.reader.v1';
const valid=id=>typeof id==='string' && /^CASE-\d{4,5}$/.test(id);
const ids=a=>Array.isArray(a)?[...new Set(a.filter(valid))]:[];
const positive=n=>Number.isFinite(n)&&n>0?n:0;
export function parseLibrary(raw){
  let value;
  try{value=JSON.parse(raw)}catch{}
  const data={items:{},known:ids(value?.known),fresh:ids(value?.fresh),last:positive(value?.last)};
  for(const [id,row] of Object.entries(value?.items??{})){
    if(!valid(id)||!row)continue;
    data.items[id]={opened:positive(row.opened),saved:positive(row.saved),
      read:!!row.read,progress:Math.min(1,positive(row.progress))};
  }
  return data;
}
export function updateCatalog(data,stories,now){
  const known=new Set(data.known);
  const fresh=new Set(now-data.last>30*60*1000?[]:data.fresh);
  for(const {id,aliases=[]} of stories){
    for(const old of aliases){
      if(known.has(old))known.add(id);
      const previous=data.items[old];
      if(!previous)continue;
      const row=data.items[id]??{};
      data.items[id]={opened:Math.max(previous.opened,row.opened||0),saved:Math.max(previous.saved,row.saved||0),
        read:previous.read||!!row.read,progress:Math.max(previous.progress,row.progress||0)};
      delete data.items[old];
    }
    if(data.last&&!known.has(id)&&!data.items[id]?.opened)fresh.add(id);
  }
  data.known=stories.map(s=>s.id);
  data.fresh=data.known.filter(id=>fresh.has(id)&&!data.items[id]?.opened);
  data.last=now;
  return data;
}
export function choose(pool,items,current,random=Math.random){
  const choices=pool.filter(s=>s.id!==current);
  const unseen=choices.filter(s=>!items[s.id]?.opened&&!items[s.id]?.read);
  const unread=choices.filter(s=>!items[s.id]?.read);
  // Exhausted pools rotate through the least recently visited quarter.
  const group=unseen.length?unseen:unread.length?unread:choices;
  if(!unseen.length){
    group.sort((a,b)=>(items[a.id]?.opened||0)-(items[b.id]?.opened||0));
    group.splice(Math.ceil(group.length/4));
  }
  let ticket=random()*group.reduce((n,s)=>n+(s.weight||1),0);
  return group.find(s=>(ticket-=s.weight||1)<0);
}

let memory=null;
export function library(){
  if(memory)return memory;
  try{return parseLibrary(localStorage.getItem(KEY))}catch{return parseLibrary(null)}
}
export function change(edit,notify=true){
  const data=library();
  edit(data);
  try{localStorage.setItem(KEY,JSON.stringify(data))}
  catch{memory=data;document.documentElement.dataset.storage='unavailable'}
  if(notify)window.dispatchEvent(new Event('readerchange'));
  return data;
}
export function updateItem(id,edit,notify=true){
  if(!valid(id))return;
  return change(data=>{
    const row=data.items[id]??={opened:0,read:false,saved:0,progress:0};
    edit(row);
    if(row.opened)data.fresh=data.fresh.filter(key=>key!==id);
  },notify);
}
export function go(pool,current){
  const picked=choose(pool,library().items,current);
  if(picked)location.assign(picked.href);
}
if(typeof window!=='undefined'){
  window.addEventListener('storage',e=>{
    if(e.key===KEY||e.key===null)window.dispatchEvent(new Event('readerchange'));
  });
  window.addEventListener('pageshow',e=>{if(e.persisted)window.dispatchEvent(new Event('readerchange'))});
}
