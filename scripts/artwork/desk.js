const $=q=>document.querySelector(q);
const gallery=$('#gallery'),team=$('#team'),statusFilter=$('#status'),search=$('[type=search]'),viewer=$('dialog');
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let rows=[],filtered=[],current,previous='',loading=false;
const finished=r=>['Finished','Integrated'].includes(r.status);
const warning=r=>r.issue?'<small class="issue">'+escape(r.issue)+'</small>':'';
const meta=r=>'<div class="bar meta"><b>'+r.id+'</b><span>'+ (r.team.length===1?'Team ':'')+r.team+' · '+r.status+'</span></div>';
const picture=(r,size)=>r.version?'<img loading="lazy" src="/image/'+r.id+'/'+size+'.webp?v='+r.version+'" alt="'+escape(r.copy.alt)+'">':'';
const href=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+escape(url)+'">'+escape(label)+' ↗</a>';
function draw(){
  const q=search.value.toLowerCase().trim(),s=statusFilter.value;
  filtered=rows.filter(r=>(!team.value||team.value===r.team||(team.value==='assigned'&&r.team.length===1))&&(!s||s===r.status||
    (s==='With images'&&r.version)||(s==='Rights pending'&&r.version&&r.issue))&&
    [r.id,r.subject,r.title,r.slug].join(' ').toLowerCase().includes(q));
  $('#results').innerHTML='<span>'+filtered.length+' investigations</span><button id="reset">Clear filters</button>';
  $('#reset').onclick=()=>{team.value=statusFilter.value=search.value='';draw()};
  gallery.innerHTML=filtered.map(r=>`<article><button data-case="${r.id}">${picture(r,'card')}<div class="pad">${meta(r)}<h3>${escape(r.title)}</h3><small>${escape(r.subject)}${r.lead?' · Source leads available':''}</small>${warning(r)}</div></button></article>`).join('');
}
function show(id){
  const r=rows.find(r=>r.id===id);
  if(!r)return;
  current=id;
  const c=r.copy;
  $('#body').innerHTML=picture(r,'large')+'<div class="pad">'+meta(r)+'<h2>'+escape(r.title)+'</h2>'+warning(r)+
    (c?'<p>'+escape(c.caption)+'</p><b>Image sources</b><ul>'+c.sources.map(s=>'<li>'+href(s.page,s.credit)+' · '+escape(s.role)+' · '+(s.license?href(s.license,s.rights):escape(s.rights))+(s.image?' · '+href(s.image,'File'):'')+'</li>').join('')+'</ul><b>Evidence</b><p>'+c.evidence.map(e=>href(e.url,e.label)).join(' &nbsp; ')+'</p>':'')+
    '<p>'+href('https://atcg.callahan.here/cases/'+r.slug+'/','Read investigation')+'</p></div>';
  if(!viewer.open)viewer.showModal();
  viewer.scrollTop=0;
}
gallery.onclick=e=>{const b=e.target.closest('[data-case]');if(b)show(b.dataset.case)};
function move(by){const i=filtered.findIndex(r=>r.id===current);if(filtered.length)show(filtered[(i+by+filtered.length)%filtered.length].id)}
$('#next').onclick=()=>move(1);
$('#previous').onclick=()=>move(-1);
$('.close').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)};
function switchPage(){
  const prompts=location.hash==='#prompts';
  $('#review').hidden=prompts;
  $('#prompts').hidden=!prompts;
  for(const a of document.querySelectorAll('nav a'))a.toggleAttribute('aria-current',a.hash===(prompts?'#prompts':'#review'));
  if(location.hash==='#rights'){team.value=search.value='';statusFilter.value='Rights pending';draw()}
  if(location.hash==='#review'){team.value=search.value=statusFilter.value='';draw()}
  if(!prompts&&location.hash.startsWith('#team-')){team.value=location.hash.slice(6);search.value=statusFilter.value='';draw()}
}
window.onhashchange=switchPage;
function handoffs(prompts){
  for(const p of prompts){
    let item=$('#team-'+p.team);
    const members=rows.filter(r=>r.team===p.team);
    if(!item){
      team.add(new Option('Team '+p.team,p.team));
      item=document.createElement('div');item.className='team';item.id='team-'+p.team;
      item.innerHTML=`<div class="bar"><h2>Team ${p.team}</h2><a href="#team-${p.team}"></a><div class="actions"><label><input type="checkbox"> Sent</label><button class="primary">Copy prompt</button></div></div><details><summary>Read prompt and assignments</summary><p></p><textarea readonly aria-label="Team ${p.team} prompt"></textarea></details>`;
      $('#assignments').append(item);
      const chk=item.querySelector('input'),btn=item.querySelector('button'),field=item.querySelector('textarea');
      const key='anticitogenesis.sent.'+members.map(m=>m.id).sort().join('.');
      chk.checked=localStorage.getItem(key)==='yes';
      chk.onchange=()=>localStorage.setItem(key,chk.checked?'yes':'no');
      btn.onclick=async()=>{
        try{await navigator.clipboard.writeText(field.value);btn.textContent='Copied ✓';setTimeout(()=>btn.textContent='Copy prompt',1800)}
        catch{item.querySelector('details').open=true;field.select();btn.textContent='Press Ctrl+C'}
      };
    }
    item.querySelector('textarea').value=p.text;
    item.querySelector('p').textContent=members.map(r=>r.id).sort().join(' · ');
    item.querySelector('a').textContent=members.filter(finished).length+' of '+members.length+' finished · '+members.filter(r=>r.status==='Held').length+' held';
  }
}
async function refresh(){
  if(loading)return;
  loading=true;
  try{
    const response=await fetch('/snapshot'),payload=await response.text();
    if(!response.ok)throw Error(payload);
    const data=JSON.parse(payload);
    $('#health').textContent='Updated '+new Date().toLocaleTimeString()+' · Refreshes every 15 seconds';
    if(payload===previous)return;
    const first=!previous;
    rows=data.cases.sort((a,b)=>Number(!!b.version)-Number(!!a.version)||Number(b.team==='Pilot')-Number(a.team==='Pilot')||a.id.localeCompare(b.id));
    const work=rows.filter(r=>r.team.length===1);
    const stats=[['Assigned work',work.filter(finished).length+' / '+work.length,'assigned',''],['Pilot designs',rows.filter(r=>r.team==='Pilot'&&r.version).length,'Pilot',''],['Integrated',rows.filter(r=>r.status==='Integrated').length,'','Integrated'],['Rights pending',rows.filter(r=>r.issue&&r.version).length,'','Rights pending']];
    $('.stats').innerHTML=stats.map(([label,n])=>'<button>'+label+'<strong>'+n+'</strong></button>').join('');
    document.querySelectorAll('.stats button').forEach((b,i)=>b.onclick=()=>{team.value=stats[i][2];statusFilter.value=stats[i][3];search.value='';draw()});
    handoffs(data.prompts);
    if(first)switchPage();
    draw();
    if(viewer.open)show(current);
    previous=payload;
  }catch(e){$('#health').textContent='Could not update · '+e.message}
  finally{loading=false}
}
search.oninput=team.onchange=statusFilter.onchange=draw;
$('#refresh').onclick=refresh;
refresh();
setInterval(()=>{if(!document.hidden)refresh()},15000);
