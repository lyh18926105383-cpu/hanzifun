import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {parseFragment} from 'parse5';
import {escapeHtml as e} from './dictionary-data.mjs';
import {blogShell} from './components/blog-shell.mjs';
import {publishedCatalog,culturalResultHtml,queryZodiac,queryNames,TOOL_PATHS} from './pages/cultural-tools.mjs';

export const toolGuideRegistry={
 'year-of-the-goat-2027':{image:'goat-2027',label:'The 2027 Goat year',tool:'zodiac',input:{date:'2027-02-06'},inputLabel:'Date: 6 February 2027',resultLabel:'丁未 · Fire Goat / Sheep',benefit:'Check the exact date before choosing an animal.',cta:'Find your animal and element'},
 'chinese-zodiac-elements':{image:'zodiac-elements',label:'The five elements',tool:'zodiac',input:{date:'2027-02-06'},inputLabel:'Date: 6 February 2027',resultLabel:'丁 → Fire · 未 → Goat / Sheep',benefit:'See which part of the year label supplies the element.',cta:'Explore your year-stem element'},
 'how-to-find-your-chinese-zodiac-element':{image:'find-zodiac',label:'Find your zodiac element',tool:'zodiac',input:{date:'2027-02-05'},inputLabel:'Date: 5 February 2027',resultLabel:'丙午 · Fire Horse',benefit:'A full date gives you a calendar year you can check.',cta:'Check your birthday'},
 'chinese-name-meaning':{image:'name-meaning',label:'Read a Chinese name',tool:'names',input:{style:'calm',surname:'林'},inputLabel:'Feeling: Quiet & calm · First character: 林 · Pinyin and display name: blank',resultLabel:'林安 · 林休',benefit:'Compare the characters, sounds and dictionary senses.',cta:'Explore Chinese name characters'}
};
const base=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,base),'utf8');
const digest=value=>createHash('sha256').update(value).digest('hex');
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join(' ');
const nodes=n=>[n,...(n.childNodes||[]).flatMap(nodes)];
export function toolGuideConfig(slug){const c=toolGuideRegistry[slug];if(!c)throw Error('Unknown tool-guide slug: '+slug);return c;}
export function guideBody(slug){toolGuideConfig(slug);return read('content/editorial/tool-guides/'+slug+'.html');}
export function toolGuideReadTime(slug){const words=text(parseFragment(guideBody(slug).replace('{{tool-preview}}',''))).match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g)||[];return {words:words.length,minutes:Math.ceil(words.length/200)};}
export function toolGuidePreview(slug){
 const c=toolGuideConfig(slug),catalog=publishedCatalog();
 // Reuse the actual tool renderer, removing its save buttons in this read-only sample.
 const result=c.tool==='zodiac'?queryZodiac(c.input.date,catalog):queryNames(c.input,catalog);
 if(result.status!=='ok')throw Error('Invalid tool-guide demonstration: '+slug);
 const html=culturalResultHtml(c.tool,c.input,catalog).replace(/<button\b[^>]*>[\s\S]*?<\/button>/g,'').replace(/<h3\b/g,'<h4').replace(/<\/h3>/g,'</h4>').replace(/<h2\b/g,'<h3').replace(/<\/h2>/g,'</h3>');
 return `<section class="tg-preview" id="tool-preview" aria-labelledby="tool-preview-title"><div class="tg-preview-intro"><p class="tg-eyebrow">From the real tool</p><h2 id="tool-preview-title">${e(c.benefit)}</h2><p>This read-only example uses the tool’s current result logic. Open the tool to change the inputs.</p></div><dl class="tg-input-output"><div><dt>Input</dt><dd>${e(c.inputLabel)}</dd></div><div><dt>Result</dt><dd lang="${c.tool==='names'?'zh-CN':'en'}">${e(c.resultLabel)}</dd></div></dl><details class="tg-result-details"><summary>Read the actual dictionary result</summary><div class="tg-tool-result">${html}</div></details><p><a class="blog-button" data-article-cta="preview" href="${TOOL_PATHS[c.tool]}">${e(c.cta)} <span aria-hidden="true">↗</span></a></p></section>`;
}
export function toolGuideInputs(slug){
 const c=toolGuideConfig(slug),html=guideBody(slug),ast=parseFragment(html),all=nodes(ast);
 if((html.match(/\{\{tool-preview\}\}/g)||[]).length!==1)throw Error('Expected one real tool preview: '+slug);
 if(all.some(n=>['script','style','h1','html','head','main','article','iframe','form','input','button'].includes(n.tagName)||n.attrs?.some(a=>/^on/i.test(a.name)||/^(?:javascript|data):/i.test(a.value))))throw Error('Unsafe tool-guide fragment: '+slug);
 const ids=all.flatMap(n=>(n.attrs||[]).filter(a=>a.name==='id').map(a=>a.value));
 if(new Set(ids).size!==ids.length||ids.includes('tool-preview'))throw Error('Duplicate tool-guide anchor: '+slug);
 if(all.some(n=>n.tagName==='table'&&!n.childNodes.some(c=>c.tagName==='caption')))throw Error('Tool-guide table needs a caption: '+slug);
 if(toolGuideReadTime(slug).words<1000)throw Error('Tool guide needs substantial prose: '+slug);
 return {html,preview:toolGuidePreview(slug),config:c,assets:Object.fromEntries([c.image+'.svg',c.image+'.png'].map(file=>[file,digest(fs.readFileSync(new URL('public/site-assets/blog/tool-guides/'+file,base)))])),rendererSha256:digest(read('site/tool-guide-articles.mjs')),stylesheetSha256:digest(read('public/site-assets/tool-guides.v1.css'))};
}
export function toolGuidePresentation(a){const c=toolGuideConfig(a.slug);return {imageSrc:a.image.src,imageWidth:1200,imageHeight:900,alt:a.image.alt,minutes:toolGuideReadTime(a.slug).minutes,category:'culture'};}
export function toolGuidePage(a,{show,approved}){
 const c=toolGuideConfig(a.slug),shell=blogShell({article:true}),date=a.published||a.modified;
 const copy=show?guideBody(a.slug).replace('{{tool-preview}}',toolGuidePreview(a.slug)):'';
 const headings=nodes(parseFragment(copy)).filter(n=>n.tagName==='section'&&n.attrs?.some(a=>a.name==='id')).map(n=>({id:n.attrs.find(a=>a.name==='id').value,label:text(nodes(n).find(x=>x.tagName==='h2')||{}).trim()})).filter(x=>x.label);
 return {path:'/blog/'+a.slug+'/',title:a.title,documentTitle:a.title,description:a.description,breadcrumbLabel:c.label,bodyClass:'blog-page tg-page',...shell,
 blogPosting:show,editorialArticle:show?a:null,socialImage:show?{src:'/site-assets/blog/tool-guides/'+c.image+'.png',alt:a.image.alt,width:1200,height:900,mimeType:'image/png'}:null,
 head:'<link rel="stylesheet" href="/site-assets/blog.v1.css"><link rel="stylesheet" href="/site-assets/tool-guides.v1.css"><link rel="alternate" type="application/rss+xml" title="HanziFun Blog" href="/blog/feed.xml">',
 content:`<article class="tg-article"><header class="container tg-hero"><div><p class="tg-eyebrow">Chinese Culture${approved?'':' · Draft for review'}</p><h1>${e(a.h1)}</h1>${show?`<p class="tg-meta">By <span data-editorial-author>${e(a.author.name)}</span> · ${a.published?'Published':'Prepared'} <time datetime="${date}">${e(date)}</time> · ${toolGuideReadTime(a.slug).minutes} min read</p><p class="tg-lead">${e(a.lead)}</p><a class="blog-button" data-article-cta="hero" href="${TOOL_PATHS[c.tool]}">${e(c.cta)} <span aria-hidden="true">↗</span></a>`:''}</div>${show?`<figure><img src="${e(a.image.src)}" width="1200" height="900" alt="${e(a.image.alt)}" fetchpriority="high"><figcaption>Original HanziFun illustration · ${e(c.label)}</figcaption></figure>`:''}</header>${show?`<div class="container tg-reading"><nav class="tg-toc" aria-label="On this page"><p class="tg-eyebrow">In this guide</p><ol>${headings.map(h=>`<li><a href="#${e(h.id)}">${e(h.label)}</a></li>`).join('')}<li><a href="#sources">Sources and reading</a></li></ol></nav><div class="tg-prose">${copy}<section id="sources"><h2>Sources and reading</h2><ul>${a.references.map(r=>`<li><a href="${e(r.url)}">${e(r.title)}</a> — ${e(r.scope)} Accessed ${e(r.accessed)}.</li>`).join('')}</ul><p>Character readings and lexical data: CC-CEDICT contributors / MDBG, CC BY-SA 4.0. <a href="/data-sources/">Data versions and attribution</a>. Examples and illustrations are original HanziFun teaching material. Prepared with AI assistance.${approved?'':' This local draft is awaiting human review.'}</p></section><aside class="tg-end"><p class="tg-eyebrow">Put it into practice</p><h2>${e(c.benefit)}</h2><p>${c.tool==='names'?'Choose a feeling, compare teaching pairs, and follow each character to its meaning.':'Enter a supported date, read the year label, and explore its characters.'}</p><a class="blog-button" data-article-cta="end" href="${TOOL_PATHS[c.tool]}">${e(c.cta)} <span aria-hidden="true">↗</span></a></aside><section class="tg-related"><h2>Keep exploring</h2><ul>${Object.entries(toolGuideRegistry).filter(([slug])=>slug!==a.slug).map(([slug,config])=>`<li><a href="/blog/${slug}/">${e(config.label)}</a></li>`).join('')}</ul><a href="/blog/">All learning guides →</a></section></div></div>`:'<div class="container tg-preparing"><p>This guide is being prepared. <a href="/blog/">Read the available learning guides</a>.</p></div>'}</article>`};
}
