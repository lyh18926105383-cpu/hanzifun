// Local/staging review copy. Production keeps the previously accepted pages.
// Publication needs a separate, exact-content owner decision and release change.
import fs from 'node:fs';
import {pronunciationButton} from './pronunciation.mjs';
import {depthEntry,enrichDepthPage} from './character-depth.mjs';
import {depthProductionAllowed} from './character-depth-release.mjs';
const files={'说':'shuo.html','先':'xian.html','来':'lai.html'};
const related={'说':['shuo-jiang-tan-chinese','Compare 说, 讲 and 谈'],'来':['lai-qu-chinese-direction','Compare 来 and 去']};
const read=file=>fs.readFileSync(new URL('./content/adsense/'+file,import.meta.url),'utf8');
export function enrichAdsenseRevision(page,{environment='production'}={}){
 if(environment==='production'){
  const glyph=/^\/dictionary\/([^/]+)\/$/.exec(page.path)?.[1];
  const depth=glyph&&depthEntry(glyph);
  return depth&&depthProductionAllowed(glyph)?enrichDepthPage(page,depth):page;
 }
 if(page.path==='/kids/'){
  if(!page.content.endsWith('</div></div>'))throw Error('Family page insertion point changed');
  return {...page,content:page.content.slice(0,-12)+read('kids.html')+'</div></div>'};
 }
 const glyph=/^\/dictionary\/([^/]+)\/$/.exec(page.path)?.[1];
 const depth=glyph&&depthEntry(glyph);if(depth)return enrichDepthPage(page,depth);
 const file=files[glyph];
 if(!file)return page;
 if(!page.content.includes('<!--hf-char-expanded-->'))throw Error('Character learning-note insertion point changed: '+page.path);
 const html=read(file).replace(/\{\{audio:([^{}]+)\}\}/g,(_,text)=>pronunciationButton(text,{label:'Hear teaching example (device voice)'}));
 const link=related[glyph]?`<p class="content-prose"><a href="/blog/${related[glyph][0]}/">${related[glyph][1]}</a></p>`:'';
 return {...page,content:page.content.replace('<!--hf-char-expanded-->',html+link)};
}
