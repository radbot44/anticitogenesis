import {library,go} from '../reading/library.mjs';
const normalize=(s:string)=>s.normalize('NFKD').replace(/\p{Mark}/gu,'').toLowerCase().replace(/[’‘]/g,"'");
const collator=new Intl.Collator('en',{numeric:true,sensitivity:'base'});

for (const root of document.querySelectorAll<HTMLElement>('[data-browser]')) {
  const form=root.querySelector<HTMLFormElement>('.filters')!;
  const list=root.querySelector<HTMLElement>('[data-list]')!;
  const rows=Array.from(list.querySelectorAll<HTMLElement>('[data-row]')).map(el=>({
    el, text:normalize(el.dataset.search || el.textContent || '')
  }));
  const fields=Array.from(form.querySelectorAll<HTMLInputElement|HTMLSelectElement>('input[type=search],select'));
  const unread=form.querySelector<HTMLInputElement>('[name=unread]');
  if(unread)unread.closest('label')!.hidden=false;
  const sort=form.querySelector<HTMLSelectElement>('[name=sort]')!;
  const copy=form.querySelector<HTMLButtonElement>('[data-copy]')!;
  const more=document.createElement('button');
  more.className='btn';
  more.style.marginTop='1.5rem';
  list.after(more);
  let matches:typeof rows=[];
  let limit=24;
  function display() {
    const visible=new Set(matches.slice(0,limit));
    for(const item of rows) item.el.hidden=!visible.has(item);
    form.querySelector('output')!.textContent=visible.size+' of '+matches.length+' results';
    more.hidden=matches.length<=limit;
    more.textContent='Show '+Math.min(24,matches.length-limit)+' more ↓';
    form.querySelector<HTMLElement>('[data-empty]')!.hidden=!!matches.length;
    root.querySelectorAll<HTMLButtonElement>('[data-random]').forEach(b=>b.disabled=!matches.length);
  }
  function update(write:boolean,reset=true) {
    const query=new URLSearchParams();
    const filters: [string,string][]=[];
    const words=normalize(form.querySelector<HTMLInputElement>('[name=q]')!.value.trim()).split(/\s+/);
    for(const field of fields) {
      const active=!!field.value && (field!==sort || sort.selectedIndex!==0);
      field.classList.toggle('active',active);
      if(!active)continue;
      query.set(field.name,field.value);
      if(!['q','sort'].includes(field.name)) filters.push([field.name,field.value]);
    }
    const key=sort.value, sign=sort.selectedOptions[0]?.dataset.desc==='yes' ? -1 : 1;
    const hideRead=unread?.checked;
    const items=hideRead?library().items:{};
    if(hideRead)query.set('unread','1');
    matches=rows.filter(({text,el})=>!items[el.dataset.id!]?.read&&words.every(w=>text.includes(w)) && filters.every(([k,v])=>el.dataset[k]?.split('|').includes(v)));
    matches.sort(({el:a},{el:b})=>{
      const x=a.dataset[key],y=b.dataset[key];
      if(!x || !y)return Number(!x)-Number(!y);
      if (x===y) return collator.compare(b.dataset.id || '',a.dataset.id || '');
      return sign*(Number.isFinite(Number(x)) && Number.isFinite(Number(y)) ? Number(x)-Number(y) : collator.compare(x,y));
    });
    const fragment=document.createDocumentFragment();
    matches.forEach(r=>fragment.append(r.el));
    list.append(fragment);
    if(reset)limit=24;
    display();
    if(write) history.replaceState(null,'',location.pathname+(query.size?'?'+query:''));
    copy.textContent='Copy link';
  }
  function restore() {
    const params=new URLSearchParams(location.search);
    if(unread)unread.checked=params.get('unread')==='1';
    for(const field of fields) {
      field.value=params.get(field.name) || '';
      if(field instanceof HTMLSelectElement && field.selectedIndex<0) field.selectedIndex=0;
    }
    update(false);
    // A direct audit-log link opens the exact row even when its title repeats.
    const q=params.get('q');
    if(q && /^CITO-\d+$/.test(q)){
      const target=matches.find(item=>item.el.id===q)?.el;
      if(target instanceof HTMLDetailsElement) target.open=true;
    }
  }
  form.addEventListener('input',()=>update(true));
  form.addEventListener('reset',event=>{
    event.preventDefault();
    if(unread)unread.checked=false;
    for(const field of fields) {
      if(field instanceof HTMLSelectElement) field.selectedIndex=0;
      else field.value='';
    }
    update(true);
  });
  form.addEventListener('submit',e=>{e.preventDefault();update(true);});
  more.onclick=()=>{
    const first=matches[limit]?.el;
    limit+=24;display();
    (first?.querySelector<HTMLElement>('h3 a')??first?.querySelector<HTMLElement>('a,summary'))?.focus();
  };
  copy.onclick=async()=>{
    try { await navigator.clipboard.writeText(location.href);copy.textContent='Copied ✓'; }
    catch { window.prompt('Copy this link',location.href); }
  };
  const random=root.querySelector<HTMLButtonElement>('[data-random]');
  if(random){
    random.hidden=false;
    random.onclick=()=>{
      const ids=new Set(matches.map(row=>row.el.dataset.id));
      const catalog=JSON.parse(document.querySelector<HTMLElement>('[data-reader-catalog]')!.dataset.readerCatalog!);
      go(catalog.filter((story:{id:string})=>ids.has(story.id)));
    };
    window.addEventListener('readerchange',()=>{if(unread?.checked)update(false,false)});
  }
  window.addEventListener('popstate',restore);
  restore();
}
