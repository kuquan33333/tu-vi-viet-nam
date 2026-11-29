# NT audit

## NT-00.1 baseline evidence
- Exact tested commit: `14910dd8e6d6eade8369728805286043ab896ccd` on `feature/nhan-tuong-ai`.
- Muse Linux report: `NT-LINUX-REPORT-NT-00.1-14910dd8e6d6eade8369728805286043ab896ccd-20261128-111435.txt`.
- Exact HEAD matched, worktree clean, Linux 7.0.0-44-generic x86_64, Node 24.22.1, npm 10.9.4.
- `npm ci` installed 184 packages; only a deprecation warning for `node-domexception@1.0.0`, exit 0.
- Typecheck, `npm test`, all individual `scripts/regression/*.test.ts`, strict audit (12/12), Triad, Revamp, native build, static Cloudflare build and `check-seo-export.mjs` (103 routes) all exit 0. Report final: `OVERALL_EXIT=0`.
- The first run was interrupted by Muse runtime restart during strict-audit; Muse resumed it in the same disposable worktree. The resumed strict-audit completed 12/12, and all remaining commands exited 0. This is a completed run, not a test failure.
- No browser interaction, Firefox/WebKit compatibility, keyboard/axe, independent astronomy/calendar, Lighthouse, physical camera or iPhone/iPad tests are present in this report.

## NT-00.1 repeat baseline evidence — 2026-11-28
- Exact SHA: `6ae15f66aee6dff575c57732019e136c742425db`, branch `feature/nhan-tuong-ai`; report confirms matching HEAD and clean worktree.
- Source: `NT-LINUX-REPORT-NT-00.1-6ae15f66aee6dff575c57732019e136c742425db-20261128-115617.txt`; report start 2026-11-28T11:56:17Z (18:56:17 GMT+7).
- Linux 7.0.0-44-generic x86_64 GNU/Linux; Node v24.22.1; npm 10.9.4. Install added 184 packages; only recorded deprecation warning is node-domexception@1.0.0. Isolated iztro UTC+7 provider generated with 9 imports; report states original dependencies unchanged.
- Reviewed all 49 EXIT markers (all zero), including 34/34 individual regression files, npm test, typecheck, strict audit 12/12, Triad, Revamp, native build, static preparation/build and export verification. Final `OVERALL_EXIT=0`; zero new failures reported. Native build 109/109 pages, static build 107/107 pages, SEO/metadata/redirects/sitemap/robots/OG 103 routes.
- GitHub compare `14910dd8...6ae15f66`: ahead by 9, behind by 0; changed files confined to three NT documents and the newly added `scripts/nt-qa-extended.sh`. No product source changes. Verified `241977d155329cc6f86f57b81be5e95bcadc72d9` modifies `scripts/nt-qa-extended.sh`, not `scripts/nt-qa-baseline.sh` (correction to the accompanying QA message, not a test failure).
- This is a baseline repeat, not extended QA. Report explicitly states extended browser/astronomy/calendar, real MediaPipe and physical camera tests NOT RUN. Lighthouse and live edge header evidence are also absent. Node 22 is still untested in this checkpoint. NT-00 remains OPEN; NT-00.2 is the next required gate.
- Before running NT-00.2: use Node 22, validate shell syntax, ensure localhost port 4173 is unused (avoid accidentally testing another server), and make sure Playwright system dependencies can be installed with authorized privileges. Do not weaken gates or bypass environment blockers; report them separately.

## NT-00.1 third baseline evidence — 2026-11-28
- Tested exact SHA: `b1d44db0b4188fda44f0040d4ffd87ef2efbacad`; matching HEAD and clean worktree.
- Muse report: `NT-LINUX-REPORT-NT-00.1-b1d44db0b4188fda44f0040d4ffd87ef2efbacad-20261128-120647.txt`; start 2026-11-28T12:06:47Z (19:06:47 GMT+7).
- Linux 7.0.0-44-generic x86_64, Node v24.22.1, npm 10.9.4. npm ci installed 184 packages, deprecation warning for node-domexception only.
- Complete report reviewed: 49/49 EXIT markers zero, 34/34 individual regression files, strict audit 12/12, npm test/typecheck/Triad/Revamp PASS; native build 109/109 pages, static build 107/107 pages, metadata/SEO/redirect/sitemap/robots/OG 103 routes PASS; OVERALL_EXIT=0, zero new failures.
- GitHub compare 6ae15f66...b1d44db0 confirms only NT-PROGRESS.md and NT-AUDIT.md changed. Product and QA runner unchanged.
- Extended browser/astronomy/calendar and physical camera explicitly NOT RUN. No Node 22 parity, Lighthouse or live edge evidence. NT-00.2 remains pending.
- **Coordinator routing rule:** NT-00.1 is accepted on Node 24 and must not be run again solely because documentation/QA evidence commits advance HEAD. Dispatch the pending checkpoint named in Current next action, not the last completed checkpoint. For the next run use only `scripts/nt-qa-extended.sh` under Node 22. If Node 22 or required browser/system dependencies cannot be prepared, report BLOCKED with actual error; do not substitute Node 24 baseline. A docs-only evidence commit does not itself request another QA run. Preserve exact tested SHA in every report.

## Environment and build observations
- CI workflows pin Node 22; Muse NT-00.1 used Node 24.22.1. Node 22 parity is still an explicit gate.
- `scripts/prepare-cloudflare-demo.mjs` mutates `next.config.js`, metadata routes and removes `app/api` plus `app/knowledge/[star]` for static export. Never run it in the primary checkout; use a detached disposable worktree.
- Native build includes dynamic `/api/heming` and `/api/interpret`; static export omits those APIs. The static browser experience must not assume these endpoints exist.
- `scripts/serve-export.mjs` explicitly says it does not reproduce Cloudflare edge headers. Local tests cannot establish production CSP/Permissions-Policy.
- Current `public/_headers` denies camera and microphone globally; CSP includes `script-src 'self' 'unsafe-inline'`, `connect-src 'self'`, and no explicit WASM directive. This is a source inspection finding, not a live edge-header test. NT-10 must make any camera permission route-scoped and keep microphone disabled.
- The QA script sets `NEXT_PUBLIC_SITE_URL=https://tuvivietnam.pages.dev`, matching the verified Cloudflare Pages project domain. Older workflow files still contain `lichvannien-9sv.pages.dev`; treat that as stale QA configuration and do not use it as the current canonical host without owner approval.

## Cloudflare production guard
- Cloudflare Pages project `tuvivietnam`; domain `tuvivietnam.pages.dev`.
- Production branch `ui/07-branding`; canonical deployment commit `a9e449ebb224acfa108785bf77decdf74b14715f`; latest stage `success`.
- Cloudflare reports both `deployments_enabled=false` and `production_deployments_enabled=false`. No deploy was requested or performed.
- The development branch remains separate from production and preview-home work.

## MediaPipe feasibility and privacy gate
- Official Web setup documentation (https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker) supports MediaPipe Tasks in JavaScript/TypeScript with WebAssembly and modern Chrome, Edge, Safari and Firefox browsers. The Face Landmarker documentation describes image, decoded video and live-feed input, 478 normalized 3D landmarks, 52 blendshape coefficients and optional transformation matrices.
- `@mediapipe/tasks-vision` npm currently lists version 1.2.3 and Apache-2.0. This is not sufficient by itself to close licensing for every model bundle or compiled WASM artifact; retain the exact package/model notices and hashes before redistribution.
- Critical privacy finding: Google's current MediaPipe Tasks Privacy Notice (https://developers.google.com/edge/mediapipe/solutions/privacy) says input images/video are processed on-device and not sent to Google, but also says the Tasks APIs send performance/utilization metrics to Google. This conflicts with the project requirement of no analytics or third-party runtime requests unless the current Web SDK can be shown to operate with all outbound telemetry blocked without breaking inference. No opt-out mechanism is assumed.
- NT-02 is blocked from dependency adoption until Muse verifies actual network requests for the exact pinned Web SDK, model and WASM using browser request capture plus restrictive CSP/network blocking. If telemetry cannot be blocked while retaining supported functionality, select another local model/runtime or request explicit owner approval to change the privacy requirement. Do not silently accept metrics or add a consent banner as a substitute.
- Face Landmarker provides geometry/expression outputs, not scientific evidence for personality, health, intelligence, morality, identity or destiny. A 2024 review (https://doi.org/10.1016/j.copsyc.2024.101815) highlights unresolved questions of epistemic validity, practical relevance and social welfare for AI facial inference. The product must not derive or display such inferences.

## NT-00.2 — first extended Linux QA (FAIL) — 2026-11-28
- Tested SHA: `b1d44db0b4188fda44f0040d4ffd87ef2efbacad`; report confirms exact HEAD and clean worktree. The current development branch then advanced to `0e68f123cdb8089443a5a0acf946f9902c550820`, whose sole parent is the tested SHA and whose only changes are the two NT documentation files. Fixes are based on that current HEAD.
- Report: `NT-LINUX-REPORT-NT-00.2-b1d44db0b4188fda44f0040d4ffd87ef2efbacad-20261128-120807.txt`; UTC 2026-11-28T12:08:07Z; Linux x86_64, Node v22.23.5, npm 10.9.9.
- Overall: `OVERALL_EXIT=1`. Exactly four failing gates: `ui6-token-audit`, `ui6-firefox`, `ui6-webkit`, `lighthouse-gates`. Typecheck, npm regression, strict audit 12/12, Triad, Revamp, builds, independent astronomy/calendar checks, Chromium UI-6 shards, five-system journeys, static assets and live production-edge header capture passed as reported. The production request was read-only; no deployment occurred.
- Token audit root cause: `scripts/prepare-cloudflare-demo.mjs` removes `app/api` from the disposable static-export worktree. `git ls-files` still lists the tracked API source, but `readFileSync` then fails with ENOENT. The audit now reads tracked source from `git show HEAD:<path>`, independent of whether static preparation removed its working-tree copy.
- Firefox and WebKit root cause: `capture-ui-6.mjs` called Playwright `.focus()` directly and then asserted a `:focus-visible` outline. Programmatic focus does not reliably activate keyboard modality in Firefox/WebKit. The gate now blurs and navigates with actual Tab key presses, retaining the visible-outline and no-underline assertions.
- Lighthouse mobile results: chart performance 0.75 (LCP 3.77s, TBT 505ms); calendar performance 0.83 (LCP 3.62s, TBT 279ms). SEO, accessibility and best-practices were 100; CLS was below 0.1. LCP discovery identifies the mobile header background `/brand/paper-pc.svg` as the LCP candidate, discovered only through render-blocking CSS. The mobile header now uses a CSS-only parchment gradient; page and footer paper artwork remain.
- Remediation on current development HEAD: render the shared Footer as a server-component slot rather than importing it into the client AppChrome graph; defer chart-only star-reading descriptions and profile-storage code until the result/action requires them; remove the mobile header's external background image; correct the two QA harness assumptions above. No Lighthouse threshold or test scope was relaxed.
- NT-00.2 remains OPEN and FAIL pending a complete rerun on the remediation commit. Do not start NT-00.3 or NT-01 until the full extended runner passes and the evidence is reviewed. Physical iPhone/iPad camera tests remain deferred to NT-03/NT-11.


## NT-00.2 — second extended Linux QA and remediation — 2026-11-28
- Exact tested SHA: `c80bf9f15bf5f4b42fa96441d8866bdef6811dfe`; report `NT-LINUX-REPORT-NT-00.2-c80bf9f15bf5f4b42fa96441d8866bdef6811dfe-20261128-131800.txt`; Node v22.23.5 / npm 10.9.9; exact HEAD and clean worktree confirmed; `OVERALL_EXIT=1`.
- Previous token-audit, Firefox and WebKit failures are fixed. Firefox/WebKit each report 19/19. Chart Lighthouse performance reached 0.87. Remaining failures are one stale source-structure assertion in `seo.test.ts` and Lighthouse performance on home (0.73) and calendar (0.81); thresholds are not changed. SEO/accessibility/best-practices scored 100.
- Regression root cause: D3/D4 read `components/AppChrome.tsx` and require `<Header path=`. The current design deliberately places `Header` in client `components/RouteChrome.tsx`; `AppChrome` is now a server wrapper that supplies the Footer slot. The test was asserting an obsolete component boundary, not a missing header. Updated it to assert the Header path prop in RouteChrome and the Footer slot in AppChrome while retaining menu, link, escape-key and focus assertions.
- Lighthouse JSON root cause/evidence: home LCP 4,010ms; TTFB 458ms, load delay 162ms, load time 176ms, render delay 3,213ms. Long tasks: shared chunk `3794-c6c45223bf40da11.js` 575ms, document 445ms and 277ms, shared chunk 186ms. Calendar LCP 3,670ms; render delay 3,216ms; document long task 482ms and shared chunk 359ms. Calendar main-thread work: style/layout 1,051ms, script evaluation 682ms. Calendar DOM: 584 elements, with 151 year-option children. Render-blocking CSS remained an opportunity (~422ms home / ~499ms calendar), but the dominant LCP delay was render work, not TTFB or image loading.
- Performance remediation: homepage `HomeCalendar` is now a server component (it had no meaningful user interaction but previously hydrated client-side); homepage preview computes only current and previous calendar years. Calendar route now serializes only previous/current/next year to the initial client render; full 1900–2050 cache is generated as static `public/calendar-data.json` during `prebuild` and `predev`, fetched only if the user navigates to a year outside the initial set. The generated JSON is gitignored. Existing calendar algorithms, year range, date/term calculations and Lighthouse gates remain unchanged.
- Added regression coverage for the server-rendered home preview and deferred full calendar data contract. The full test/build/browser/Lighthouse suite must be rerun by Muse on the latest exact commit; this remediation is not yet QA-accepted.
- Remediation commit chain: `98cdb064d20ff5d2c33507eced81c3e0eec12061`, `9962f47ec56d6fd0de6414f66bb26bf8f6d3bf71`, `a4730efb05fa8d75e8c7a42a02cbce44b88348f4`, `75ade7f81370904032b7d92b412ec73a704f403b`, `2070c1a186a71ecd7e2b991577723c5294ce0e06`, `39283ffe343ad377a735e5dfec7b7f8d04fcda9f`, `1cec2813dc49dbb08d7b0241a87fea77816f2101`, `4fea524dcb428d9b80593f5ae3c2f15e6004891e`, `fb2eefd4669c4093760abbd945b822d619387d58`, `3691caa2950439b0650d0686707293cb8543c2aa`.
- No deployment, production mutation, merge or Actions dispatch occurred. NT-00.2 remains OPEN pending complete QA.


## NT-00.2 — third extended Linux QA: chart-only Lighthouse failure — 2026-11-28
- Exact tested SHA: `e2913f95e601ef4664ab776f74f942abab5b053d`; Node v22.23.5 / npm 10.9.9; report `NT-LINUX-REPORT-NT-00.2-e2913f95e601ef4664ab776f74f942abab5b053d-20261128-142657.txt`; `OVERALL_EXIT=1`.
- All gates except chart Lighthouse performance passed. Home performance 0.85, calendar 0.88, chart 0.75; SEO/accessibility/best-practices 100. Regression/typecheck/strict audit 12/12/Triad/Revamp/build/astronomy-calendar/Chromium/UI6 token audit/Firefox/WebKit/edge headers PASS. Thresholds unchanged.
- Lighthouse chart trace: LCP 3,560ms; LCP phase breakdown TTFB 455ms (13%), load delay 0, load time 0, render delay 3,103ms (87%). TBT 610ms. Main-thread work 2,600ms: script evaluation 1,110ms; style/layout 662ms; parse/compile 230ms. Nine long tasks; largest are 468ms from shared chunk `3794-c6c45223bf40da11.js`, 316ms attributed to `/chart`, and 143ms parsing `8500-63a4afbeacab3b52.js`. Shared chunk size 60,651 bytes; 21,262 bytes unused on this route. DOM size 463, so DOM excess is not the main cause. LCP element is the intro lead paragraph, with no resource load delay.
- Confirmed eager dependency chain: `app/chart/page.tsx` statically renders `BirthForm`; `components/BirthForm.tsx` had runtime imports `birthLocationsForProvince`, `searchBirthplaces`, `birthRegion` from `lib/ziwei/legacy-birthplaces.ts`; that module imports `legacy-birthplaces.generated.ts` (20,852 source bytes) and `district-reference.generated.ts` (34,059 source bytes). The ~55KB of generated historical district/reference records is therefore pulled into the initial Chart route although the empty initial form does not use historical place search or old district metadata. The measured 468ms long task in the shared chunk and 3.1s LCP render delay align with this unnecessary initial dependency.
- Fix: `BirthForm` now imports only the `BirthRegion`/`BirthLocation` types statically; the runtime legacy-place module is loaded on demand after a Vietnamese province is selected or the user types a place search. Until it resolves, current province city options are available from the already-needed province list; when loaded, the full historical district list, old-province region mapping, and GeoNames reference coordinates are restored. Foreign-birth entry does not trigger the legacy data load. Quảng Trị retains the fail-closed behavior until the legacy region mapping is available. Added regression coverage in `scripts/regression/v4-ui.test.ts` requiring deferred runtime import and forbidding static runtime imports. The extended runner now collects three independent chart Lighthouse reports (initial plus two repeats), and `check-seo-lighthouse.mjs` requires every chart performance score to remain >=0.85; the existing threshold is not relaxed.
- This optimization changes only when historical lookup data is downloaded, not the underlying place data, timezone resolution, coordinates, chart algorithm, UI semantics, or Lighthouse gate. It is not yet accepted until Muse reruns the complete Node 22 extended QA against the latest exact SHA and reports chart performance >=0.85 (and all three repeated chart measurements >=0.85).
- Remediation commits: `001994268c6dbf4d5545d6d03c2c3018aa0bec17`, `42a64a4527a9b52f9a68b27c87fc0cd6334a5c31`, `aa1ba0aac553892c99bdbabf0bd8d8a26f814649`, `27e52d9e72f7679ac528331e9dfcf4042529be79`, `867c9352803c3cd9e0729b5a4d4d9cc6c24a7291`, `16946c03ba8a32e81f8c417d6e3e13792545b6e1`, `384a799737b4023ff006a5e00d2eb864479999f3`, `03c78f479a3201de89fabe22027c83d39f29f0d4`, `f40eab8c16cca4e7a4901099ad31032226dc9171`.
- NT-00.2 remains OPEN; no production deploy, merge, or NT-01 work.

## NT-00.2 revalidation gates
- Node 22 exact parity.
- Browser interactive regression at 360px and 1280px.
- UI-6 Chromium route, keyboard and axe checks; Firefox and WebKit compatibility.
- Five-system browser journeys and encoded asset checks.
- Independent LichTa, Astronomy Engine, Moshier fixture and iztro calendar comparisons.
- Lighthouse SEO >=95, accessibility >=95, best practices >=95, performance >=85 where the existing gate applies; preserve any failures as evidence rather than lowering thresholds.
- Read-only live HTTP headers from `https://tuvivietnam.pages.dev`.
- Re-run the complete `scripts/nt-qa-extended.sh` on the remediation SHA under Node 22. Keep performance >=85, SEO/accessibility/best-practices >=95, CLS <0.1, and Firefox/WebKit focus checks enabled. Review all TXT, TAR.GZ, edge headers and server log before closing NT-00.
- No deployment, production mutation, merge, or GitHub Actions run is authorized.

## NT-01 source and editorial guardrails
- `神相全编` is a composite historical compilation. Digital catalogues attribute it to Chen Tuan with Yuan Zhongche's corrections, while the preface describes collecting several traditions and warns against rigidly treating physiognomic claims as certain. Do not present it as a single uncontested author's work.
- The Qing compendium `欽定古今圖書集成`, Art section volume 632, contains the sections on five officials, five mountains, four rivers, six palaces and three courts. Use original Vietnamese summaries and link to the source; do not reproduce modern copyrighted translations or scans.
- The 12 face palaces are a face-region map, not Zi Wei's astrological twelve houses. Names and region boundaries vary between texts; retain variants and cite them.
- Glossary/article data must cite source IDs. No prediction or assessment of personal character, health, wealth, fertility, longevity, intelligence, competence, morality, identity or fate from facial appearance.


## SHA provenance correction — 2026-11-29
- `fcc60b034ac6d64b87ef951096239884727f40bf` is verified on `main`, not in the ancestry of `feature/nhan-tuong-ai`; it changes only `scripts/regression/v4-calendar-display.test.ts`.
- It is excluded from this branch's NT-00.2 remediation commit chain. Do not cherry-pick or merge it as part of this remediation; the feature branch must pass its own calendar regression coverage and full QA.


## NT-00.2 remediation batch — 2026-11-29
- Regression: corrected the stale optional-chaining assertion; the implementation guards `legacyPlaces` before calling `searchBirthplaces`.
- Chart startup: split `BirthForm` into a dynamic route chunk; defer lunar calendar conversion and historical timezone rules until lunar input or a complete Vietnamese birthplace/date is supplied. Existing algorithms and source datasets are unchanged.
- Home: use `content-visibility:auto` for non-hero sections to defer below-the-fold layout/paint while retaining semantic content.
- QA remains open: no Lighthouse pass is claimed until the full Node 22 extended runner proves Home and all three Chart measurements >=0.85.
- No production deployment, threshold relaxation, merge, or next-phase work.


## NT-00.2 — Lighthouse remediation batch 2 — 2026-11-29
- Reviewed Muse's exact Linux report and Lighthouse artifact bundle for SHA `3f3250bcbc0d4d59e7fae7e9cc8f1600b5c6ea43`. All non-Lighthouse gates reported PASS; overall remains FAIL solely because Home performance was 0.80 and Chart's three runs were 0.84 / 0.80 / 0.87. Calendar was 0.93; SEO, accessibility and best-practices were 100; CLS remained below 0.1.
- Trace evidence: Home LCP 3.7s (TTFB 455ms, load delay 669ms, render delay 2,502ms); main-thread work 2.9s with 1,129ms style/layout and 520ms script evaluation; 565 DOM elements. The mobile below-fold preview wrapper began at the viewport boundary and still incurred parent grid/layout work despite its child sections having content-visibility. Add content-visibility to the wrapper itself while preserving the semantic content and intrinsic size.
- Chart LCP 2.3s, TBT 550ms, main-thread work 2.9s (script evaluation 988ms, style/layout 1,173ms). The report shows 170.8KB transferred JavaScript, with ~46KB unused on the initial Chart view. The prior commit accidentally restored a static import of `lib/ziwei/share.ts` even though its call site was intended to be deferred; restore the dynamic import so the uncertain-hour helper is only loaded when requested.
- Global typography loads all three Be Vietnam Pro weights (400/500/600; approximately 119KB transferred across the three files). The app uses a fixed light theme and the 500-weight file is redundant between regular and semibold; remove only the 500 file from the active font-face declaration, allowing the browser to use the nearest retained weight. Keep licensed font assets and the Noto Serif Vietnamese/Latin subsets unchanged.
- Remove a post-hydration state/effect update from `ThemeProvider`: the document already declares `data-theme="light"` and dark mode is suspended. The provider now supplies a stable constant context value; no visual theme or user preference behavior changes.
- Regression runner discrepancy: the uploaded report's actual command at its regression section is a serial `tsx ... && tsx ...` chain, and the checked-in `package.json` at the tested SHA also uses that serial chain. This does not substantiate the earlier statement that the 34-file / 3-worker runner was used. Restore `npm test` to the bounded three-worker runner, preserve all 34 explicit file arguments, and add a regression assertion for this contract. The next QA report must show the actual `node scripts/run-regression-tests.mjs` invocation and all 34 child results.
- This is an optimization candidate batch, not a measured Lighthouse pass. Keep all three Chart measurements serialized, keep the Home/Chart/Calendar and SEO gates unchanged, and rerun the complete Node 22 extended QA on the exact pushed SHA before any NT-00.2 closure.
- No deployment, production mutation, merge, threshold relaxation, or NT-00.3/NT-01 work.


## Owner authorization — parallel NT workstreams — 2026-11-29
- Owner explicitly authorizes independent implementation streams NT-01, NT-02 and NT-03 while NT-00.2 Lighthouse remediation continues. This authorization supersedes the earlier coordinator note that NT-00.2 must be the only active workstream; it does not waive, close or reduce any NT-00.2 gate.
- Each stream must commit and push its own completed batch to `feature/nhan-tuong-ai`, rebasing its tree on the latest branch head. No production deployment, merge, PR or Actions dispatch is authorized.
- NT-02 remains blocked from enabling a runtime until package/model licensing, model hashes, asset sizes and zero-external-request behavior are verified. Do not ship a mocked inference path.
- NT-03 intake work must remain explicit opt-in, local-only, adult self-use, with no microphone, no image persistence and no automatic camera activation.

## NT-01 source-grounded data batch — 2026-11-29
- Primary catalogue source: 欽定古今圖書集成, Art section, volume 631; its contents list thirteen face positions, a twelve-palace/five-organ diagram and decision text, face three divisions, and four/eight study halls. Volume 632 lists five officials, five mountains, four rivers, six palaces and three courts. Source URLs and exact catalogue locators are in `lib/face-atlas/sources.ts`.
- Editorial status: catalogue headings are evidence that the topics occur in the compilation, not sufficient evidence for precise anatomical boundaries. All unverified region boundaries are marked rather than inferred. `神相全編` is not attributed to a single uncontested author/date.
- Modern context: Madan & Park (2024) and Keles, Lin & Adolphs (2021) are linked as scholarly context for validity, generalization and bias limits. No copyrighted modern text is reproduced.
- Data batch: 50 glossary entries, 20 articles (12 distinct face-palace articles), unique stable IDs, source references, variation notes and non-predictive scope. Regression added at `scripts/regression/nt-historical-atlas.test.ts`.
- This batch is not NT-01 acceptance. Exact palace regions and Lục Phủ details remain cross-reference-needed; full source page/image inspection and editorial review remain mandatory.


## NT-03 — consented image intake checkpoint — 2026-11-29
- Added `/nhan-tuong` route with explicit adult self-use consent for camera and file input. Camera does not start on page load; getUserMedia is called only after consent and a direct user click.
- Camera selector supports front/webcam and rear-facing modes. Capture is manual only. Audio is disabled; tracks stop on explicit stop, pagehide, visibility hidden and component unmount.
- JPEG/PNG/WebP upload is limited to 10 MB and normalized to a maximum 1280 px edge in browser memory. Rotation is preview-only; retake clears the preview. HEIC and automatic capture are not supported yet.
- No image upload, network API, localStorage, sessionStorage, IndexedDB, analytics or persistent face storage is used by the intake component. Route-scoped camera permission is added; global camera denial remains in effect elsewhere.
- Privacy page, sitemap, route label and tools menu updated. Regression tests cover consent, lifecycle cleanup, file constraints and no-network/local-only source contract.
- NT-03 intake is not complete: browser behavior, permissions and physical iPhone/iPad tests still need Muse/owner QA. NT-02 inference is not integrated; no landmark result is claimed.


## NT-02 runtime evaluation — privacy gate — 2026-11-29
- Official `@mediapipe/tasks-vision` npm package was checked at version 1.2.3 (Apache-2.0). Its published privacy notice says input media is processed on-device but the Tasks APIs send performance/utilization metrics to Google. That conflicts with this project's stricter no-third-party-runtime-request contract unless an exact build is proven to suppress telemetry; self-hosting WASM/model assets alone does not resolve the notice. Do not add this as the production runtime now.
- Alternative candidate: `@vladmandic/human` 3.3.6 (MIT). Its published SECURITY.md states that the library and demo do not send/share data with external targets or use analytics, and external connections are limited to explicitly configured model/input URLs. It exposes a 468-point FaceMesh path. Candidate only; not yet approved or integrated.
- Remaining blockers before dependency/model integration: inspect exact package tarball and transitive dependencies; pin npm integrity; inspect exact face-mesh and face-detector model files; establish model-by-model upstream license and redistribution rights (the library states included models inherit original model licenses); record SHA-256 and asset sizes; enable only face detection/mesh and disable age, gender, emotion, face description/recognition and all other classification modules; self-host assets and capture browser requests proving zero external runtime traffic.
- The 468-point alternative differs from the official MediaPipe Face Landmarker documentation's 478-point output. This is a documented implementation trade-off, not an equivalence claim. Landmark index mapping and geometric tests must target the selected model's exact topology.
- No SDK dependency, model binary, mocked inference or network exception has been added. Runtime selection remains OPEN pending exact artifact/license/network audit.
- References: https://www.npmjs.com/package/@mediapipe/tasks-vision ; https://developers.google.com/edge/mediapipe/solutions/privacy ; https://github.com/vladmandic/human/blob/main/SECURITY.md ; https://github.com/vladmandic/human/blob/main/package.json ; https://github.com/vladmandic/human-models .


## NT-01 data correction note — 2026-11-29
- Tứ Độc glossary entries are region labels (tai, mắt, miệng, mũi), not invented classical Chinese compound names. Ngũ Nhạc entries use the five region labels (trán, cằm, mũi, gò má trái, gò má phải), not unsupported directional labels.
- Six-palace and twelve-palace precise boundaries remain cross-reference-needed. Current data records source headings and lexical labels only; it does not claim a fully verified map.


## NT-02 local runtime candidate selected for implementation — 2026-11-29
- Selected `@vladmandic/human@3.3.6` (MIT, zero npm dependencies according to npm metadata) as a local FaceMesh alternative to MediaPipe Tasks. Its own security policy says the library is self-contained, does not transmit/store input or use analytics; external model/input requests occur only when explicitly configured. The app will set a same-origin modelBasePath and `cacheModels:false`.
- The selected model path uses MediaPipe BlazeFace Back + MediaPipe FaceMesh only: `blazeface.json/bin` (79,038 + 538,928 bytes) and `facemesh.json/bin` (95,845 + 1,477,958 bytes). Each individual asset is far below the 25 MiB Pages limit. Upstream Human repository commit: `d0c4c83155fd2325dbb4725ffcaf0ed0109f319c`; Git blob SHA-1 values are pinned in `scripts/prepare-face-landmarker-assets.mjs`, which also computes SHA-256 and writes a manifest during postinstall.
- Human documentation states the default FaceMesh returns 468 landmarks and that model licenses are inherited from original model sources. This differs from the official MediaPipe Tasks output of 478 landmarks and does not include the same 52 blendshape contract. The project will use the exact 468-point topology and will not claim equivalence; geometric index mapping must be tested. Model redistribution is documented with Human MIT and MediaPipe Apache-2.0 license texts.
- Only detector and mesh are to be enabled. Iris, face description/embedding, emotion, gender/age/race, antispoof, liveness, gear, body, hand, object, gesture and segmentation modules must remain disabled. No face descriptor, identity matching or demographic/psychological classification is used.
- Runtime integration is not yet accepted: the worker, exact browser network capture, WebGL-to-CPU fallback, cleanup, and real-image regression remain open. No mocked inference is permitted.
- References: https://github.com/vladmandic/human/tree/d0c4c83155fd2325dbb4725ffcaf0ed0109f319c ; https://github.com/vladmandic/human/wiki/Models ; https://github.com/vladmandic/human/blob/main/SECURITY.md ; https://github.com/google-ai-edge/mediapipe/blob/master/LICENSE ; https://developers.google.com/edge/mediapipe/solutions/privacy .


## NT-00.2 / NT-01 baseline regression hotfix — 2026-11-29
- Muse baseline 07da994e01aa20d5af1b3de771669b77a7e0188a (Node 24.22.1): OVERALL_EXIT=1; 3 regression files, 4 assertions failed. Other reported baseline gates passed. Browser/Lighthouse were not run.
- Code hotfix: f76bd97fe68321dea73b7055320eb03add01ff1b. Birth conversion has one canonical implementation in birth-form-utils.ts, re-exported by share.ts. Regression verifies identical function reference and actual submit path, retaining existing date/hour boundary tests. Province test checks exactly 34 runtime records and full catalog parity; lightweight index follows the existing catalog.
- Article inventory correction: actual 21 original article records. NT-MASTER-PLAN.md NT-01 states 'Deliver at least 20 original Vietnamese articles' and requires automated tests for '>=20 articles'. Exact equality to 20 was an erroneous test constraint, not a master-plan acceptance requirement. Preserve all 21 records, enforce >=20 and uniqueness of every ID, with existing source and editorial assertions retained. All 12 face-palace glossary entries explicitly distinguish Zi Wei and prohibit personal inference. Master-plan acceptance threshold is unchanged.
- No phase accepted, no deployment requested. Full regression and typecheck rerun on exact new SHA required. NT-00.2 extended QA stays open: Home and all three Chart performance runs >=0.85. New NT-02 changes were not covered by the reported baseline.


## NT-00.2 extended QA remediation — 2026-11-29
- Muse report for exact SHA `00b17aa25a4931bf9f7c770ba6184cc7ccabc6f3` (Node 22.23.5): all static/regression/build/astronomy/calendar/export/metadata gates listed in the report passed; browser-v4, five-systems and UI-6 readiness checks failed because `document.documentElement.dataset.themeReady` stayed unset. Diagnostic showed HTTP 200, rendered content, no JavaScript errors and no failed requests. Home Lighthouse was 0.80; Chart runs 0.79 / 0.71 / 0.88; Calendar 0.94. Existing Home and each of three independent Chart performance gates remain >=0.85.
- Root cause confirmed: ThemeProvider optimization removed the effect that published `data-theme-ready`. Keep the stable light-theme context and no React state update, but restore a post-hydration effect that publishes the fixed light theme and readiness marker. Regression covers the contract.
- Performance candidate changes: preload the Home hero background before CSS discovery; preload the retained Be Vietnam Pro family used by first-viewport text; replace the empty Chart preview's ChartGrid component with a CSS-only decorative placeholder and defer that non-interactive preview's mobile layout. These are candidates only: no Lighthouse pass is claimed until Muse reruns Home and all three serialized Chart measurements plus browser/five-systems/UI-6 on the exact pushed SHA.
- No NT-00.3/NT-01 advancement, no production deployment, no Lighthouse threshold changes, and no skipped browser assertions. NT-00.2 remains OPEN pending complete QA.


## Baseline remediation for 62f60f1166971fa46d814b12bf37cfdb7516d24c — 2026-11-29
- Muse Node 24.22.1 baseline FAIL: prior birth conversion, province parity, and palace separation regressions passed. Remaining failures: short article bodies, two source regex assertions, native and static webpack build resolving Human's Node entry and missing tfjs-node. Install verified four local assets (2,191,769 bytes); typecheck and other reported audits passed. Export metadata blocked by build; browser/Lighthouse not run.
- Expand short historical articles with source-bounded editorial explanations; retain >80 characters, >=20 articles, unique IDs and source links. Correct WebGL constructor and whitespace-tolerant asset ceiling assertions without changing their requirements.
- Human 3.3.6 package exports explicitly expose `./dist/human.esm.js`; import this browser entry inside the worker rather than the root package (whose node condition selects human.node.js). Add a type-only declaration mapping to upstream types, no native TensorFlow dependency. Actual native/static build and browser inference remain unverified until QA.
- NT-00.2 remains OPEN; no phase advancement, no production deploy, no changed Lighthouse thresholds.


## NT-02 build resolution hotfix — 2026-11-29
- Baseline 014834661c9aae696f6d0776b5c39ec8ce6b784e: all 38 regression files and typecheck passed; native/static builds failed because the installed package rejected the explicit ESM subpath through its exports map. Prior upstream repository metadata did not prove the installed package's exports behavior.
- Resolve the browser ESM file directly through a dedicated tsconfig paths alias `human-browser-runtime`, using the pinned installed dependency rather than package subpath resolution. Next.js supports tsconfig paths in webpack builds; static export retains the same tsconfig. No native TensorFlow package, vendored library, server inference, or disabled FaceMesh. Existing runtime configuration is unchanged.
- Regression now checks the alias, actual installed browser file existence, installed version and type declaration, not just a source regex. Full native/static build and browser runtime still require Muse verification. NT-00.2 remains OPEN, all gates unchanged; no production deployment or phase advancement.


## NT-00.2 — Linux baseline acceptance evidence (2026-11-29 04:15 UTC)
- Tested code SHA: `5deb24a8029d263394e54945a6bc5e009191375b`. Muse report: `NT-LINUX-REPORT-NT-00.2-5deb24a8029d263394e54945a6bc5e009191375b-20261129-041459.txt`. Linux x86_64, Node 24.22.1, npm 10.9.4, clean worktree. Verified 53/53 EXIT markers zero, OVERALL_EXIT=0.
- PASS: npm ci (185 packages; 4 verified local face model assets, 2,191,769 bytes), typecheck, 38 regression files with 3 workers and individual runs, strict audit, Triad, Revamp, native build 110/110, prepare-static, static build 108/108, export metadata 104 routes. Browser ESM alias `human-browser-runtime` resolves the previous native/static build failures on this SHA.
- Baseline PASS only. Report explicitly excludes extended browser/astronomy/calendar checks, real model inference and physical camera testing. No claim of hydration, runtime privacy, FaceMesh inference or Lighthouse acceptance from this evidence.
- Next action under NT-MASTER-PLAN.md: Muse runs `bash scripts/nt-qa-extended.sh 5deb24a8029d263394e54945a6bc5e009191375b` on Node 22 using the exact tested runner and submits complete evidence. Require all browser/UI-6 and extended gates, Home performance >=0.85, each of three independent Chart runs >=0.85, unchanged other thresholds. Review failures if any; NT-00.2 stays OPEN and NT-00.3 closeout remains blocked. This acceptance-record commit changes documentation only; preserve the tested code SHA as evidence. No production deployment, phase advancement or gate waiver.


## Archived extended QA — superseded commit cf55ba7379e0930eb90cef43601e88e6dce14aa7 (2026-11-29)
- Preserve Muse's expanded Linux report `NT-LINUX-REPORT-NT-01-cf55ba7379e0930eb90cef43601e88e6dce14aa7-20261129-0457.txt` as historical evidence. Exact tested SHA: `cf55ba7379e0930eb90cef43601e88e6dce14aa7`; Linux x86_64, Node 22.23.5, npm 10.9.9; worktree clean. QA resumed after host restart during `ui6-screens` in the same worktree/report; final OVERALL_EXIT=1.
- Historical regression failures on this SHA only: v4-ui expected 34 regression files but found 35; historical atlas test expected 20 article records while the inventory had 21; one glossary separation assertion for physiognomy (tướng pháp) versus Zi Wei (Tử Vi) failed. Do not reopen these as current defects: later commits corrected the test/data assertions and terminology distinction.
- Historical browser-v4, five-systems and UI-6 failures were readiness timeouts with `themeReady` unset, the already-known ThemeProvider regression. This was subsequently addressed by hydration hotfix `9809190662f442eb8eb777bef03b1eac873d2d54`; do not redo that fix unless new evidence on current HEAD proves a recurrence.
- Historical Lighthouse: Home performance 93; Chart runs 90 / 70 / 90; Calendar 92. Accessibility and best-practices were 100. The only unresolved signal worth carrying forward from this report is Chart run-to-run stability: one of three measurements fell below the unchanged 85 threshold. This old result is not evidence of current HEAD performance.
- Subsequent history supersedes this SHA: hydration hotfix `98091906`, NT-02 build resolution, Linux baseline PASS `5deb24a8029d263394e54945a6bc5e009191375b`, and current code HEAD at time of archival `416a5a1b285529aefdeceefdd84fbc20a3360fbf`. Do not cherry-pick or reapply fixes based solely on this superseded report.
- Next action: finish extended QA on exact current HEAD `416a5a1b285529aefdeceefdd84fbc20a3360fbf`. If and only if the three independent Chart Lighthouse runs on that SHA include any score below 85, investigate and optimize Chart for repeatability, then rerun all three measurements on the new exact SHA. Preserve the >=85 gate, do not suppress failures, and do not advance NT-00.3/NT-01 or deploy until the applicable NT-00.2 acceptance gates pass.
