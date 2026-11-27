// Server-only image manifest. Never sends generation prompts or local paths to a browser.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {findCharacter} from './hsk-data.mjs';
import {characterReviewState} from './publication-review.mjs';

const digest=value=>createHash('sha256').update(value).digest('hex');
const expected=[...'爱好人水火木山月日学说先来力安家女茶友大书钱天'];
export function loadMemoryVisuals(){
 const file=new URL('../content/character-depth/visuals.json',import.meta.url);
 const data=JSON.parse(fs.readFileSync(file,'utf8'));
 if(data.schemaVersion!=='hf-character-memory-v1'||data.images?.length!==expected.length)throw Error('Expected 23 character memory illustrations');
 const result=new Map();
 for(const image of data.images){
  if(!expected.includes(image.glyph)||result.has(image.glyph))throw Error('Unexpected/duplicate memory illustration');
  const c=findCharacter(image.glyph),teaching=c&&characterReviewState(c.characterId).teaching;
  if(!teaching||image.mnemonicSha256!==digest(teaching.mnemonic))throw Error('Memory illustration story changed: '+image.glyph);
  const id=c.characterId.slice(5);
  if(image.src!=='/site-assets/character-memory/'+id+'.webp'||image.srcset!==`/site-assets/character-memory/${id}-480.webp 480w, ${image.src} ${image.width}w`)throw Error('Invalid memory image path: '+image.glyph);
  if(typeof image.alt!=='string'||image.alt.length<20||/[<>]/.test(image.alt)||![image.width,image.height].every(x=>Number.isInteger(x)&&x>=480&&x<=1600))throw Error('Invalid memory image metadata: '+image.glyph);
  for(const [src,hash] of [[image.src,image.sha256],[`/site-assets/character-memory/${id}-480.webp`,image.smallSha256]]){
   const bytes=fs.readFileSync(new URL('../public'+src,import.meta.url));
   if(bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP'||digest(bytes)!==hash)throw Error('Changed or invalid memory WebP: '+image.glyph);
  }
  result.set(image.glyph,{src:image.src,srcset:image.srcset,alt:image.alt,width:image.width,height:image.height,caption:'A visual memory aid, not a historical origin.'});
 }
 return result;
}
let cache;
export function memoryVisual(glyph){cache??=loadMemoryVisuals();return cache.get(glyph);}
