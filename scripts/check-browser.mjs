import {dataset} from './dataset.mjs';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';

const base=process.env.PREVIEW_URL || 'http://127.0.0.1:4337';
const browser=await chromium.launch({channel:'chrome'});
const errors=[];
const {ledgers,mergedInto}=JSON.parse(dataset().json);
try {
  for(const width of [1440,390,320]){
    const touch=width<600;
    const p=await browser.newPage({viewport:{width,height:900},hasTouch:touch,reducedMotion:'reduce'});
    p.setDefaultTimeout(6000);
    p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
    async function layout(){
      await p.evaluate(()=>document.fonts.ready);
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,p.url());
    }
    async function go(path){
      const r=await p.goto(base+path);
      assert.ok(r.ok(),path);
      await layout();
    }
    await go('/');
    if(touch){
      await p.locator('.menu-toggle').tap();
      assert.ok(await p.locator('nav a[href="/changes/"]').isVisible());
      await p.keyboard.press('Escape');
      assert.ok(await p.locator('#main-nav').isHidden());
    }
    const total=await p.locator('.slides article').count();
    const heights=new Set(), urls=new Set();
    const active=p.locator('.slides article:not([inert])');
    for(let i=0;i<total;i++){
      heights.add((await p.locator('.feature').boundingBox()).height);
      urls.add(await active.locator('h2 a').getAttribute('href'));
      assert.equal(await active.locator('.evidence a').count(),3);
      if(total>1) await p.getByRole('button',{name:'Next investigation'}).click();
    }
    assert.equal(heights.size,1);
    assert.equal(urls.size,total);
    const triggers=active.locator('a[data-preview]');
    if(touch){
      await triggers.first().tap();
      const link=p.locator('dialog[open] .preview-body a');
      await link.waitFor();
      assert.equal(await link.getAttribute('href'),await triggers.first().getAttribute('href'));
      await p.locator('dialog[open] .preview-close').tap();
    } else {
      await triggers.first().hover();
      await p.waitForTimeout(80);
      assert.equal(await p.locator('.preview-card').count(),0);
      await p.locator('.preview-card .preview-pin').click();
      await triggers.nth(1).click();
      await p.locator('#evidence-layer > .preview-card .preview-pin').click();
      assert.equal(await p.locator('.preview-dock .preview-card').count(),2);
    }
    for(const root of ['/cases/','/packs/','/sources/','/changes/']){
      await go(root);
      const count=await p.locator('[data-row]').count();
      assert.ok(count>0,root);
      const search=p.locator('input[name=q]');
      await search.fill('qzz-no-such-result-zqq');
      assert.ok(await p.locator('[data-empty]').isVisible());
      await p.reload();
      assert.equal(await search.inputValue(),'qzz-no-such-result-zqq');
      await p.getByText('Clear filters').click();
      assert.equal(p.url(),base+root);
      assert.equal(await p.locator('[data-row]:visible').count(),Math.min(24,count));
      await layout();
    }
    for(const [alias,primary] of Object.entries(mergedInto)){
      await go('/cases/?q='+alias);
      assert.equal(await p.locator('[data-row]:visible').count(),1);
      const canonical=await p.locator('[data-row]:visible h3 a').getAttribute('href');
      const record=ledgers.find(l=>l.case_id===alias);
      const count=1+Object.values(mergedInto).filter(id=>id===primary).length;
      await p.goto(base+'/cases/'+record.slug+'/');
      await p.waitForURL(base+canonical);
      await layout();
      assert.equal(await p.locator('.route li[data-step=origin]').count(),count);
      assert.equal(await p.locator('.route li[data-step=return]').count(),count);
      assert.equal(await p.locator('.compare').count(),count);
      assert.equal(await p.locator('.current').count(),count);
    }
    await go('/changes/?kind=removed');
    assert.equal(await p.locator('[data-row]:visible:not([data-kind=removed])').count(),0);
    await go('/cases/?status=PRESENT');
    assert.equal(await p.locator('[data-row]:visible:not([data-status*="PRESENT"])').count(),0);
    await go([...urls][0]);
    await p.locator('.modes button').last().click();
    await p.locator('[data-mark]').click();
    assert.equal(await p.locator('.plain').count(),1);
    await p.locator('.share summary').click();
    assert.equal(await p.locator('.share a[download]:visible').count(),3);
    await layout();
    await p.keyboard.press('Escape');
    await p.locator('#record summary').click();
    assert.ok(await p.locator('#record a[download]').isVisible());
    await p.locator('.source-link a').click();
    await p.waitForURL('**/sources/*/');
    await layout();
    // Open a bookmark via a single filtered result. The artwork is also a link.
    const id='CASE-0174';
    await go('/cases/?q='+id);
    const card=p.locator('[data-row]:visible');
    const href=await card.locator('h3 a').getAttribute('href');
    await card.locator('[data-save]').click();
    await p.locator('[data-random]').click();
    await p.waitForURL(base+href);
    await layout();
    await p.locator('header [data-save][aria-pressed=true]').waitFor();
    const body=p.locator('[data-primary-text]');
    if(touch)assert.ok((await body.boundingBox()).y<900);
    await body.evaluate(e=>{const b=e.getBoundingClientRect();window.scrollBy(0,b.top+b.height*.4-90)});
    await p.waitForFunction(key=>JSON.parse(localStorage.getItem('anticitogenesis.reader.v1')).items[key].progress>.3,id);
    await go('/');
    assert.equal(await p.locator('[data-continue] a').first().getAttribute('href'),href+'#resume');
    await go('/reading/#saved');
    const saved=p.locator('[data-entry]:visible [data-url]');
    assert.equal(await saved.getAttribute('href'),href+'#resume');
    await saved.click();
    await p.waitForURL(base+href);
    await p.waitForFunction(()=>document.querySelector('[data-primary-text]').getBoundingClientRect().top<0);
    await body.evaluate(e=>window.scrollBy(0,e.getBoundingClientRect().bottom-innerHeight+20));
    await p.locator('[data-completed][aria-pressed=true]').waitFor({state:'attached'});
    assert.equal(await p.locator('[data-next-story]:visible').count(),1);
    assert.equal(await p.locator('[data-related] [data-story]:visible').count(),3);
    const similar=p.getByRole('button',{name:'More like this'});
    const pool=JSON.parse(await similar.getAttribute('data-discover'));
    await similar.click();
    await p.waitForURL(url=>pool.some(s=>s.href===url.pathname));
    assert.notEqual(p.url(),base+href);
    await go('/cases/?q='+id+'&unread=1');
    assert.ok(await p.locator('[data-empty]').isVisible());
    await go('/reading/#finished');
    await p.locator('[data-library] summary').click();
    await p.locator('[data-clear]').click();
    assert.equal(await p.locator('[data-entry]:visible').count(),0);
    await p.locator('[data-shelf=saved]').click();
    assert.equal(await saved.getAttribute('href'),href);
    await go('/methodology/');
    await p.locator('[data-next]').click();
    assert.equal(await p.locator('.scene:visible').count(),1);
    await go('/data/');
    console.log(width+'px passed with '+total+' features');
    await p.close();
  }
  assert.deepEqual(errors,[]);
} finally {await browser.close();}
