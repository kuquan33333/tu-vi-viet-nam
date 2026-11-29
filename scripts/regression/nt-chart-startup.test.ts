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
});


## NT-00.2 expanded QA remediation — 2026-11-29 (Muse report SHA 416a5a1b; source unchanged at docs-only HEAD f74179dd)
- Muse extended Linux QA on exact code SHA `416a5a1b285529aefdeceefdd84fbc20a3360fbf`, Node 22.23.5 / npm 10.9.9, OVERALL_EXIT=1. All 38 regression files passed; browser-v4, five-systems and Chromium UI-6 shards 0–3 passed; typecheck, strict audit, Triad, Revamp, native/static builds, astronomy/calendar, export metadata and production edge headers passed. SEO/accessibility/best-practices were 100 and calendar performance 0.91. Firefox/WebKit failed only the same desktop home tools-menu assertion (actual 7 links vs stale expected 6), no JS errors. Lighthouse: Home 0.73 (LCP 3.73s, TBT 653ms); Chart 0.80/0.83/0.83 (LCP 3.37/2.71/3.41s; TBT 363/516/381ms); calendar 0.91.
- Root cause of UI-6 assertion: `components/ui/Header.tsx` intentionally defines seven desktop tool destinations (including Hồ sơ); the UI did not render an accidental extra item. Update compatibility assertion to compare the exact seven expected labels, so it catches unexpected additions/removals without incorrectly expecting six.
- Lighthouse JSON diagnosis: Home's LCP node was the entire `main.home2` (3882px tall) because the same `paper-pc.svg` background was redundantly applied to both body and main; the measured LCP request was that background, with 18% load delay and 58% render delay. Keep the paper texture on the page body only and remove the duplicate main background; preload the correct paper asset for <=1099px and the desktop landscape background only at >=1100px. Home main-thread breakdown: 776ms style/layout, 506ms script evaluation, 367ms script parse/compile; shared chunks 3794 and 4bd1 accounted for the largest script work. Do not claim a score improvement until rerun.
- Chart Lighthouse JSON: LCP is the first explanatory `.tool-hero .lead` paragraph, with 87% render delay and no image load delay; main-thread work is dominated by 1438ms style/layout and 731ms script evaluation. A 617ms long task is attributed to the document, with further 312ms/149ms tasks in shared chunk 3794. The chart preview was already content-visibility deferred; the remaining visible form exposed optional advanced-time details by default and eagerly laid out offscreen time/place controls. Collapse optional details by default and apply `content-visibility:auto` with intrinsic-size placeholders to only the offscreen time/place field groups on narrow screens, preserving native controls, form values and validation. Validate on Chromium, Firefox and WebKit.
- Code changes in this checkpoint: exact seven-link desktop menu assertion; remove duplicate full-page paper background from `main.home-brand`; responsive preload hints for the actual page-paper/desktop-landscape assets; defer offscreen chart time/place sections and keep advanced controls collapsed initially. Regression assertions cover the preload/background contract and chart deferral contract.
- This commit records implementation, not QA acceptance. Muse must rerun all 38 regression files, browser-v4/five-systems, Chromium UI-6 shards, Firefox/WebKit compatibility, screenshots, and all three serialized Chart Lighthouse runs plus Home/Calendar on the exact pushed SHA. Require Home and every Chart run >=0.85, SEO/accessibility/best-practices >=95 and CLS <0.1; do not waive failures. NT-00.2 remains OPEN; no NT-00.3/NT-01 advancement and no production deployment.
