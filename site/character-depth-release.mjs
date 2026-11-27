import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {loadDepthEntries} from './character-depth.mjs';
import {loadMemoryVisuals} from './character-memory.mjs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const hash=v=>createHash('sha256').update(typeof v==='string'?v:JSON.stringify(v)).digest('hex');
export function depthReleasePayload(){
 const files=['site/character-depth.mjs','site/character-depth-layout.mjs','site/character-memory.mjs','public/site-assets/character-depth-layout.v1.css','content/character-depth/reading-contexts.json','content/character-depth/visuals.json'];
 return {entries:[...loadDepthEntries().values()],images:[...loadMemoryVisuals().entries()],inputs:files.map(file=>({file,sha256:hash(fs.readFileSync(new URL('../'+file,import.meta.url),'utf8'))}))};
}
export function depthReleaseHash(){return hash(depthReleasePayload());}
export function depthProductionAllowed(glyph,{decision=read('data/editorial/character-depth-release.json'),release=read('site/release.json'),expectedHash}={}){
 if(!decision.glyphs?.includes(glyph))return false;
 if(decision.status!=='approved'||decision.kind!=='human'||!decision.reviewer?.trim()||!decision.evidence||!/^\d{4}-\d{2}-\d{2}$/.test(decision.date)||release.characterDepth?.contentSha256!==decision.contentSha256||decision.contentSha256!==(expectedHash??depthReleaseHash()))throw Error('Missing/stale exact-content character-depth release approval');
 return true;
}
