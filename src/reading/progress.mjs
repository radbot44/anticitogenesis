import {library,updateItem} from './library.mjs';

const article=document.querySelector('[data-reading-id]');
if(article){
  const id=article.dataset.readingId;
  const text=article.querySelector('[data-primary-text]');
  const meter=article.querySelector('.meter span');
  const button=article.querySelector('[data-completed]');
  const links=[...article.querySelectorAll('.jump a')];
  const sections=links.map(a=>document.getElementById(a.hash.slice(1)));
  const next=[...article.querySelectorAll('[data-next-story]')];
  const stored=library().items[id];
  let progress=stored?.progress||0;
  let read=stored?.read||false;
  let changed=false, timer, frame, manualUnread=false;
  function sync(){
    const {items}=library();
    read=!!items[id]?.read;
    if(!changed)progress=items[id]?.progress||0;
    button.hidden=false;
    button.setAttribute('aria-pressed',String(read));
    button.textContent=read?'✓ Read · Mark unread':'Mark as read';
    const target=next.find(a=>!items[a.dataset.nextStory]?.opened&&!items[a.dataset.nextStory]?.read)
      ||next.find(a=>!items[a.dataset.nextStory]?.read)||next[0];
    for(const a of next)a.hidden=a!==target;
    let shown=0;
    for(const card of document.querySelectorAll('[data-related] [data-story]')){
      card.hidden=card.dataset.story===target?.dataset.nextStory||shown>=3;
      if(!card.hidden)shown++;
    }
  }
  function save(){
    clearTimeout(timer);
    if(!changed)return;
    changed=false;
    updateItem(id,row=>{
      if(!row.read)row.progress=Math.max(row.progress,progress);
    },false);
  }
  function complete(value){
    clearTimeout(timer);
    changed=false;
    updateItem(id,row=>{row.read=value;row.progress=value?1:0});
  }
  const header=document.querySelector('.topbar');
  const offset=()=>header.offsetHeight+22;
  function measure(record){
    const box=text.getBoundingClientRect();
    const start=offset();
    const from=start-box.top;
    const fraction=Math.max(0,Math.min(1,from/box.height));
    const visible=box.bottom>start&&box.top<innerHeight;
    const atEnd=box.bottom<=innerHeight && visible;
    const active=sections.findLastIndex(s=>s.getBoundingClientRect().top<=start+10);
    meter.style.transform='scaleX('+(atEnd||box.bottom<=start?1:fraction)+')';
    links.forEach((a,i)=>i===Math.max(0,active)?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
    if(!record||read||document.hidden||manualUnread)return;
    if(atEnd && from>0){complete(true);return}
    if(visible && fraction>progress){
      progress=fraction;
      changed=true;
      clearTimeout(timer);
      timer=setTimeout(save,300);
    }
  }
  function reveal(){
    const target=document.getElementById(location.hash.slice(1));
    if(target instanceof HTMLDetailsElement)target.open=true;
  }
  reveal();
  updateItem(id,row=>row.opened=Date.now());
  sync();
  window.addEventListener('readerchange',sync);
  button.onclick=()=>{manualUnread=read;complete(!read)};
  window.addEventListener('hashchange',reveal);
  window.addEventListener('pagehide',save);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
  window.addEventListener('scroll',()=>{
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>measure(true));
  },{passive:true});
  window.addEventListener('resize',()=>measure(false));
  measure(false);
  if(location.hash==='#resume'){
    document.fonts.ready.then(()=>{
      if(progress&&!read){
        const box=text.getBoundingClientRect();
        window.scrollBy(0,box.top+box.height*progress-offset());
      }
      history.replaceState(history.state,'',location.pathname+location.search);
    });
  }
}
