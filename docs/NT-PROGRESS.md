# NT progress

## Repository and deployment guard
- Repository: kuquan33333/tu-vi-viet-nam
- Development branch: `feature/nhan-tuong-ai`
- Production project: Cloudflare Pages `tuvivietnam`, canonical domain `https://tuvivietnam.pages.dev`.
- Production branch: `ui/07-branding`; Cloudflare canonical deployment commit: `a9e449ebb224acfa108785bf77decdf74b14715f`, stage success.
- Cloudflare Pages project currently reports `deployments_enabled=false` and `production_deployments_enabled=false`. No deployment or production mutation was performed.
- Preview homepage branch `ui/08-home-preview` remains out of scope and untouched.

## NT-00
### NT-00.1 — baseline build and regression
- Tested commit: `14910dd8e6d6eade8369728805286043ab896ccd`.
- Muse report: `NT-LINUX-REPORT-NT-00.1-14910dd8e6d6eade8369728805286043ab896ccd-20261128-111435.txt`.
- Report UTC: 2026-11-28 11:14:35; exact Git HEAD verified; clean working tree.
- Environment: Linux x86_64, Node v24.22.1, npm 10.9.4.
- Result: `OVERALL_EXIT=0`. npm ci, TypeScript, npm test, individual regression inventory, strict audit 12/12, Triad, Revamp, native Next build, Cloudflare static export build, and static SEO/metadata/redirect/sitemap/robots/OG checks for 103 routes all exited 0.
- npm ci emitted a deprecation warning for node-domexception; install succeeded. No new test failure reported.
- Important variance: repository CI workflows pin Node 22; this first Muse run used Node 24. The code baseline is green on Node 24 but exact Node 22 parity remains to be checked.
- Not included in NT-00.1: interactive Chromium journeys, full UI-6 keyboard/axe cross-browser checks, independent astronomy/calendar audits, Lighthouse thresholds, and actual Cloudflare edge response headers. Do not infer these passed from static build.

### NT-00.1 — repeat baseline on updated HEAD (PASS)
- Tested SHA: `6ae15f66aee6dff575c57732019e136c742425db` (exact detached HEAD matched; clean working tree).
- Muse report: `NT-LINUX-REPORT-NT-00.1-6ae15f66aee6dff575c57732019e136c742425db-20261128-115617.txt`.
- Report start: 2026-11-28 11:56:17 UTC (18:56:17 GMT+7). Linux 7.0.0-44-generic x86_64, Node v24.22.1, npm 10.9.4.
- Reviewed complete report: `OVERALL_EXIT=0`; all 49 recorded EXIT markers are zero. npm ci (184 packages; node-domexception@1.0.0 deprecation warning only), typecheck, npm test, all 34 individual regression files, strict audit 12/12, Triad and Revamp passed.
- Native build generated 109/109 pages; static build generated 107/107 pages; metadata/SEO/redirects/sitemap/robots/OG verification passed for 103 routes.
- GitHub comparison against `14910dd8e6d6eade8369728805286043ab896ccd`: 9 commits ahead, 0 behind; only `docs/NT-AUDIT.md`, `docs/NT-MASTER-PLAN.md`, `docs/NT-PROGRESS.md` and `scripts/nt-qa-extended.sh` changed. No product code changed. The mktemp suffix fix `241977d155329cc6f86f57b81be5e95bcadc72d9` affected the extended runner, not the baseline runner.
- NT-00.1 remains PASS on Node 24, with zero new failures. Node 22 parity and all NT-00.2 extended gates are NOT RUN in this report. No third baseline-only run is required; proceed directly to NT-00.2 on Node 22 after preflight.

### NT-00.1 — third baseline confirmation (PASS)
- Tested exact SHA: `b1d44db0b4188fda44f0040d4ffd87ef2efbacad`; matching HEAD and clean worktree.
- Muse report: `NT-LINUX-REPORT-NT-00.1-b1d44db0b4188fda44f0040d4ffd87ef2efbacad-20261128-120647.txt`; start 2026-11-28T12:06:47Z (19:06:47 GMT+7).
- Linux 7.0.0-44-generic x86_64, Node v24.22.1, npm 10.9.4. npm ci installed 184 packages, deprecation warning for node-domexception only.
- Complete report reviewed: 49/49 EXIT markers zero, 34/34 individual regression files, strict audit 12/12, npm test/typecheck/Triad/Revamp PASS; native build 109/109 pages, static build 107/107 pages, metadata/SEO/redirect/sitemap/robots/OG 103 routes PASS; OVERALL_EXIT=0, zero new failures.
- GitHub compare 6ae15f66...b1d44db0 confirms only NT-PROGRESS.md and NT-AUDIT.md changed. Product and QA runner unchanged.
- Extended browser/astronomy/calendar and physical camera explicitly NOT RUN. No Node 22 parity, Lighthouse or live edge evidence. NT-00.2 remains pending.

### NT-00.2 — extended compatibility and production-edge audit
- QA runner: `scripts/nt-qa-extended.sh`.
- Latest runner commit: `241977d155329cc6f86f57b81be5e95bcadc72d9`.
- The runner creates a disposable detached worktree, requires Node 22, reruns typecheck/regression, performs independent calendar/astronomy/iztro audits, builds static export, runs Playwright journeys at 360/1280, UI-6 Chromium route shards, Firefox/WebKit compatibility, five-system browser checks, Lighthouse gates, encoded-asset checks and a read-only production HTTP header capture.
- It installs Playwright browsers before launching tests, runs the encoded-asset check after the static server is ready, and exports screenshots/JSON evidence as a separate TAR.GZ bundle. Static server and edge-header logs are also preserved outside the disposable worktree.
- Status: FIRST RUN FAIL at 2026-11-28 12:08:07 UTC (19:08:07 GMT+7); four gates failed. Report: `NT-LINUX-REPORT-NT-00.2-b1d44db0b4188fda44f0040d4ffd87ef2efbacad-20261128-120807.txt`. Node v22.23.5 / npm 10.9.9. Do not mark NT-00 closed until the complete extended suite passes on a remediation SHA. Physical iPhone/iPad and real camera tests remain deferred to NT-03/NT-11.
- Root causes and remediation are recorded in `NT-AUDIT.md`: token audit reads the tracked Git object after static export; Firefox/WebKit tests use real keyboard Tab focus; mobile header LCP background is CSS-only; Footer and chart result-only modules are moved out of the initial client bundle. No test threshold was lowered.
- Static preparation mutates Next config/metadata and removes unsupported dynamic/API routes. The extended script must run only in its disposable worktree.


### NT-00.2 — second extended Linux QA (FAIL) — 2026-11-28
- Tested exact SHA: `c80bf9f15bf5f4b42fa96441d8866bdef6811dfe`; Node v22.23.5 / npm 10.9.9; report `NT-LINUX-REPORT-NT-00.2-c80bf9f15bf5f4b42fa96441d8866bdef6811dfe-20261128-131800.txt`; `OVERALL_EXIT=1`.
- Three previous failures are resolved: token audit PASS; Firefox and WebKit each 19/19; chart Lighthouse performance 0.87. Remaining failures: `npm test` / `seo.test.ts` D3/D4 checks for `<Header path=` in `AppChrome.tsx` after the header moved to `RouteChrome`; Lighthouse homepage performance 0.73 and calendar 0.81 (threshold remains >=0.85). SEO, accessibility and best-practices scores were 100. Other listed gates passed, including Node 22, strict audit 12/12, Triad, Revamp, native/static build, independent astronomy/calendar checks, Chromium journeys and live read-only edge headers.
- Lighthouse evidence: homepage LCP 4.01s with ~3.21s render delay; long tasks include 575ms in shared chunk `3794-c6c45223bf40da11.js` and document tasks 445ms/277ms. Calendar LCP 3.67s with ~3.22s render delay; document task 482ms and shared chunk task 359ms. Calendar DOM contained 584 elements, including 151 options in the year selector. The 151-year calendar cache was serialized into the client component on first load, while the homepage calendar preview was also a client component despite having no user interaction.
- Remediation pushed after this report: update the SEO regression to assert that Header is rendered by `RouteChrome` and Footer is passed through `AppChrome`; convert the static homepage calendar preview to a server component; limit the calendar route's initial serialized cache to the adjacent three years and fetch the full generated static `public/calendar-data.json` only when navigating outside that range; generate that file in both `predev` and `prebuild`, and ignore the generated artifact. Add regression coverage for the lazy-data/server-preview contract. Lighthouse gates are unchanged.
- Remediation commit chain: `98cdb064d20ff5d2c33507eced81c3e0eec12061`, `9962f47ec56d6fd0de6414f66bb26bf8f6d3bf71`, `a4730efb05fa8d75e8c7a42a02cbce44b88348f4`, `75ade7f81370904032b7d92b412ec73a704f403b`, `2070c1a186a71ecd7e2b991577723c5294ce0e06`, `39283ffe343ad377a735e5dfec7b7f8d04fcda9f`, `1cec2813dc49dbb08d7b0241a87fea77816f2101`, `4fea524dcb428d9b80593f5ae3c2f15e6004891e`, `fb2eefd4669c4093760abbd945b822d619387d58`, `3691caa2950439b0650d0686707293cb8543c2aa`.
- Status: remediation committed to `feature/nhan-tuong-ai`; full Node 22 extended QA has NOT YET been rerun; the runner now enforces three passing chart measurements. NT-00.2 remains OPEN. No production deployment or mutation was performed.


### NT-00.2 — third extended Linux QA (FAIL; chart performance only) — 2026-11-28
- Tested exact SHA: `e2913f95e601ef4664ab776f74f942abab5b053d`; report `NT-LINUX-REPORT-NT-00.2-e2913f95e601ef4664ab776f74f942abab5b053d-20261128-142657.txt`; Linux x86_64, Node v22.23.5 / npm 10.9.9; exact HEAD and clean worktree; `OVERALL_EXIT=1`.
- Regression, typecheck, strict audit 12/12, Triad, Revamp, build, independent astronomy/calendar, Chromium journeys, UI-6 token audit, Firefox 19/19, WebKit 19/19, and live read-only production edge headers all PASS. Lighthouse SEO/accessibility/best-practices are 100; home performance 0.85 and calendar 0.88 pass; chart performance 0.75 fails the unchanged 0.85 gate. Chart CLS is 0.000056.
- Chart Lighthouse evidence from `qa-artifacts/lighthouse/chart.json`: LCP 3.56s; LCP render delay 3.103s (87%), TTFB 455ms, no LCP resource load delay/time; TBT 610ms; main-thread work 2.6s (script evaluation 1.110s, style/layout 662ms, script parse/compile 230ms); 9 long tasks, including 468ms in shared chunk `3794-c6c45223bf40da11.js`, 316ms on `/chart`, and 143ms parsing chunk `8500-63a4afbeacab3b52.js`. The shared chunk is 60.7KB with 21.3KB unused on this route. Chart DOM has 463 elements, so excessive DOM is not the primary issue.
- Source tracing: `components/BirthForm.tsx` eagerly imported runtime functions from `lib/ziwei/legacy-birthplaces.ts`. That module eagerly imports `legacy-birthplaces.generated.ts` (20.9KB) and `district-reference.generated.ts` (34.1KB). Those two datasets total ~55KB and support historical district lookup/search and reference coordinates, which are not required for the initial empty birth form. This is consistent with the Lighthouse long task and shared initial chunk. The LCP element is the static chart intro paragraph; its 3.1s render delay, rather than image discovery or server response, confirms main-thread/hydration work is the priority.
- Remediation pushed after this report: change the large birthplace module dependency to a type-only import; dynamically import the module only after the user selects a Vietnamese province or enters a place-search query; use the existing current-province city list while the deferred module loads, then restore legacy districts/reference metadata; preserve the special Quảng Trị historical north/south resolution and do not load the dataset for foreign birth entry. Add regression tests that forbid runtime static imports, require deferred search/city lookup, and verify that the QA runner collects three independent chart Lighthouse measurements and requires all three to remain >=0.85. No calculations, province/district data, location matching, or acceptance thresholds are changed.
- Remediation commits: `001994268c6dbf4d5545d6d03c2c3018aa0bec17`, `42a64a4527a9b52f9a68b27c87fc0cd6334a5c31`, `aa1ba0aac553892c99bdbabf0bd8d8a26f814649`, `27e52d9e72f7679ac528331e9dfcf4042529be79`, `867c9352803c3cd9e0729b5a4d4d9cc6c24a7291`, `16946c03ba8a32e81f8c417d6e3e13792545b6e1`, `384a799737b4023ff006a5e00d2eb864479999f3`, `03c78f479a3201de89fabe22027c83d39f29f0d4`, `f40eab8c16cca4e7a4901099ad31032226dc9171`.
- Status: code and regression guard committed to `feature/nhan-tuong-ai`; full Node 22 extended QA has NOT YET been rerun. NT-00.2 remains OPEN. No production deployment or mutation was performed.

## NT-01
- Not started. Research may be prepared, but no NT-01 acceptance is claimed until NT-00.2 closes.
- Deliverables: sourced historical source register; explicit edition/attribution/rights caveats; typed data for 50 glossary entries and 20 original Vietnamese articles; maps for Tam đình, Ngũ quan, 12 facial palaces, Ngũ nhạc, Tứ độc, and Lục phủ; tests for source IDs and data completeness.
- All summaries must be original wording, linked to historical sources, and limited to cultural/historical description. No physiognomic predictions or inference of personality, morality, health, wealth, fertility, longevity, intelligence, ability, identity, or destiny.
- The face-reading twelve-palace map must be explicitly distinguished from the twelve palaces of Zi Wei astrology. Do not combine the two systems.

## Current next action
- **NT-00.2 remains the only active checkpoint.** Muse must fetch the latest remediation HEAD, verify exact HEAD and clean worktree, use Node 22, then rerun the complete extended QA. Do not run NT-00.1 again and do not begin NT-00.3/NT-01.
- **Coordinator routing rule:** NT-00.1 is accepted on Node 24 and must not be run again solely because documentation/QA evidence commits advance HEAD. Dispatch the pending checkpoint named in Current next action, not the last completed checkpoint. For the next run use only `scripts/nt-qa-extended.sh` under Node 22. If Node 22 or required browser/system dependencies cannot be prepared, report BLOCKED with actual error; do not substitute Node 24 baseline. A docs-only evidence commit does not itself request another QA run. Preserve exact tested SHA in every report.

Muse: select Node 22 first (for example, `nvm use 22` if installed), check that port 4173 is free and Playwright system dependencies can be installed with authorized privileges, then fetch the latest branch head and run NT-00.2 against that exact SHA. Do not run another NT-00.1-only pass. This instruction remains active across documentation-only commits.

```bash
git fetch origin feature/nhan-tuong-ai
git checkout feature/nhan-tuong-ai
git pull --ff-only origin feature/nhan-tuong-ai
QA_SHA=$(git rev-parse HEAD)
echo "Testing SHA: $QA_SHA"
node --version  # must be v22.x
npm --version
bash -n scripts/nt-qa-extended.sh && bash scripts/nt-qa-extended.sh "$QA_SHA"
```

Send the complete TXT plus the emitted `NT-ARTIFACTS-*.tar.gz`, `NT-EDGE-HEADERS-*.txt` and `NT-STATIC-SERVER-*.log` to ChatGPT. ChatGPT will review the evidence, fix any failures, close NT-00, then begin NT-01. Do not run GitHub Actions, push, merge or deploy.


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

## NT-01.1–01.5 — first source-grounded data batch — 2026-11-29
- Added a typed source register for the two cited sections of 欽定古今圖書集成 and two modern scholarly works. Historical material is linked, not copied; attribution of 神相全編 remains explicitly composite/uncertain.
- Added 50 original Vietnamese glossary records and 20 original educational article records, including 12 separate face-palace entries. All records carry source IDs and editorial boundaries.
- Entries whose exact facial boundaries are not established by the inspected catalogue are marked cross-reference-needed; no coordinates are invented. The twelve face-palace labels remain explicitly distinct from Zi Wei's twelve houses.
- Added regression coverage for counts, unique IDs, source references, all twelve palace articles and separation from Zi Wei. Full test/typecheck/build have not yet been run on this API-authored commit; Muse must verify exact SHA.
- NT-01 is IN PROGRESS, not accepted. Full-text/page-image review is still required for exact map boundaries, and article depth/editing remains open.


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


## NT-00.2 expanded QA remediation — 2026-11-29 (Muse report SHA 416a5a1b; source unchanged at docs-only HEAD f74179dd)
- Muse extended Linux QA on exact code SHA `416a5a1b285529aefdeceefdd84fbc20a3360fbf`, Node 22.23.5 / npm 10.9.9, OVERALL_EXIT=1. All 38 regression files passed; browser-v4, five-systems and Chromium UI-6 shards 0–3 passed; typecheck, strict audit, Triad, Revamp, native/static builds, astronomy/calendar, export metadata and production edge headers passed. SEO/accessibility/best-practices were 100 and calendar performance 0.91. Firefox/WebKit failed only the same desktop home tools-menu assertion (actual 7 links vs stale expected 6), no JS errors. Lighthouse: Home 0.73 (LCP 3.73s, TBT 653ms); Chart 0.80/0.83/0.83 (LCP 3.37/2.71/3.41s; TBT 363/516/381ms); calendar 0.91.
- Root cause of UI-6 assertion: `components/ui/Header.tsx` intentionally defines seven desktop tool destinations (including Hồ sơ); the UI did not render an accidental extra item. Update compatibility assertion to compare the exact seven expected labels, so it catches unexpected additions/removals without incorrectly expecting six.
- Lighthouse JSON diagnosis: Home's LCP node was the entire `main.home2` (3882px tall) because the same `paper-pc.svg` background was redundantly applied to both body and main; the measured LCP request was that background, with 18% load delay and 58% render delay. Keep the paper texture on the page body only and remove the duplicate main background; preload the correct paper asset for <=1099px and the desktop landscape background only at >=1100px. Home main-thread breakdown: 776ms style/layout, 506ms script evaluation, 367ms script parse/compile; shared chunks 3794 and 4bd1 accounted for the largest script work. Do not claim a score improvement until rerun.
- Chart Lighthouse JSON: LCP is the first explanatory `.tool-hero .lead` paragraph, with 87% render delay and no image load delay; main-thread work is dominated by 1438ms style/layout and 731ms script evaluation. A 617ms long task is attributed to the document, with further 312ms/149ms tasks in shared chunk 3794. The chart preview was already content-visibility deferred; the remaining visible form exposed optional advanced-time details by default and eagerly laid out offscreen time/place controls. Collapse optional details by default and apply `content-visibility:auto` with intrinsic-size placeholders to only the offscreen time/place field groups on narrow screens, preserving native controls, form values and validation. Validate on Chromium, Firefox and WebKit.
- Code changes in this checkpoint: exact seven-link desktop menu assertion; remove duplicate full-page paper background from `main.home-brand`; responsive preload hints for the actual page-paper/desktop-landscape assets; defer offscreen chart time/place sections and keep advanced controls collapsed initially. Regression assertions cover the preload/background contract and chart deferral contract.
- This commit records implementation, not QA acceptance. Muse must rerun all 38 regression files, browser-v4/five-systems, Chromium UI-6 shards, Firefox/WebKit compatibility, screenshots, and all three serialized Chart Lighthouse runs plus Home/Calendar on the exact pushed SHA. Require Home and every Chart run >=0.85, SEO/accessibility/best-practices >=95 and CLS <0.1; do not waive failures. NT-00.2 remains OPEN; no NT-00.3/NT-01 advancement and no production deployment.
