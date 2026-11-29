import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(path:string)=>readFileSync(path,'utf8');
test('NT-00.2: first-render BirthForm excludes the full city catalog and share URL module',()=>{
 const form=read('components/BirthForm.tsx');
 assert.match(form,/birth-form-utils/);
 assert.match(form,/province-index/);
 assert.doesNotMatch(form,/from ['"]@\/lib\/ziwei\/share['"]/);
 assert.doesNotMatch(form,/from ['"]@\/lib\/ziwei\/cities['"]/);
 assert.match(form,/legacyPlaces\?\.birthLocationsForProvince/);
 assert.match(form,/legacyPlaces&&locationQuery\.trim\(\)/);
 const provinces=read('lib/ziwei/province-index.ts');
 assert.equal((provinces.match(/isSouthOf17thParallel:/g)||[]).length,34);
});
test('NT-00.2: light birth form helpers retain the established true-solar and late-Zi rules',()=>{
 const helpers=read('lib/ziwei/birth-form-utils.ts');
 assert.match(helpers,/calculateTrueSolarTime/);
 assert.match(helpers,/shiftGregorianDate/);
 assert.match(helpers,/lateZishi==='next-day'/);
 assert.match(helpers,/solar\.normalizedMinutes>=1380/);
 assert.match(helpers,/utcOffsetMinutes:\s*form\.utcOffsetMinutes\?\?420/);
 assert.doesNotMatch(helpers,/PROVINCES|legacy-birthplaces|fetch\(/);
});