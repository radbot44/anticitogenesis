import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const width of [1440,390,320]){
  const p=await browser.newPage({viewport:{width,height:915},hasTouch:width<600});
  p.setDefaultTimeout(4500);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  const layout=()=>p.evaluate(()=>document.documentElement.scrollWidth===innerWidth);
  await p.goto('http://127.0.0.1:4348/');
  await p.locator('article').first().waitFor();
  assert.ok(await layout());
  assert.ok(await p.locator('article').count()>=182);
  await p.selectOption('#team','Pilot');
  assert.equal(await p.locator('article').count(),6);
  await p.evaluate(()=>document.fonts.ready);
  for(const img of await p.locator('article img').all()){
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(e=>e.decode());
  }
  await p.evaluate(()=>window.scrollTo(0,0));
  if(width===1440)await p.screenshot({path:'scratch/artwork/desk.png'});
  await p.locator('article button').first().click();
  await p.locator('dialog img').evaluate(e=>e.decode());
  assert.ok(await p.locator('dialog li').count()>0);
  await p.locator('#next').click();
  await p.keyboard.press('Escape');
  await p.locator('a[href="#prompts"]').click();
  await p.locator('#assignments .team').first().waitFor();
  assert.ok(await layout());
  assert.equal(await p.locator('.team').count(),12);
  // Exercise every button without replacing the user's clipboard.
  await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.lastText=text}}}));
  for(const team of 'ABCDEFGHIJKL'){
   const text=await p.locator('#team-'+team+' textarea').inputValue();
   assert.ok(text.includes('artwork/teams/'+team+'.json'));
   await p.locator('#team-'+team+' button').click();
   assert.equal(await p.evaluate(()=>window.lastText),text);
  }
  await p.locator('#team-L a').click();
  await p.locator('article').first().waitFor();
  assert.equal(await p.locator('article').count(),14);
  const preview=process.env.ART_TEST_URL;
  if(preview){
   await p.goto(preview+'/cases/?q=CASE-0061');
   const card=p.locator('.illustrated[data-id="CASE-0061"]');
   await card.waitFor();
   const image=await card.locator('.zoom img').boundingBox();
   const icon=await card.locator('.zoom span').boundingBox();
   assert.ok(icon.y>=image.y+image.height-1,'Keep zoom control outside the artwork');
   await card.locator('.artwork .zoom').click();
   await p.locator('.art-viewer img').evaluate(e=>e.decode());
   assert.ok(await p.locator('.art-viewer section a').count()>=3);
   assert.ok(await p.locator('.art-viewer').evaluate(d=>d.scrollWidth<=d.clientWidth));
   await p.keyboard.press('Escape');
   await card.locator('h3 a').click();
   await p.locator('header .artwork').waitFor();
   assert.ok(await layout());
   await p.locator('header .artwork details summary').click();
   assert.ok(await p.locator('header .artwork li').first().isVisible());
  }
  assert.deepEqual(errors,[]);
  console.log(width+'px review and assignments passed');
  await p.close();
 }
}finally{await browser.close()}
