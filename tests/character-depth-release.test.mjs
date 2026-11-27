import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {depthProductionAllowed,depthReleaseHash} from '../site/character-depth-release.mjs';
import {enrichAdsenseRevision} from '../site/adsense-revision.mjs';
const decision=JSON.parse(fs.readFileSync(new URL('../data/editorial/character-depth-release.json',import.meta.url)));
const release=JSON.parse(fs.readFileSync(new URL('../site/release.json',import.meta.url)));
test('exact-content owner release rejects stale, nonhuman or unsigned character-depth approval',()=>{
 const expectedHash=depthReleaseHash();assert.equal(decision.glyphs.length,23);
 assert.equal(depthProductionAllowed('爱',{decision,release,expectedHash}),true);
 assert.equal(depthProductionAllowed('休',{decision,release,expectedHash}),false);
 for(const change of [d=>d.status='pending',d=>d.kind='ai',d=>d.contentSha256='0'.repeat(64),d=>d.evidence=null]){const d=structuredClone(decision);change(d);assert.throws(()=>depthProductionAllowed('爱',{decision:d,release,expectedHash}));}
 assert.throws(()=>depthProductionAllowed('爱',{decision,release,expectedHash:'future-edited-renderer'}));
});
test('the explicitly deferred Kids expansion stays out of production',()=>{
 const page={path:'/kids/',content:'<div>Existing Kids content</div></div>'};
 assert.equal(enrichAdsenseRevision(page,{environment:'production'}),page);
});
