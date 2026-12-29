import {edition} from './edition.mjs';
import {dataset} from './dataset.mjs';
import {createHash} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';
import {execFileSync} from 'node:child_process';

const origin=new URL(process.env.CHECK_ORIGIN || 'https://atcg.callahan.here/');
const expected=edition(), data=dataset();

async function load(path){
  const url=new URL(path,origin);
  url.searchParams.set('check',expected.slice(0,12));
  const response=await fetch(url,{signal:AbortSignal.timeout(15000),cache:'no-store'});
  if(!response.ok) throw Error(path+' HTTP '+response.status);
  return response.text();
}

async function verify(){
  const info=JSON.parse(await load('/edition.json'));
  if(info.edition!==expected || info.dataset!==data.version)
    throw Error('Expected '+expected+' but found '+info.edition);
  const age=Date.now()-Date.parse(info.checkedAt);
  if(!(age>=-900_000 && age<=48*3600_000)) throw Error('Check the Wikipedia monitor. Last snapshot '+info.checkedAt);
  await Promise.all(Object.entries({
    '/':'Browse cases', '/cases/':'data-browser', '/sources/':'data-browser',
    '/changes/':'data-browser','/data/':data.version, '/sitemap.xml':'<urlset',
    '/changes/rss.xml':'<rss', '/rss.xml':'<rss', '/packs/':'data-browser'
  }).map(async ([path,marker])=>{
    if(!(await load(path)).includes(marker)) throw Error('Unexpected content at '+path);
  }));
  const {ledgers,mergedInto}=JSON.parse(data.json);
  const routes=new Map(ledgers.map(l=>[l.case_id,'/cases/'+l.slug+'/']));
  for(const [alias,primary] of Object.entries(mergedInto)){
    const redirect=await fetch(new URL(routes.get(alias),origin),
      {redirect:'manual',signal:AbortSignal.timeout(15000)});
    const target=routes.get(primary);
    if (origin.hostname==='atcg.callahan.here' || redirect.status===301) {
      if(redirect.status!==301 || new URL(redirect.headers.get('location'),origin).pathname!==target)
        throw Error('Missing permanent redirect for '+alias);
    } else if (!(await redirect.text()).includes('url='+target)) throw Error('Static redirect missing for '+alias);
  }
  const digest=createHash('sha256').update(await load('/data/'+data.file)).digest('hex');
  if(digest!==data.digest) throw Error('Unexpected dataset digest');
  console.log(origin.host+' verified · '+info.dataset+' · Wikipedia checked '+info.checkedAt);
}

const wait=process.argv.includes('--wait');
for(let attempt=1; ;attempt++){
  try { await verify(); break; }
  catch(error){
    if(!wait) throw error;
    // Outbox and monitor updates can supersede the commit under test.
    const remote=execFileSync('git',['ls-remote','origin','refs/heads/main'],{encoding:'utf8'}).split(/\s/)[0];
    if(remote && remote!==execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()){
      console.log('A newer main commit will be checked separately.');
      break;
    }
    if(attempt>=16) throw error;
    console.warn(error.message+'. Retrying in 30 seconds.');
    await delay(30000);
  }
}
