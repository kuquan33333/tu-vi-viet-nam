import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const intake=readFileSync('components/FaceCaptureIntake.tsx','utf8');
const headers=readFileSync('public/_headers','utf8');
test('NT-03: camera requires explicit consent and user action; camera stops on lifecycle exit',()=>{
 assert.match(intake,/cameraConsent/);assert.match(intake,/if\(!cameraConsent\)/);assert.match(intake,/getUserMedia\(/);
 assert.match(intake,/onClick=\{\(\)=>void startCamera\(\)\}/);assert.match(intake,/track\.stop\(\)/);
 assert.match(intake,/visibilitychange/);assert.match(intake,/pagehide/);assert.match(intake,/audio:false/);
 assert.doesNotMatch(intake,/autoCapture|setInterval\(|requestAnimationFrame\(/);
});
test('NT-03: image intake is consented, bounded, local-only and supports JPEG PNG WebP',()=>{
 assert.match(intake,/imageConsent/);assert.match(intake,/image\/jpeg,image\/png,image\/webp/);
 assert.match(intake,/10\*1024\*1024/);assert.match(intake,/MAX_EDGE=1280/);
 assert.match(intake,/URL\.createObjectURL/);assert.match(intake,/URL\.revokeObjectURL/);
 assert.doesNotMatch(intake,/fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|FormData/);
 assert.match(headers,/\/nhan-tuong[\s\S]*Permissions-Policy: camera=\(self\), microphone=\(\)/);
});