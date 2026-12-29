import {change,library,updateItem,updateCatalog,go} from './library.mjs';

const all=selector=>Array.from(document.querySelectorAll(selector));
const manifest=document.querySelector('[data-reader-catalog]');
const catalog=manifest?JSON.parse(manifest.dataset.readerCatalog):[];
const saves=all('[data-save]');
const indicators=all('[data-read-label]');
const status=document.querySelector('[data-reader-status]');
let dismiss;
function announce(message){
  clearTimeout(dismiss);
  status.textContent=document.documentElement.dataset.storage?message+' · Storage unavailable. Changes last on this page only.':message;
  dismiss=setTimeout(()=>status.textContent='',3200);
}
if(manifest)change(data=>updateCatalog(data,catalog,Date.now()),false);
function refresh(){
  const {items,fresh}=library();
  for(const button of saves){
    const saved=!!items[button.dataset.save]?.saved;
    button.hidden=false;
    button.setAttribute('aria-pressed',String(saved));
    const text=button.querySelector('span');
    if(text)text.textContent=saved?'Saved':'Save';
    button.title=saved?'Remove from saved':'Save for later';
  }
  for(const label of indicators){
    const id=label.dataset.readLabel;
    const value=items[id]?.read?'✓ Read':fresh.includes(id)?'New':'';
    label.hidden=!value;
    label.textContent=value;
  }
  if(document.documentElement.dataset.storage){
    for(const node of all('[data-storage-note]'))node.textContent='Browser storage is unavailable. Bookmarks and progress cannot be saved.';
  }
  const count=Object.values(items).filter(item=>item.saved).length;
  for(const badge of all('[data-saved-count]')){
    badge.textContent=String(count);
    badge.hidden=!count;
  }
}
for(const button of saves)button.addEventListener('click',()=>{
  updateItem(button.dataset.save,item=>item.saved=item.saved?0:Date.now());
  announce(button.getAttribute('aria-pressed')==='true'?'Saved to My reading':'Removed from saved');
});
for(const button of all('[data-discover]')){
  button.hidden=false;
  button.addEventListener('click',()=>{
    const pool=button.dataset.discover?JSON.parse(button.dataset.discover):catalog;
    go(pool,document.querySelector('[data-reading-id]')?.dataset.readingId);
  });
}
window.addEventListener('readerchange',refresh);
refresh();
