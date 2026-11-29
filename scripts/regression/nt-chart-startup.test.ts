import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PROVINCE_INDEX} from '../../lib/ziwei/province-index';
import {PROVINCES} from '../../lib/ziwei/cities';
const read=(path:string)=>readFileSync(path,'utf8');
test('NT-00.2: first-render BirthForm excludes the full city catalog and share URL module',()=>{
 const form=read('components/BirthForm.tsx');
 assert.match(form,/birth-form-utils/);
 assert.match(form,/province-index/);
 assert.doesNotMatch(form,/from ['"]@\/lib\/ziwei\/share['"]/);
 assert.doesNotMatch(form,/from ['"]@\/lib\/ziwei\/cities['"]/);
 assert.match(form,/legacyPlaces\?\.birthLocationsForProvince/);
 assert.match(form,/legacyPlaces&&locationQuery\.trim\(\)/);
 assert.equal(PROVINCE_INDEX.length,34);
 assert.deepEqual(PROVINCE_INDEX,PROVINCES.map(({name,isSouthOf17thParallel})=>({name,isSouthOf17thParallel})));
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
test('NT-00.2: home defers below-fold layout and avoids eager decorative hero image priority',()=>{
 const home=read('app/page.tsx'),css=read('app/home.css');
 assert.match(home,/className="hero-blossom" loading="lazy"/);
 assert.match(home,/width=\{256\} height=\{228\} loading="lazy" fetchPriority="low"/);
 assert.match(css,/\.home-primary-grid\{content-visibility:auto/);
 assert.match(css,/\.home2-hero\{position:relative;isolation:isolate;contain:layout style/);
});
test('NT-00.2: Header does not trigger a redundant state update on initial hydration',()=>{
 const header=read('components/ui/Header.tsx');
 assert.match(header,/const previousPath=useRef\(path\)/);
 assert.match(header,/if\(previousPath\.current!==path\)/);
});

test('NT-00.2: theme readiness is restored without a React state update',()=>{
 const theme=read('components/ThemeProvider.tsx');
 assert.match(theme,/useEffect\(\(\)=>\{/);
 assert.match(theme,/root\.dataset\.themeReady='true'/);
 assert.match(theme,/root\.dataset\.theme!=='light'/);
 assert.doesNotMatch(theme,/useState/);
});
test('NT-00.2: first-viewport performance keeps hero assets prioritized and Chart preview deferred',()=>{
 const layout=read('app/layout.tsx'),home=read('app/page.tsx'),chart=read('app/chart/page.tsx'),css=read('app/chart/chart-ui.css');
 assert.match(layout,/variable:'--font-be-vietnam',preload:true/);
 assert.match(home,/href="\/brand\/paper-pc\.svg" media="\(max-width: 1099px\)" fetchPriority="high"/);
 assert.match(home,/href="\/brand\/landscape\.svg" media="\(min-width: 1100px\)" fetchPriority="high"/);
 const brand=read('app/brand-responsive.css');assert.match(brand,/html,body\{background-color:#fbf1dd;background-image:url\('\/brand\/paper-pc\.svg'\)\}/);assert.doesNotMatch(brand,/html,body,\.ui-home \.home-brand/);
 assert.doesNotMatch(chart,/import ChartGrid from/);
 assert.match(chart,/chart3-preview-placeholder/);
 assert.match(css,/@media\(max-width:1023px\)\{\.chart3-preview\{content-visibility:auto/);
 const form=read('components/BirthForm.tsx');assert.doesNotMatch(form,/open=\{chartLayout\|\|undefined\}/);assert.match(form,/birth-form-deferred birth-form-time/);assert.match(form,/birth-form-deferred birth-form-location/);assert.match(css,/birth-form-time\{content-visibility:auto;contain-intrinsic-size:auto 420px/);assert.match(css,/birth-form-location\{content-visibility:auto;contain-intrinsic-size:auto 520px/);
 const form=read('components/BirthForm.tsx'),brand=read('app/brand-responsive.css');
 assert.match(home,/href="\\/brand\\/paper-pc\\.svg" media="\\(max-width: 1099px\\)" fetchPriority="high"/);
 assert.match(home,/href="\\/brand\\/landscape\\.svg" media="\\(min-width: 1100px\\)" fetchPriority="high"/);
 assert.match(brand,/html,body\\{background-color:#fbf1dd;background-image:url\\('\\/brand\\/paper-pc\\.svg'\\)\\}/);
 assert.doesNotMatch(brand,/html,body,\\.ui-home \\.home-brand/);
 assert.doesNotMatch(form,/open=\\{chartLayout\\|\\|undefined\\}/);
 assert.match(form,/birth-form-deferred birth-form-time/);
 assert.match(form,/birth-form-deferred birth-form-location/);
 assert.match(css,/birth-form-time\\{content-visibility:auto;contain-intrinsic-size:auto 420px/);
 assert.match(css,/birth-form-location\\{content-visibility:auto;contain-intrinsic-size:auto 520px/);
});