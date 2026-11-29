import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
const read=(p:string)=>readFileSync(p,'utf8');
test('D5/D8: reusable date and clock fields, SVG icon controls and mobile layout',()=>{
 assert.match(read('components/BirthForm.tsx'),/<BirthDateFields/);
 assert.match(read('components/BirthForm.tsx'),/<BirthClockInput/);
 assert.match(read('components/TermTooltip.tsx'),/<Icon name="info"/);
 assert.match(read('app/chart/page.tsx'),/mobile-palaces/);
 assert.match(read('app/page.tsx'),/generateChart\(/);
 assert.equal((read('app/page.tsx').match(/<ButtonLink href="\/chart" variant="primary"/g)||[]).length,1);
});
test('D10: no remote font or telemetry and static security/cache headers',()=>{
 assert.doesNotMatch(read('app/layout.tsx'),/fonts\.googleapis|<Analytics|<SpeedInsights/);
 const h=read('public/_headers');for(const key of ['Content-Security-Policy','X-Content-Type-Options','Referrer-Policy','frame-ancestors','Cache-Control: public, max-age=31536000, immutable'])assert.ok(h.includes(key),key);
 assert.match(read('app/revamp.css'),/size:A4 landscape/);
});

test('NT-00.2: chart defers historical birthplace datasets until location interaction',()=>{
 const form=read('components/BirthForm.tsx');
 assert.match(form,/import type \{BirthRegion,BirthLocation\} from '@\/lib\/ziwei\/legacy-birthplaces'/);
 assert.match(form,/import\('@\/lib\/ziwei\/legacy-birthplaces'\)/);
 assert.match(form,/legacyPlaces\?\.birthLocationsForProvince/);
 assert.match(form,/legacyPlaces\.searchBirthplaces/);
 assert.match(form,/legacyPlaces&&locationQuery\.trim\(\)/);
 assert.doesNotMatch(form,/import \{[^}]*birthLocationsForProvince[^}]*\} from '@\/lib\/ziwei\/legacy-birthplaces'/);
 assert.doesNotMatch(form,/import \{[^}]*searchBirthplaces[^}]*\} from '@\/lib\/ziwei\/legacy-birthplaces'/);
});

test('NT-00.2: chart Lighthouse performance gate requires three independent passing runs',()=>{
 const runner=read('scripts/nt-qa-extended.sh');
 const gate=read('scripts/check-seo-lighthouse.mjs');
 assert.match(runner,/lighthouse-chart-repeat-\$repeat/);
 assert.match(runner,/chart-repeat-\$repeat\.json/);
 assert.match(gate,/chart-repeat-2/);
 assert.match(gate,/chart-repeat-3/);
 assert.match(gate,/score>=\.85/);
});

test('NT-00.2: retain bounded regression concurrency and defer non-interactive Chart helpers',()=>{
 const pkg=JSON.parse(read('package.json'));
 const tests=[...pkg.scripts.test.matchAll(/scripts\/regression\/[a-z0-9-]+\.test\.ts/g)];
 assert.equal(tests.length,38,'all regression files remain in npm test');
 assert.match(pkg.scripts.test,/node scripts\/run-regression-tests\.mjs/);
 assert.match(read('scripts/run-regression-tests.mjs'),/const concurrency=3/);
 const chart=read('app/chart/page.tsx');
 assert.doesNotMatch(chart,/import \{uncertainBirthOptions\} from '@\/lib\/ziwei\/share'/);
 assert.match(chart,/import\('\@\/lib\/ziwei\/share'\)/);
 assert.match(read('app/home.css'),/\.home-preview-grid\{content-visibility:auto/);
 assert.doesNotMatch(read('app/layout.tsx'),/BeVietnamPro-Medium/);
 assert.doesNotMatch(read('components/ThemeProvider.tsx'),/useState/);
 assert.match(read('components/ThemeProvider.tsx'),/dataset\.themeReady='true'/);
});
