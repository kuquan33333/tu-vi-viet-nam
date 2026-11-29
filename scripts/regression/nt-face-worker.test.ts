import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
const worker=readFileSync('workers/face-landmarker.worker.ts','utf8');
const intake=readFileSync('components/FaceCaptureIntake.tsx','utf8');
const prepare=readFileSync('scripts/prepare-face-landmarker-assets.mjs','utf8');
const pkg=JSON.parse(readFileSync('package.json','utf8'));
const lock=JSON.parse(readFileSync('package-lock.json','utf8'));
test('NT-02: local FaceMesh worker pins same-origin models and disables all unrelated classifiers',()=>{
 assert.match(worker,/modelBasePath:\s*'\/models\/face-landmarker\//);
 assert.match(worker,/cacheModels:\s*false/);
 assert.match(worker,/new Human\(createConfig\('webgl'\)\)/);
 assert.match(worker,/createConfig\('cpu'\)/);
 assert.match(worker,/modelPath:\s*'blazeface\.json'/);
 assert.match(worker,/modelPath:\s*'facemesh\.json'/);
 for(const key of ['attention','iris','description','emotion','antispoof','liveness','gear','body','hand','object','gesture','segmentation'])assert.match(worker,new RegExp(key+': \\{ enabled: false \\}'));
 assert.match(worker,/await engine\.detect\(request\.bitmap\)/);
 assert.match(worker,/landmarks !== 468/);
 assert.doesNotMatch(worker,/https?:\/\//);
});
test('NT-02: runtime is created only after explicit analysis click and never persists face data',()=>{
 assert.match(intake,/new Worker\(new URL\('\.\.\/workers\/face-landmarker\.worker\.ts'/);
 assert.match(intake,/onClick=\{\(\)=>void analyzeLocal\(\)\}/);
 assert.match(intake,/createImageBitmap\(preview\.blob\)/);
 assert.match(intake,/workerRef\.current\?\.terminate\(\)/);
 assert.doesNotMatch(intake,/localStorage|sessionStorage|indexedDB|sendBeacon|FormData|fetch\(/);
});
test('NT-02: only four pinned model assets are copied and every source is hash-checked',()=>{
 assert.equal((prepare.match(/gitBlobSha1:/g)||[]).length,4);
 assert.match(prepare,/createHash\('sha1'\)/);
 assert.match(prepare,/createHash\('sha256'\)/);
 assert.match(prepare,/MAX_ASSET_BYTES\s*=\s*25\s*\*\s*1024\s*\*\s*1024/);
 assert.match(prepare,/25 MiB|25MB/);
 assert.equal(pkg.dependencies['@vladmandic/human'],'3.3.6');
 assert.equal(lock.packages['node_modules/@vladmandic/human'].version,'3.3.6');
});

test('NT-02: worker explicitly resolves the browser ESM entry, never the Node entry',()=>{
 assert.match(worker,/from 'human-browser-runtime'/);
 const config=JSON.parse(readFileSync('tsconfig.json','utf8'));
 const entry='./node_modules/@vladmandic/human/dist/human.esm.js';
 assert.deepEqual(config.compilerOptions.paths['human-browser-runtime'],[entry]);
 assert.ok(statSync(entry).isFile(),'installed browser ESM entry must exist');
 const installed=JSON.parse(readFileSync('node_modules/@vladmandic/human/package.json','utf8'));
 assert.equal(installed.version,'3.3.6');
 assert.match(readFileSync('types/human-browser.d.ts','utf8'),/declare module 'human-browser-runtime'/);
 assert.doesNotMatch(worker,/from '@vladmandic\/human'|human\.node|tfjs-node/);
});
