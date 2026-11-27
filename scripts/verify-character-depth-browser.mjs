import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {depthAssignments} from '../site/character-depth.mjs';
const {chromium}=await import(pathToFileURL(process.env.HF_PLAYWRIGHT_MODULE||'/Users/graceshi/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs').href);
const origin=process.env.HF_DEPTH_ORIGIN||'http://127.0.0.1:4193';
const output='docs/hanzifun-rebuild/evidence/character-depth-2026-11-26';
const glyphs=Object.values(depthAssignments).flat(),routes=glyphs.map(g=>'/dictionary/'+g+'/');
const report={date:new Date().toISOString(),surface:'Isolated local automated Chrome tests; no production or acoustic listening claim',layouts:[],axe:[],checks:[],pageErrors:[]};
let browser;
try{
 fs.mkdirSync(output,{recursive:true});browser=await chromium.launch({channel:'chrome',headless:true});report.browser=browser.version();
 const context=await browser.newContext({reducedMotion:'reduce'}),page=await context.newPage();page.on('pageerror',e=>report.pageErrors.push(e.message));
 for(const route of routes){
  assert.equal((await page.goto(origin+route)).status(),200);await page.locator('main h1').waitFor({state:'attached'});
  assert.equal(await page.locator('#examples .hf-char-word').count(),4);assert.equal(await page.locator('#sentences .hf-char-sentence').count(),4);
  for(const width of [360,390,768,1440]){
   await page.setViewportSize({width,height:900});const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);report.layouts.push({route,width,overflow});assert.equal(overflow,false,route+' '+width);
   if([390,1440].includes(width)){
    await page.addScriptTag({path:path.resolve('node_modules/axe-core/axe.min.js')});const r=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}}));report.axe.push({route,width,violations:r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))});assert.equal(r.violations.length,0,JSON.stringify(report.axe.at(-1)));
   }
  }
  const summary=page.locator('#usage-guide summary');await summary.focus();await page.keyboard.press('Enter');assert.equal(await page.locator('#usage-guide details').getAttribute('open'),'');await page.keyboard.press('Enter');
  await page.locator('[data-depth-comparison]').scrollIntoViewIfNeeded();await page.waitForFunction(()=>[...document.querySelectorAll('[data-depth-comparison] img')].every(i=>i.complete&&i.naturalWidth>0));
 }
 report.checks.push('23 routes HTTP 200; 92 layouts; 46 full-page axe scans; 23 keyboard self-checks; all comparison SVGs loaded');
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}}),plain=await nojs.newPage();
 for(const route of routes){await plain.goto(origin+route);assert.equal(await plain.locator('#examples .hf-char-word').count(),4);assert.equal(await plain.locator('#sentences .hf-char-sentence').count(),4);assert.equal(await plain.locator('#usage-guide').isVisible(),true);await plain.locator('#usage-guide summary').click();assert.equal(await plain.locator('#usage-guide details').getAttribute('open'),'');}
 await nojs.close();report.checks.push('All 23 pages retain all eight contexts and native answer disclosure without JavaScript');
 const speechContext=await browser.newContext();await speechContext.addInitScript(()=>{
  window.__spoken=[];Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(text){this.text=text;}}});Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'zh-CN',name:'Synthetic Mandarin test voice'}],cancel(){},resume(){},speak(u){window.__spoken.push(u.text);u.onstart?.();u.onend?.();}}});
 });const sound=await speechContext.newPage();let dispatched=0;
 for(const route of routes){await sound.goto(origin+route);const buttons=sound.locator('#examples [data-pronunciation], #sentences [data-pronunciation]');for(let i=0;i<8;i++){const button=buttons.nth(i),text=await button.getAttribute('data-speech-text');await button.click();await sound.waitForFunction(text=>window.__spoken.includes(text),text);dispatched++;}}
 await speechContext.close();report.checks.push(dispatched+' word/sentence buttons dispatch exact Chinese text to a synthetic Mandarin API; no acoustic approval inferred');
 await page.goto(origin+'/dictionary/力/');await page.locator('[data-hf-save]').click();await page.locator('[data-hf-save-status]').filter({hasText:'Saved on this device.'}).waitFor();await page.reload();await page.goto(origin+'/flashcards/my-words/');await page.waitForFunction(()=>document.querySelector('[data-guest-words]')?.textContent.includes('力'));report.checks.push('Cursor-authored page keeps real save, refresh persistence and saved-character discovery');
 await page.goto(origin+'/dictionary/说/');await page.locator('[data-hf-stroke-toggle]').click();assert.equal(await page.locator('#character-strokes').getAttribute('open'),'');report.checks.push('Rewritten 说 page keeps existing stroke-order tool');
 await page.goto(origin+'/review-character-depth.html');assert.equal(await page.locator('tbody tr').count(),23);await page.locator('a[href="/dictionary/茶/"]').click();assert.ok(decodeURIComponent(page.url()).endsWith('/dictionary/茶/'));report.checks.push('One local review index links to 23 complete pages; actual navigation checked');
 const capture=async(route,width,selector,name)=>{await page.setViewportSize({width,height:width===390?844:1000});await page.goto(origin+route);await page.evaluate(async selector=>{await document.fonts.ready;document.querySelector(selector).scrollIntoView({block:'start'});await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));},selector);await page.screenshot({path:path.join(output,name),animations:'disabled'});};
 await capture('/review-character-depth.html',1440,'h1','review-index.png');
 for(const [g,id] of [['爱','ai'],['说','shuo'],['茶','cha']])for(const width of [390,1440])await capture('/dictionary/'+g+'/',width,'#examples',id+'-'+width+'.png');
 assert.deepEqual(report.pageErrors,[]);
}catch(error){report.failure=error.stack;throw error;}finally{fs.mkdirSync(output,{recursive:true});fs.writeFileSync(path.join(output,'browser.json'),JSON.stringify(report,null,2)+'\n');await browser?.close();}
console.log(JSON.stringify({browser:report.browser,layouts:report.layouts.length,axe:report.axe.length,checks:report.checks,pageErrors:report.pageErrors},null,2));
