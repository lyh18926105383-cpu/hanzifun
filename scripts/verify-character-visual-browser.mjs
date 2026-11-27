import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {depthAssignments} from '../site/character-depth.mjs';
const {chromium}=await import(pathToFileURL(process.env.HF_PLAYWRIGHT_MODULE||'/Users/graceshi/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs').href);
const origin=process.env.HF_DEPTH_ORIGIN||'http://127.0.0.1:4193';
const output=process.env.HF_VISUAL_EVIDENCE||'docs/hanzifun-rebuild/evidence/character-visual-2026-11-26';
const glyphs=Object.values(depthAssignments).flat(),routes=glyphs.map(glyph=>'/dictionary/'+encodeURIComponent(glyph)+'/');
const shots=new Map([['爱','ai'],['好','hao'],['茶','cha']]);
const report={date:new Date().toISOString(),surface:'Isolated local Chrome checks for the 23 depth pages; no production or acoustic-listening claim',layouts:[],axe:[],checks:[],pageErrors:[],screenshots:[]};
async function navigate(page,url){
 for(let attempt=0;attempt<3;attempt++)try{return await page.goto(url,{waitUntil:'domcontentloaded'});}catch(error){if(attempt===2||!/ERR_CONNECTION_CLOSED|ERR_CONNECTION_RESET|ERR_TIMED_OUT|Timeout/i.test(error.message))throw error;}
}
let browser;
const slug=glyph=>shots.get(glyph);
try{
 fs.mkdirSync(output,{recursive:true});browser=await chromium.launch({channel:'chrome',headless:true});report.browser=browser.version();
 const context=await browser.newContext({reducedMotion:'reduce'}),page=await context.newPage();page.setDefaultTimeout(20000);page.on('pageerror',error=>report.pageErrors.push(error.message));
 for(const route of routes){
  const glyph=decodeURIComponent(route.split('/')[2]);
  assert.equal((await navigate(page,origin+route)).status(),200,route);
  await page.locator('main h1.hf-depth-page-title').waitFor({state:'visible'});
  const memoryImage=page.locator('.hf-depth-memory img');
  await memoryImage.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>{const image=document.querySelector('.hf-depth-memory img');return !!(image&&image.complete&&image.naturalWidth>0);});
  assert.equal(await page.locator('#examples .hf-char-word').count(),4,glyph);
  assert.equal(await page.locator('#sentences .hf-char-sentence').count(),4,glyph);
  for(const width of [360,390,768,1440]){
   await page.setViewportSize({width,height:width<=390?844:1000});
   const facts=await page.evaluate(()=>{
    const h1=document.querySelector('main h1');const box=h1.getBoundingClientRect();const style=getComputedStyle(h1);
    const mnemonic=document.querySelector('p.hf-char-mnemonic');const figure=mnemonic?.nextElementSibling;const image=figure?.querySelector('img');
    const rows=[...document.querySelectorAll('#usage-guide .hf-depth-row')];
    const measured=rows.map(row=>{
     const copy=row.querySelector('.hf-depth-copy').getBoundingClientRect();const aside=row.querySelector('.hf-depth-aside').getBoundingClientRect();
     const heading=row.querySelector('h2, h3');const headingStyle=heading?getComputedStyle(heading):null;
     return {copyLeft:copy.left,asideLeft:aside.left,copyTop:copy.top,asideTop:aside.top,copyWidth:copy.width,asideWidth:aside.width,lineRatio:headingStyle?parseFloat(headingStyle.lineHeight)/parseFloat(headingStyle.fontSize):0};
    });
    const gaps=rows.slice(1).map(row=>{const heading=row.querySelector('h2, h3');const previous=row.previousElementSibling;return heading&&previous?heading.getBoundingClientRect().top-previous.getBoundingClientRect().bottom:0;});
    return {title:document.title,h1:h1.innerText.replace(/\s+/g,' ').trim(),h1Visible:style.visibility!=='hidden'&&style.display!=='none'&&style.position!=='absolute'&&box.height>12&&box.width>40,memoryNext:!!figure?.classList.contains('hf-depth-memory'),loaded:!!(image&&image.complete&&image.naturalWidth>0),currentSrc:image?.currentSrc||'',srcset:image?.getAttribute('srcset')||'',width:image?.getAttribute('width')||'',measured,gaps,overflow:document.documentElement.scrollWidth>window.innerWidth+1};
   });
   assert.equal(facts.overflow,false,route+' '+width+' overflow');
   assert.equal(facts.h1Visible,true,glyph+' H1 hidden at '+width);assert.equal(facts.title,facts.h1,glyph+' title/H1');
   assert.equal(facts.memoryNext,true,glyph+' memory figure');assert.equal(facts.loaded,true,glyph+' memory image');
   assert.match(facts.currentSrc,/\.webp($|\?)/,glyph+' webp');assert.match(facts.srcset,/480w/);assert.match(facts.srcset,new RegExp(facts.width+'w'));
   facts.measured.forEach((row,index)=>{
    assert.ok(row.lineRatio+1e-9>=1.3,glyph+' cramped heading');
    if(width<=760){assert.ok(Math.abs(row.copyLeft-row.asideLeft)<16,glyph+' phone columns');assert.ok(row.copyTop<=row.asideTop+2,glyph+' phone order');}
    else if(index%2===0){assert.ok(row.asideLeft<row.copyLeft-8,glyph+' odd visual side');assert.ok(row.copyWidth>row.asideWidth+8,glyph+' odd text width');}
    else {assert.ok(row.copyLeft<row.asideLeft-8,glyph+' even visual side');assert.ok(row.copyWidth>row.asideWidth+8,glyph+' even text width');}
   });
   for(const gap of facts.gaps)assert.ok(gap>=40&&gap<=80,glyph+' heading gap '+gap+' at '+width);
   report.layouts.push({route,width,overflow:false,title:facts.title,gaps:facts.gaps.map(gap=>Math.round(gap))});
   if([390,1440].includes(width)){
    await page.addScriptTag({path:path.resolve('node_modules/axe-core/axe.min.js')});
    const axe=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}}));
    report.axe.push({route,width,violations:axe.violations.map(violation=>({id:violation.id,nodes:violation.nodes.map(node=>node.target)}))});
    assert.equal(axe.violations.length,0,JSON.stringify(report.axe.at(-1)));
    if(shots.has(glyph)){
     for(const [selector,name] of [['.hf-depth-memory','story'],['#usage-guide','guide']]){
      const file=slug(glyph)+'-'+name+'-'+width+'.png';
      await page.locator(selector).screenshot({path:path.join(output,file),animations:'disabled'});report.screenshots.push(file);
     }
    }
   }
  }
  const summary=page.locator('#usage-guide summary');await summary.focus();await page.keyboard.press('Enter');assert.equal(await page.locator('#usage-guide details').getAttribute('open'),'');await page.keyboard.press('Enter');assert.equal(await page.locator('#usage-guide details').getAttribute('open'),null);
 }
 report.checks.push('23 routes HTTP 200; 92 layouts; visible H1 equals title; memory WebP follows the story; odd/even text is wider; phone is one column; H3 gap is 40–80px; 46 axe scans; keyboard quiz');
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}}),plain=await nojs.newPage();
 for(const route of routes){await navigate(plain,origin+route);assert.equal(await plain.locator('#examples .hf-char-word').count(),4);assert.equal(await plain.locator('#sentences .hf-char-sentence').count(),4);assert.equal(await plain.locator('main h1').isVisible(),true);assert.equal(await plain.locator('.hf-depth-memory img').getAttribute('src')===null,false);await plain.locator('#usage-guide summary').click();assert.equal(await plain.locator('#usage-guide details').getAttribute('open'),'');}
 await nojs.close();report.checks.push('All 23 pages keep the heading, eight contexts, memory image and native answer without JavaScript');
 const speechContext=await browser.newContext();await speechContext.addInitScript(()=>{
  window.__spoken=[];Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(text){this.text=text;}}});Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'zh-CN',name:'Synthetic Mandarin test voice'}],cancel(){},resume(){},speak(utterance){window.__spoken.push(utterance.text);utterance.onstart?.();utterance.onend?.();}}});
 });const sound=await speechContext.newPage();let dispatched=0;
 for(const route of routes){await navigate(sound,origin+route);const buttons=sound.locator('#examples [data-pronunciation], #sentences [data-pronunciation]');for(let index=0;index<8;index++){const button=buttons.nth(index),text=await button.getAttribute('data-speech-text');await button.click();await sound.waitForFunction(value=>window.__spoken.includes(value),text);dispatched++;}}
 await speechContext.close();report.checks.push(dispatched+' word/sentence buttons dispatch the exact Chinese text to a synthetic Mandarin API; no acoustic approval inferred');
 await navigate(page,origin+'/dictionary/'+encodeURIComponent('力')+'/');await page.locator('[data-hf-save]').click();await page.locator('[data-hf-save-status]').filter({hasText:'Saved on this device.'}).waitFor();await page.reload();await navigate(page,origin+'/flashcards/my-words/');await page.waitForFunction(()=>document.querySelector('[data-guest-words]')?.textContent.includes('力'));report.checks.push('力 keeps save, refresh persistence and saved-character discovery');
 await navigate(page,origin+'/dictionary/'+encodeURIComponent('说')+'/');await page.locator('[data-hf-stroke-toggle]').click();assert.equal(await page.locator('#character-strokes').getAttribute('open'),'');report.checks.push('说 keeps the existing stroke-order control');
 if(!process.env.HF_VISUAL_SKIP_REVIEW){
 await navigate(page,origin+'/review-character-depth.html');assert.equal(await page.locator('tbody tr').count(),23);await page.locator('a[href="/dictionary/茶/"], a[href="/dictionary/'+encodeURIComponent('茶')+'/"]').first().click();assert.ok(decodeURIComponent(page.url()).endsWith('/dictionary/茶/'));report.checks.push('Local review index links to 23 pages; 茶 navigation checked');
 }
 assert.deepEqual(report.pageErrors,[]);
}catch(error){report.failure=error.stack;throw error;}finally{fs.mkdirSync(output,{recursive:true});fs.writeFileSync(path.join(output,'browser.json'),JSON.stringify(report,null,2)+'\n');await browser?.close();}
console.log(JSON.stringify({browser:report.browser,layouts:report.layouts.length,axe:report.axe.length,screenshots:report.screenshots,checks:report.checks,pageErrors:report.pageErrors},null,2));
