import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';

const playwright=process.env.HF_PLAYWRIGHT_MODULE||'/Users/graceshi/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
const {chromium}=await import(pathToFileURL(playwright).href);
const origin=process.env.HF_ADSENSE_ORIGIN||'http://127.0.0.1:4193';
const output=process.env.HF_ADSENSE_EVIDENCE||'docs/hanzifun-rebuild/evidence/adsense-batch1-2026-11-23';
const routes=['/kids/','/dictionary/说/','/dictionary/先/','/dictionary/来/','/blog/shuo-jiang-tan-chinese/','/blog/lai-qu-chinese-direction/','/privacy/'];
const report={date:new Date().toISOString(),surface:'Local Chrome, isolated browser profile; no production verification',layouts:[],axe:[],checks:[],pageErrors:[],externalRequests:[]};
let browser;
try{
 fs.mkdirSync(output,{recursive:true});browser=await chromium.launch({channel:'chrome',headless:true});report.browser=browser.version();
 const context=await browser.newContext({reducedMotion:'reduce'}),page=await context.newPage();
 page.on('pageerror',error=>report.pageErrors.push(error.message));page.on('request',request=>{if(!request.url().startsWith(origin)&&!request.url().startsWith('data:'))report.externalRequests.push(request.url());});
 for(const route of routes){
  const response=await page.goto(origin+route);assert.equal(response.status(),200);
  await page.locator('main h1').waitFor();
  for(const width of [360,390,768,1440]){
   await page.setViewportSize({width,height:900});
   const layout=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,overflow:document.documentElement.scrollWidth>innerWidth+1}));
   report.layouts.push({route,...layout});assert.equal(layout.overflow,false,JSON.stringify(report.layouts.at(-1)));
   if([390,1440].includes(width)){
    await page.addScriptTag({path:path.resolve('node_modules/axe-core/axe.min.js')});
    const result=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}}));
    report.axe.push({route,width,violations:result.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))});assert.equal(result.violations.length,0,JSON.stringify(report.axe.at(-1)));
   }
  }
  if(route.startsWith('/dictionary/')){
   const summary=page.locator('#usage-guide summary');await summary.focus();await page.keyboard.press('Enter');assert.equal(await page.locator('#usage-guide details').getAttribute('open'),'');await page.keyboard.press('Enter');
   assert.equal(await page.locator('#usage-guide').isVisible(),true);
  }
 }
 report.checks.push('Seven routes HTTP 200; 28 responsive layouts; 14 full-page axe scans; three keyboard answer toggles');
 await page.goto(origin+'/blog/');await page.locator('[data-blog-search]').fill('说, 讲');assert.equal(await page.locator('[data-blog-card]:visible').count(),1);await page.locator('[data-blog-card]:visible h3 a').click();assert.ok(page.url().endsWith('/blog/shuo-jiang-tan-chinese/'));report.checks.push('New speaking article discoverable through blog search and actual click');
 await page.goto(origin+'/dictionary/来/');await page.locator('a[href="/blog/lai-qu-chinese-direction/"]').click();assert.ok(page.url().endsWith('/blog/lai-qu-chinese-direction/'));
 const save=page.locator('[data-hf-save="char:6765"]');await save.click();await page.locator('[data-hf-save-status]').filter({hasText:'Saved on this device.'}).waitFor();await page.reload();await page.goto(origin+'/flashcards/my-words/');await page.waitForFunction(()=>document.querySelector('[data-guest-words]')?.textContent.includes('来'));report.checks.push('Direction article uses real supplemental-character save; record survives refresh in an isolated profile');
 await page.goto(origin+'/kids/');await page.locator('#family-guide a[href="/worksheets/family/"]').click();assert.equal(await page.locator('.worksheet-card').count(),6);await page.evaluate(()=>window.print=()=>window.__printCalled=true);await page.locator('[data-print]').click();assert.equal(await page.evaluate(()=>window.__printCalled),true);report.checks.push('Family guide reaches existing six-card printable; print button invokes the browser');
 const speechContext=await browser.newContext();await speechContext.addInitScript(()=>{
  window.__spoken=[];Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(text){this.text=text;}}});Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'zh-CN',name:'Synthetic Mandarin test voice'}],cancel(){},resume(){},speak(u){window.__spoken.push(u.text);u.onstart?.();u.onend?.();}}});
 });const speechPage=await speechContext.newPage();
 for(const route of routes.filter(r=>r.startsWith('/dictionary/'))){await speechPage.goto(origin+route);const buttons=speechPage.locator('#usage-guide [data-pronunciation]');assert.equal(await buttons.count(),4);for(let i=0;i<4;i++){const button=buttons.nth(i),expected=await button.getAttribute('data-speech-text');await button.click();await speechPage.waitForFunction(text=>window.__spoken.includes(text),expected);}}
 await speechContext.close();report.checks.push('Twelve new example buttons dispatch their exact Chinese text through a synthetic Mandarin speech API; acoustic pronunciation is not asserted');
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}}),plain=await nojs.newPage();
 for(const route of routes.slice(0,6)){await plain.goto(origin+route);assert.equal(await plain.locator('main h1').count(),1);if(route.startsWith('/dictionary/')){assert.equal(await plain.locator('#usage-guide').isVisible(),true);assert.equal(await plain.locator('#usage-guide ol li').count(),4);}else if(route==='/kids/')assert.equal(await plain.locator('#family-guide li').count(),12);else assert.ok(await plain.locator('main article section').count()>=6);}
 await nojs.close();report.checks.push('All six complete local lessons remain readable without JavaScript');
 const capture=async(route,width,selector,name)=>{
  await page.setViewportSize({width,height:width===390?844:1000});await page.goto(origin+route);await page.evaluate(async selector=>{await document.fonts.ready;document.querySelector(selector).scrollIntoView({block:'start'});await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));},selector);await page.screenshot({path:path.join(output,name),animations:'disabled'});
 };
 await capture('/kids/',1440,'#family-guide','kids-desktop.png');await capture('/kids/',390,'#family-guide','kids-mobile.png');
 await capture('/dictionary/说/',1440,'#usage-guide','shuo-desktop.png');await capture('/dictionary/说/',390,'#usage-guide','shuo-mobile.png');
 await page.goto(origin+'/blog/lai-qu-chinese-direction/');await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:path.join(output,'direction-desktop.png')});
 assert.deepEqual(report.pageErrors,[]);assert.deepEqual(report.externalRequests,[]);
}catch(error){report.failure=error.stack;throw error;}finally{fs.mkdirSync(output,{recursive:true});fs.writeFileSync(path.join(output,'browser.json'),JSON.stringify(report,null,2)+'\n');await browser?.close();}
console.log(JSON.stringify({browser:report.browser,layouts:report.layouts.length,axe:report.axe.length,checks:report.checks,pageErrors:report.pageErrors},null,2));
