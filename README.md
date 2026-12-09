# Ink & Page — PDF Tools

Edit, sign and organize PDFs in your browser. Production remains https://ink-page-pdf-editor.vercel.app/ . Static client-side app: no document backend, subscriptions, analytics or active advertisements.

## Build and develop

Node 20+; development used Node 24. Install the locked development dependency with `pnpm install --frozen-lockfile`.

- Build: `node scripts/build.mjs` (or `pnpm build`).
- Lint/syntax: `node scripts/check.mjs`.
- Typecheck: `node node_modules/typescript/bin/tsc --noEmit` (shared JSDoc core only).
- Tests: `node --test --test-isolation=none tests/*.test.cjs`.

Serve dist/ with a static HTTP server that maps directory routes to index.html. Vercel runs the build and serves dist with clean URLs/security headers. Existing main-branch deployment remains connected. No environment variables are required for PDF tools.

## Source map

- editor.html, app.js, merge.js: preserved markup and existing visual mark, page numbering, grouping, ordering, undo/redo and encrypted-PDF recovery workflows.
- modern.js: document disposal/reset, continuous viewer, lazy rendering, thumbnails, zoom/search, visual mark editing and export.
- toolkit.js: split/extract, image/ZIP, image-based compression, metadata and text export.
- core.js: shared validation, ranges, reset and geometry; TypeScript/JSDoc checked.
- boot.js: PDF.js ESM loading only on tool pages; merge hydration deferred until requested.
- scripts/build.mjs and catalog.mjs: static routes, metadata, tool instructions, sitemap/robots.
- content.json: original guides and policy/contact content. Owner support address remains unconfigured.
- studio.css: navy/teal tokens and responsive layout, extending legacy style.css foundations.
- site.js: navigation, theme and confirmed local-data clearing.
- ads-config.js / ads-slot.js: disabled future integration seam only. No publisher ID, ads.txt, network script, consent grant or active ad requests.
- docs/: baseline, sourced readiness research and final implementation/QA report.

## Working tools

/tools/sign-pdf, /tools/merge-pdf, /tools/split-pdf, /tools/organize-pdf, /tools/extract-pages, /tools/pdf-to-jpg (also PNG), /tools/jpg-to-pdf, /tools/page-numbers, /tools/watermark-pdf, /tools/compress-pdf, /tools/metadata and /tools/pdf-to-text.

Visual signatures, text, date/checkmark and box marks are image overlays, not identity verification or certificate-based signatures. Editing may invalidate existing cryptographic signatures. Encrypted/incompatible PDFs may render as images: text and interactive fields flatten and completion reports this. Password-required files must first be opened and saved unlocked with their password. No password bypass, OCR, Word/Excel or form-filling feature is advertised.

Compression uses JPEG page rendering, loses text selectability and may increase size. Page rendering is capped at 8 million pixels. PDF merge has no configured per-file, total-input or page-count cap; browser memory, local storage and the PDF engines are the practical limits, which can be lower on phones. Other tools may have separate limits.

PDF.js legacy baseline supports modern Chromium/Firefox and mostly Safari 18+. Only Chromium desktop/mobile-viewport tests actually performed are claimed; no physical iOS/Android or screen-reader certification.

## Storage and migration

Active editor PDF: memory only. Remove/Replace clears document-specific state, workers and canvases; opt-in reusable images can remain. Original device files are never overwritten.

Keep IndexedDB ink-page v1, kv store, merge key unchanged. Merge file bytes/order persist until cleared. Opt-in signature images use signatures in that store. Legacy ink-page-stamps / ink-page-signature localStorage migrate only after successful IndexedDB storage. No automatic database reset. Browser storage is not encrypted. Forget images / Remove PDF / Clear all local data are explicit user controls with loss confirmations.

## Owner configuration and AdSense

Edit brand/navigation in scripts/build.mjs; tools in catalog.mjs; guides/policies/contact in content.json. Supply a verified support/privacy contact and operator details rather than inventing them. Legal text is a draft requiring owner review.

Optionally set SEARCH_CONSOLE_VERIFICATION to the owner's actual public token in Vercel; rebuild, verify a URL-prefix Search Console property and submit /sitemap.xml.

Read docs/READINESS.md before advertising. Google rules plus the Public Suffix List appear to allow this vercel.app hostname format; actual eligibility/approval remain external decisions. Owner must supply a real publisher ID, explicitly approve ads, configure the appropriate certified CMP/default-denied consent, add narrow Google CSP allowances, then integrate actual rendering and exact approved ads.txt. Editors remain ad-free. Future educational slots must reserve height, be labeled Advertisement, and stay away from file/actions. The disabled scaffold cannot itself serve ads. No domain purchase is needed for this preparation.

## Dependencies

Vendored PDF.js 6.5.438 legacy ESM (Apache-2.0), pdf-lib 1.17.1 (MIT), JSZip 3.10.1 (MIT/GPL dual; used under MIT). Notices retained in vendor/. PDF.js 3.11 scripts retired. PDF eval/scripting and WASM-dependent codecs are disabled; unusual codecs may fail rather than make external calls. TypeScript 5.9.3 is a pinned development checker. Upstream advisory review and known limitations are in docs/READINESS.md.

## November 23 interface and OCR update

Production alias: https://inkpage-tools.vercel.app. The original hostname remains connected. Browser storage belongs to each origin: saved signatures and merge files on the original address stay there and are not automatically transferred.

Tool pages show only their relevant workspace; desktop controls flow with the page instead of a short internal scroll area. The homepage hero is compact, with quick tool shortcuts. PDF metadata help explains title, author, subject and keywords.

PDF OCR and Image OCR use bundled Tesseract.js 6.0.1, core 6.0.0 and English/Urdu trained data, fetched from the same origin. WASM compilation is permitted by wasm-unsafe-eval; JavaScript unsafe-eval stays disabled. Models are loaded on demand; no file contents go to an OCR API. Recognition exports editable TXT, not searchable PDFs, with a 50-page run limit and 8-megapixel render cap. Recognition is approximate, particularly for Urdu and poor scans.

## November 28 visual text editing

Edit PDF (/tools/edit-pdf) is isolated from the signature and merge editors. Open text PDFs, scanned PDFs or PNG/JPG/WebP images. Native horizontal PDF text runs are selectable; OCR detects line boxes on the current page for scans/images/rotated content. Replacement text, matched system font, size, estimated color, bold, italic, underline and highlight apply to the selected block. Original embedded fonts are not reconstructed. Color and background estimates can be overridden; photo/patterned backgrounds require careful review. OCR results require correction.

Undo/redo and block restore retain changes while navigating pages; document replacement warns about unsaved edits. Files and edits stay in memory. Downloads rasterize edited pages (up to 12 MP) and copy untouched pages where compatible; compatibility fallback rasterizes pages that cannot be copied. Rasterized pages lose searchable text, annotations and form interactivity. Original files are not overwritten. This is a visual editor, not a secure redaction or original PDF content-stream editor.

Validation: native 2-page PDF replacement, bold, underline, highlight, undo/redo and navigation exercised in browser; image and image-only PDF OCR text replacement exported successfully; Poppler rendering visually inspected. Reopened native export confirmed two pages, no stale original text layer on edited page, and selectable source text on untouched page. Mobile width 390px fit verified.
## Direct page typing update

Edit PDF now automatically recognizes images and pages with little/no native text when the page first opens; default OCR languages are English + Urdu. Click native/OCR text directly to place a caret, type, delete, select, paste plain text or press Enter. Typing commits to in-memory edits without Apply. Double-click blank page space, or use Add text, for a new entry. Undo/redo retain typed changes. Ctrl/Cmd B/I/U format the active block. OCR settings retain a re-detect control for correcting language or recognition.

This remains an absolute-position visual page editor, not a Word document reconstruction engine. There is no cross-block or cross-page automatic reflow, original font reconstruction, or photo background restoration. Newlines/long additions can overlap neighboring content and require review. Replacement masking is limited to the original block; it does not erase lower content when a new line is entered. Exact scan font/style matching remains approximate. Edited export pages remain rasterized.

Validation: 15 tests pass, including automatic OCR state transitions, direct typing/newline commit without Apply, undo/redo and new text entry. Browser verified image upload triggers OCR automatically, contenteditable typing commits, a new entry can be added and PDF export completes. An observed wrapping/expanded masking defect was corrected afterward.
## Text appearance matching update

Text pages now estimate left/center/right anchoring and expose an explicit Alignment control. OCR lines compare their raster glyphs against locally available font families and normal/bold/italic variants to select a closer match; unavailable fonts and recognition errors still limit accuracy. Native metadata also recognizes Calibri, Cambria, Segoe UI, Verdana, Tahoma and Georgia. Ink/background colors use dominant pixel clusters, including light ink on dark backgrounds. Existing styles stay with direct typing. Guides are off by default and only the active caret block has an outline; these UI guides are never PDF content.

Edited PDF source pages render at up to 300 DPI within a 24 MP / 12000-pixel edge cap. Geometry is rescaled from preview coordinates for export; untouched compatible pages remain copied. Image input retains its original raster detail; upscaling does not reconstruct missing scan detail. Exact original fonts, textured background reconstruction and 99% similarity are not guaranteed.

Validation: synthetic centered Arial bold-italic blue scan matched Arial/bold/italic, center anchoring, exact sampled blue #192d82 and approximately 66.7 pt versus 66 px source font. Edited scan PDF was rendered and visually reviewed. Native 600x700 pt PDF exported as 2500x2917 pixels (300 DPI) with the untouched second page still selectable. 19 automated tests cover regressions including anchors, export scaling and ink colors.
## Independent word editing fix

Native text runs split into per-word regions using measured advances; OCR uses its actual word bounding boxes, including per-word style matching and ink sampling. Editing, formatting and the font-size minus/plus buttons now affect only the active word/new entry. Unchanged neighboring words are never passed through the replacement renderer. Native measured bounds and OCR recognition remain approximate; inspect the edited word and any longer replacement for overlap.

Ink sampling now weights solid high-contrast strokes over pale anti-alias edges, then takes the most frequent exact RGB inside the selected cluster instead of averaging shades. This avoids the observed light-grey text and subtle color drift.

Validation: synthetic mixed normal/bold PDF and scan changed one word from 7th to 8th. Scan baseline and edited export were reopened using pypdf/Pillow: all differing pixels were confined to the edited word rectangle; all pixels outside it were identical. Selected scan word retained Arial bold, non-italic. Font-size controls and neighbor preservation have regression tests. Original test files and exports are not published.
## OCR ink geometry, baseline and soft-scan refinement

OCR rectangles are tightened to actual ink before font matching; blank margins no longer inflate font sizes. Long words establish a per-line font/size reference, while low-confidence short-word italic/bold guesses fall back to nearby context. Confident emphasis is retained. Native PDFs retain the supplied baseline; OCR uses a shared line baseline. Inline contenteditable geometry uses font metrics to align its baseline with the export canvas, avoiding the visible jump between typing and saved output.

A bounded local edge-width estimate provides selected-word scan softness, with an explicit numeric override (zero stays sharp). Both DOM preview and canvas export use the same value. Blur-tail cleanup is limited by neighboring word/line gaps and scales with export resolution. During QA, a focus-loss/export repaint defect was found and corrected; the word now stays visible after blur and download.

Validation: the owner-supplied low-resolution screenshot was loaded locally for recognition diagnosis. It reproduced the oversized serif/italic error; tighter ink geometry and contextual matching removed that jump. No altered owner document was published. A separate neutral soft scan was edited, downloaded repeatedly, reopened and visually inspected; differences remained confined to the changed word vicinity, with neighboring words/lower line pixel-identical. 29 automated tests pass, including OCR blank-margin trimming, short-word confidence, baseline scaling, bounded softness and cleanup-mask neighbor limits. Recognition and pixel font matching remain approximate, not exact font reconstruction.
## Neighbor spacing preservation

Editable words receive left/right slots from their same-line neighbors. The entire original whitespace gap is reserved. Longer or oversized replacements are horizontally fitted inside the slot, retaining font point size/height and keeping surrounding word positions fixed; very long replacements may appear narrow. DOM caret editing and canvas export both use the same fit geometry and anchor. Export also clips replacement ink to its slot so blur/italic overhang cannot draw over the neighbor. Native text runs, OCR and new entries use the bounds. This is not paragraph reflow.

Validation: longer neutral replacement (3 to 4 characters) tested in the browser while typing, after blur and after PDF download. A visible 8.43 CSS-pixel gap remained before the following word in the test viewport. Export pixel comparison confirmed the following word and rest of the line remained identical to baseline. Unit coverage includes full-gap reservation, long replacements, right/center anchors and high-resolution scaling. 32 tests pass.
## Background inversion fix

Ink/background sampling now takes the paper color from a ring outside the word rectangle. The known paper color is passed to ink clustering, tight-ink bounds and foreground polarity detection. Dense bold digits therefore cannot invert their black strokes into a black cover rectangle simply because the tight crop contains more ink than paper. Genuine dark panels/light ink remain supported.

Validation: browser tested multiple edited bold numeric words, both retaining #ffffff paper with #141414 ink. Downloaded PDF reopened and visually checked. Regression coverage includes ink-dominated white-paper crops, light letters on dark panels and ring sampling that excludes all internal glyph pixels. 35 automated tests pass. Existing in-memory edits loaded by an older build should be reloaded from the original source to discard already-wrong sampled colors.
