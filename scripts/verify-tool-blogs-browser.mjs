import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL,fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const {chromium}=await import('/Users/graceshi/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs');
const {editorialContent}=await import(pathToFileURL(root+'/site/editorial-workflow.mjs'));
const articles=editorialContent.articles.filter(a=>a.layout==='tool-guide');
const output=process.env.HF_TOOL_BLOG_EVIDENCE||path.join(root,'docs/hanzifun-rebuild/evidence/tool-blogs-2026-11-26');
const origin=process.env.HF_TOOL_BLOG_ORIGIN||'http://127.0.0.1:4194';
const report={date:new Date().toISOString(),layouts:[],axe:[],checks:[],errors:[],external:[],screenshots:[]};
async function navigate(page,url){
 for(let attempt=0;attempt<3;attempt++)try{return await page.goto(url,{waitUntil:'domcontentloaded'});}catch(error){if(attempt===2||!/ERR_CONNECTION_CLOSED|ERR_CONNECTION_RESET|ERR_TIMED_OUT|Timeout/i.test(error.message))throw error;}
}
let browser;
try{
fs.mkdirSync(output,{recursive:true});browser=await chromium.launch({channel:'chrome',headless:true});report.browser=browser.version();
const context=await browser.newContext({reducedMotion:'reduce'}),page=await context.newPage();
page.on('pageerror',e=>report.errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(origin)&&!r.url().startsWith('data:'))report.external.push(r.url());});
for(const a of articles){
 const route='/blog/'+a.slug+'/';assert.equal((await navigate(page,origin+route)).status(),200);assert.equal(await page.locator('main h1').count(),1);
 for(const width of [360,390,768,1440]){
  await page.setViewportSize({width,height:900});await page.evaluate(()=>document.fonts.ready);await page.waitForFunction(()=>Array.from(document.querySelectorAll('main img')).every(i=>i.complete&&i.naturalWidth>0));
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);report.layouts.push({route,width,overflow});assert.equal(overflow,false,route+' width '+width);
  if([390,1440].includes(width)){
   await page.addScriptTag({path:root+'/node_modules/axe-core/axe.min.js'});const axe=await page.evaluate(()=>window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}}));report.axe.push({route,width,violations:axe.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))});assert.equal(axe.violations.length,0,JSON.stringify(report.axe.at(-1)));
  }
 }
 await page.locator('.tg-toc a[href="#tool-preview"]').click();assert.ok(page.url().endsWith('#tool-preview'));
 const example=page.locator('.tg-result-details summary');await example.focus();await page.keyboard.press('Enter');assert.equal(await page.locator('.tg-result-details').getAttribute('open'),'');assert.ok(await page.locator('.tg-tool-result').isVisible());
 await page.locator('section#questions summary,section#frequently-asked-questions summary').first().focus();await page.keyboard.press('Enter');assert.equal(await page.locator('section#questions details,section#frequently-asked-questions details').first().getAttribute('open'),'');
 assert.equal(await page.locator('main [data-article-cta]').count(),3);
 for(const place of ['hero','preview','end']){await page.locator('[data-article-cta="'+place+'"]').click();assert.ok(page.url().includes(a.slug==='chinese-name-meaning'?'/tools/chinese-name-generator/':'/tools/zodiac-elements-calculator/'));await navigate(page,origin+route);}
 if(a.slug==='chinese-name-meaning'){
  await page.locator('[data-article-cta="hero"]').click();await page.locator('form[data-cultural-form="names"] select[name="style"]').selectOption('calm');await page.locator('input[name="surname"]').fill('林');await page.locator('input[name="sound"]').fill('');await page.locator('input[name="displayName"]').fill('');await page.locator('form[data-cultural-form="names"] button[type="submit"]').click();await page.locator('[data-cultural-tool="names"] [data-cultural-result] [data-name-candidate="林安"]').waitFor();assert.equal(await page.locator('[data-cultural-tool="names"] [data-cultural-result] [data-name-candidate="林休"]').count(),1);assert.equal(await page.locator('[data-cultural-tool="names"] [data-cultural-result] [data-name-candidate]').count(),2);
 }else{
  await page.locator('[data-article-cta="hero"]').click();await page.locator('input[name="date"]').fill(a.slug==='how-to-find-your-chinese-zodiac-element'?'2027-02-05':'2027-02-06');await page.locator('form[data-cultural-form="zodiac"] button[type="submit"]').click();await page.locator('[data-cultural-tool="zodiac"] [data-cultural-result] [data-lunar-label]').waitFor();assert.equal(await page.locator('[data-cultural-tool="zodiac"] [data-cultural-result] [data-lunar-label]').innerText(),a.slug==='how-to-find-your-chinese-zodiac-element'?'丙午':'丁未');
 }
 report.checks.push({route,cta:'All 3 CTAs navigate to the actual tool',demo:'Actual form reproduced the article result',keyboard:'TOC, result disclosure and FAQ work'});
 await navigate(page,origin+route);await page.setViewportSize({width:1440,height:1000});await page.evaluate(()=>document.fonts.ready);const desktop=a.slug+'-desktop.png';await page.screenshot({path:path.join(output,desktop),animations:'disabled'});report.screenshots.push(desktop);
 await page.setViewportSize({width:390,height:844});const mobile=a.slug+'-mobile.png';await page.screenshot({path:path.join(output,mobile),animations:'disabled'});report.screenshots.push(mobile);
 if(a.slug==='chinese-name-meaning'){await page.locator('#tool-preview').scrollIntoViewIfNeeded();const p='name-preview-mobile.png';await page.screenshot({path:path.join(output,p),animations:'disabled'});report.screenshots.push(p);}
}
const plain=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}}),nojs=await plain.newPage();
for(const a of articles){await navigate(nojs,origin+'/blog/'+a.slug+'/');assert.ok((await nojs.locator('.tg-prose').innerText()).length>7000);await nojs.locator('.tg-result-details summary').click();assert.equal(await nojs.locator('.tg-result-details').getAttribute('open'),'');assert.equal(await nojs.locator('main [data-article-cta]').count(),3);}
await plain.close();report.checks.push('All four articles retain full prose, static real results, native disclosure and CTA without JavaScript');
await navigate(page,origin+'/blog/');await page.locator('[data-blog-search]').fill('Chinese name meaning');assert.equal(await page.locator('[data-blog-card]:visible').count(),1);await page.locator('[data-blog-card]:visible h3 a').click();assert.ok(page.url().endsWith('/blog/chinese-name-meaning/'));report.checks.push('Blog search discovers and opens the new name guide');
if(!process.env.HF_TOOL_BLOG_SKIP_REVIEW){
await navigate(page,origin+'/review-tool-blogs.html');assert.equal(await page.locator('.review-card').count(),4);await page.locator('a[href="/blog/year-of-the-goat-2027/"]').click();assert.ok(page.url().endsWith('/blog/year-of-the-goat-2027/'));report.checks.push('Review index contains all four pages and navigation works');
}
assert.deepEqual(report.errors,[]);
const unexpected=report.external.filter(url=>!(origin==='https://hanzifun.online'&&/^https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js\//.test(url)));
report.hostingBeaconObserved=[...new Set(report.external.filter(url=>!unexpected.includes(url)))];assert.deepEqual(unexpected,[]);
}catch(error){report.failure=error.stack;throw error;}finally{fs.mkdirSync(output,{recursive:true});fs.writeFileSync(path.join(output,'browser.json'),JSON.stringify(report,null,2)+'\n');await browser?.close();}
console.log(JSON.stringify({browser:report.browser,layouts:report.layouts.length,axe:report.axe.length,checks:report.checks,errors:report.errors},null,2));
