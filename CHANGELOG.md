# Changelog

Follows Keep a Changelog structure. Semantic Versioning is not yet guaranteed before v1.0.

## [Unreleased]

## [0.11.0] - 2026-12-06

### Added

- Wave C Vietnamese forum/blog/social AI slop coverage (`docs/research/2026-12-06-vietnamese-ai-slop-signals.md`, updated `formulaic-prose.md`, `social-writing.md`, `SKILL.md`, and `quick_start`), adding 6 deterministic patterns (`VI-HUM-D09`, `VI-HUM-L06`, `VI-HUM-S06`, `VI-HUM-S07`, `VI-STY-F03`, `VI-STY-F04`) and 12 paired benchmarks (`BENCH-HUM-153..164` in `benchmarks/cases/vietnamese-ai-slop.jsonl`, bringing totals to 63 patterns and 211 benchmark cases).
- Reusable `.pre-commit-hooks.yaml` hook and composite GitHub Action (`action.yml`) for `viet-writing-lint` with `.viet-writing.yml` auto-discovery.
- Multi-path positional arguments (`paths` with deduplication and per-file config discovery), `--format github` PR annotations, and `--fail-on {any,error,warning,never}` exit thresholds in `viet-writing-lint`, documented in `docs/cli-config.md`, `README.md`, and `README.vi.md`.

### Fixed

- False-positive audit across all 57 linter patterns on long-form Vietnamese docs, `no_change` benchmarks, clean examples, and published AI outputs:
  - `mask_protected()` now masks bare domains (`BARE_DOMAIN_RE`), dotfiles/extensions (`DOTFILE_EXT_RE`), and Markdown link targets (`_mask_markdown_link_targets`) without breaking delimiter balance.
  - `VI-GRA-P01` verifies actual whitespace preceding punctuation in the unmasked text (preventing false hits after masked `` `inline code` ``).
  - `VI-STY-F01` ignores sections whose body is a fenced code block or Markdown table.
  - `VI-STY-T02` prevents CamelCase partial matches (`ChatGPT`, `PyYAML`, `FastAPI`) and adds universal acronyms (`OTP`, `CSKH`, `MIT`, `ZIP`, `EPUB`, `LLM`, `VAT`, `VND`, `USD`, etc.).
  - `VI-STY-P01` expands Vietnamese reflexive/idiomatic `mình` exceptions (`tự bảo mình`, `lòng mình`, `nhớ mình`, `bên mình`, etc.) and separates `tôi`/`chúng tôi` from inclusive `tôi` + `chúng ta`.

### Changed

- Added mtime/size-keyed directory caching in `core.patterns.iter_patterns()` so repeated `lint_text()` calls avoid re-parsing pattern YAML files on every invocation.

## [0.10.1] - 2026-12-06

### Added

- Claude Code plugin and marketplace manifests (`.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`) enabling direct installation via `/plugin marketplace add longhang2004/vietnamese-humanizer`.
- Static `/privacy` page (`Quyền riêng tư và điều khoản`) wired in `SiteFooter` and `sitemap.ts`, plus `distribution/icon-256.png` and `distribution/icon-48.png` for free OpenAI Plugin Directory submission.

### Changed

- Expanded `distribution/catalog.json` `quick_start` prompt (and synchronized `yeu-cau-bien-tap.txt`, `huong-dan-tieng-viet.md`, and `/start` onboarding) to cover Topic–Comment / serial-verb restructuring, concrete translationese and formulaic-prose checks, full preservation rules, North–Central–South dialect/particle and spoken/satire guardrails, anti-goals, and an optional protected-terms/conventions slot.
- Updated `docs_checked_on` to `2026-12-06`, added ChatGPT Project / Gemini Gem reuse tips and Claude Free notes to `/start`, `BAT-DAU.txt`, and `docs/user-distribution.md`, and documented PyPI (`pip` / `uv tool`) and Claude Code Marketplace installation in `README.md` and `README.vi.md`.

## [0.10.0] - 2026-12-04

### Added

- Guidance and corpus coverage grounded in Vietnamese commentary, essay, review, everyday social, customer support, and regional writing research (`docs/research/2026-12-04-commentary-essay-review.md`, `docs/research/2026-12-04-social-support-regional.md`, `skills/humanizer-vi/references/commentary-essay-review.md`, and updated `social-writing.md`, `conversational.md`, `registers.md`), plus three deterministic patterns (`VI-HUM-D07`, `VI-HUM-L05`, `VI-HUM-D08`) and 20 paired benchmarks (`BENCH-HUM-133..152`, bringing totals to 57 patterns and 199 benchmark cases).
- Web `/check`, `/start`, and backend API (`POST /api/lint`, `POST /api/rewrite`) support for optional `protected_terms` (preserving exact terms during linting, rewrite prompts, and post-edit token audits) plus Wave A/B quick scenarios and presets (`commentary_review`, `support_chat`, `regional_social`).
- Four verbatim paired Wave A/B AI editing runs recorded in `docs/research/2026-12-04-wave-ab-comparisons/`, integrated across `export_web_comparisons.py` (10 published pairs across two batches) and `public-pilot-2026-12-04` (`web/backend/app/data/ab_review_pilot.json`), plus stripped 20-case blind native-speaker review packets in `docs/research/2026-12-04-human-review-packets/`.

### Changed

- Updated `ComparisonExplorer.tsx`, `/`, and `/examples` to show per-case recording dates (`04/11/2026` vs. `04/12/2026`) and link each comparison directly to its recorded batch directory on GitHub.

## [0.9.0] - 2026-12-04

### Added

- Custom project style guide and glossary configuration for `viet-writing-lint` (`.viet-writing.yml` / `.viet-writing.yaml` auto-discovery up to the repository root, `--config`, and `--no-config`), adding `src/vietnamese_writing_skills/core/config.py`, glossary preference checks (`VI-CFG-G01`), project pronoun policy checks (`VI-CFG-P01`), `allowed_acronyms`, `protected_terms`, `disabled_patterns`, `skills` defaults, unit/CLI coverage in `tests/test_lint_config.py`, and `docs/cli-config.md`.
- Five deterministic naturalness and translationese linter rules (`VI-TRA-S09` for `một sự + abstract noun`, `VI-TRA-S10` for nested `của ... của ...` chains, `VI-HUM-L04` for ornate copula avoidance, `VI-HUM-S05` for trailing participial calques, and `VI-HUM-D06` for stacked hedges) paired with 10 contextual benchmark cases in `benchmarks/cases/v08-naturalness-patterns.jsonl` (5 `clean_rewrite`, 5 `no_change`, bringing totals to 54 patterns and 179 benchmark cases).
- Benchmark restraint and calque suite `benchmarks/cases/new-pattern-restraint.jsonl` (8 cases: 3 true-positive `clean_rewrite` and 5 `no_change` exception controls covering `VI-TRA-S06..S08` and `VI-HUM-D04..D05`) plus expanded negative/false-positive linter unit coverage in `tests/test_lint_vietnamese.py`.

### Changed

- Improved blind A/B pilot readiness (`LON-123`): added a narrow-container `Cả hai / Bản A / Bản B` specimen switcher and `aria-describedby` hints for the four relative-advantage reasons in `ABReview.tsx`/`ABReview.module.css`, unified `tie` semantics so `ABVoteRequest` accepts reasons only for `a`/`b`, added managed-Postgres `pool_pre_ping`/`pool_recycle`, startup pilot pre-seeding in `lifespan()`, and balanced least-assigned cold-start allocation in `ab_reviews.py`.
- Redesigned the `/` landing page into a spacious centered layout with interactive `SkillShowcase` specimen tabs, pointer-reactive `SpotlightCard` frames, animated FAQ disclosures, and reduced-motion-safe reveal motion.
- Decluttered the public repository tree by moving `CODE_OF_CONDUCT.md` and `SECURITY.md` into `.github/`, removing redundant root `.vi.md` mirrors, untracking/ignoring local-only agent design tooling (`.agents/`, `.impeccable/`, `DESIGN.md`, `PRODUCT.md`, `docs/plans/`, `docs/audits/`), and resolving frontend audit advisories via `pnpm.overrides` alongside updated GitHub Actions workflows.
- Tightened `VI-TRA-S06` with `(?<!\blà )` so natural noun phrases such as `"là một cách nhanh chóng để..."` do not false-trigger.

## [0.8.1] - 2026-12-01

### Added

- Direct copy-ready `npx skills` CLI install command surfaced on the `/` landing hero, agent drawer, and `/start` CLI band with per-skill `--skill <id>` selection (`InstallCommand.tsx`, `InstallCommand.test.tsx`).
- Deeper Vietnamese naturalness and anti-formulaic editing guidance across `humanizer-vi` (`0.6.0`) and `translationese-cleaner-vi` (`0.3.0`): copula avoidance, trailing participial calques, false ranges, synonym cycling, boldface inline-header repetition, stacked hedges and vague attributions, natural Vietnamese clause connectors, `một + abstract noun`, `được / bị` polarity, nested `của` chains, sterile-voice anti-goal, and a second-pass self-audit step, with source attribution notes in `docs/sources.md`.

### Changed

- Migrated JavaScript frontend package management, `scripts/dev.py`, Web CI workflows, contract tests, and documentation from `npm` (`package-lock.json`) to `pnpm` (`pnpm@10.13.1`, `pnpm-lock.yaml`).

## [0.8.0] - 2026-11-27

### Added

- Five high-precision deterministic patterns (`VI-TRA-S06`, `VI-TRA-S07`, `VI-TRA-S08`, `VI-HUM-D04`, `VI-HUM-D05`, bringing the catalog to 49) covering dense `"một cách + adj"` calques, repeated redundant `"rằng"`, inanimate-subject `"cho phép"`, formulaic video/vlog openings, and AI joke-explaining commentary, wired into `rewriter.py` selective reference loading and aligned with `BENCH-HUM-117`/`119`.
- Upgraded `/check` and `/start` workspace UX: multi-skill rewrite selection (`RewritePanel.tsx`), inline word-level diff view (`So sánh thay đổi`), apply-to-editor re-check loop (`Đưa vào ô soát tiếp`), and spoken/banter/satire scenario presets.
- Expanded `conversational.md` with dedicated Vietnamese editing rules for scripted spoken forms: film/dramatic dialogue (situational ellipsis, lexical echoing, pragmatic final particles), vlog monologues (deictic openings, right-dislocated afterthoughts), and explainer/knowledge video scripts.
- New reference guide `skills/humanizer-vi/references/humor-and-satire.md` and research note `docs/research/2026-11-23-spoken-humor-satire.md` covering social banter/self-deprecation (mock-formal framing, anti-climax twists without over-explaining jokes) and satirical techniques inspired by Vũ Trọng Phụng's *Số đỏ* (paradoxical juxtaposition, incongruous enumeration, deadpan mock-praise, and intentional slogan parody), with safety/factual boundaries.
- Selective loading of `humor-and-satire.md` in `web/backend/app/services/rewriter.py` when `profile="social"` or when humor/satire cues appear in the text, context, or voice sample, plus 10 contextual benchmark cases (`benchmarks/cases/spoken-humor-satire.jsonl`, 161 total).

### Changed

- Redesigned the full website UI (`/` asymmetric 12-column opening stage, `/check`, `/contribute`, `/start`, `/examples`, `/review`, `/guide`, `/about`) with the Dual-Ground Archival Editorial Specimen Cabinet design system (`DESIGN.md`, `PRODUCT.md`, `.impeccable/surfaces/*`), 1-click `ComparisonExplorer` topic tabs, `@view-transition`, container queries, and `:has()` states.
- Added Conventional Commits validation (`commit-msg` stage) to `.pre-commit-config.yaml` and documented the convention in `CONTRIBUTING.md` and `CONTRIBUTING.vi.md`.

## [0.7.0] - 2026-11-22

### Added

- Support for optional `voice_sample` across the rewrite schema, backend prompt anchoring, web rewrite UI, starter prompts, and benchmark case schema (`maxLength: 1500`).
- Selective, context-aware skill reference loading, profile-aware sampling temperatures (`select_temperature`), an internal `preservation_check` schema step, enriched lint span context in rewrite prompts, and a post-edit token-preservation audit (`audit_preserved_tokens`).
- Deeper Vietnamese linguistic guidance across `humanizer-vi`, `translationese-cleaner-vi`, and `style-guide-vi`: topic–comment (`Đề–Thuyết`) structure, serial verb constructions, Sino-Vietnamese vs. native register calibration, discourse particles with dialect consistency, hidden calques (`một cách + tính từ`, redundant `rằng`, inanimate `cho phép`), and dyadic/reflexive pronoun rules.
- Twelve new contextual contrast benchmark cases (`benchmarks/cases/voice-and-linguistics.jsonl`, bringing the total to 151) plus `prepare_review_packet()` and `viet-writing-benchmark --prepare-packet` for generating stripped blind review packets.

### Changed

- Moved author attribution and reading notes out of runtime skills into `docs/sources.md`, slimmed starter prompts and `huong-dan-tieng-viet.md`, and refactored `humanizer-vi` around an explicit two-phase editing and preservation workflow.
- Upgraded `lint.py` detectors: paragraph-level sliding windows for `VI-HUM-S04`, broader non-imperative subject detection in `VI-GRA-C06`, and singular `tôi`/`mình` drift checks (excluding reflexive phrases) in `VI-STY-P01`.
- Cleaned up top-level repository organization for public GitHub readability: removed tracked `.codex/` notes, consolidated historical plan documents under `docs/plans/`, and expanded `README.md`, `README.vi.md`, `docs/README.md`, and `docs/architecture.md`.
- Refined the marketing profile for context-specific copy, meaningful negation, and conditions that belong next to the offer. Added five editing cases and refreshed the downloadable packs.
- Added guidance for progress reports and research editing, with six cases on reporting periods, evidence, quotations, and the scope of conclusions.
- Rewrote the public site copy, chatbot setup and sharing preview to make benefits, next steps and product limits clear.

## [0.6.1] - 2026-11-21

### Added

- A dark project landing page, a dedicated `/check` workspace, examples, user guide and project pages, repository stars from GitHub, self-hosted Vietnamese fonts, and responsive navigation. Design work uses UI/UX Pro Max and Impeccable.
- Six real paired Codex-subagent editing runs, with identical requests, verbatim outputs, raw records, source hashes and a publication drift check. These demonstrations are separate from the corpus and benchmark; no quality improvement is claimed.
- A blind A/B review pilot: `/review` behind `AB_REVIEW_ENABLED`, six frozen public cases, opaque assignments with a persisted A/B order, retry-safe durable votes, and a private CLI for summary, CSV and JSONL export. Votes stay anonymous web feedback with session keys, separate from verified independent review.

### Changed

- Refined Vietnamese editing guidance for shifts in perspective and subject in personal writing and visible completion cues in procedures. Added four contextual benchmark cases and rebuilt the downloadable writing packs.
- Refined the existing dark UI through an Impeccable audit: optional checker choices use a disclosure, onboarding reuses shared controls, commands remain readable on mobile, and standalone actions have larger targets. Corrected panel alignment, heading levels, short screen-reader announcements and Escape focus restoration.

### Fixed

- Preserve the original skill reference hashes when regenerating the published A/B comparisons.
- Bundle the Psycopg 3 binary driver required by current PostgreSQL configurations, retaining Psycopg 2 support. Regression tests cover explicit drivers and plain/legacy PostgreSQL URL schemes without opening database connections.
- The checker discards late results and errors when text or selected skills change. Results include all four finding filters and inline accessible pattern explanations.

## [0.6.0] - 2026-11-04

### Changed

- Added Vietnamese-source reading notes and contextual guidance for greeting/thank-you templates, content that lacks subject-specific detail, and punctuation roles, with original Vietnamese examples and regenerated downloads.
- Added source-attributed guidance on formulaic prose from 2026 research and writing discussions, with contextual counterexamples, rewrite-prompt integration, and 12 agent-authored benchmark cases. The 44-pattern linter remains unchanged; no authorship score or quality improvement is claimed.
- Added context-based guidance for explanations, definitions, disclaimers, and negations: keep what helps the current reader task, preserve meaningful conditions, and avoid turning every text into a tutorial. Applied it to web onboarding and separated user-facing task summaries from AI activation descriptions.
- Applied the repository's Vietnamese editing skills to web copy: plain, friendly instructions, consistent task labels, clearer review states, and a documented UI copy guide. Regenerated user downloads from the updated catalog.

### Added

- Added administrative, social-post and marketing profiles with attributed primary-source notes, focused references, API/web selection and 18 original contextual benchmark cases (124 total). Profiles preserve explicit style choices; independent human quality evaluation remains outstanding.

- A `/start` page for nontechnical users with platform-specific installation steps, task selection, copyable prompts, and clipboard fallback.
- Deterministic Claude/Gemini skill ZIPs, a ChatGPT plugin package prepared for submission, a self-contained Markdown guide, and a CI drift check. Releases attach user downloads separately from Python distributions; no public plugin listing is claimed.
- Independent writing-profile control in the rewrite API and web UI: preserve, clear prose, work communication, and technical documentation. Profiles keep explicit channel, register, pronouns, and editing depth.
- Focused Vietnamese profile references with original annotated examples and attributed Google, Mailchimp, and NN/g reading notes.
- Twenty-four agent-authored profile benchmark cases in 12 matched pairs, a native-speaker review protocol, and reports grouped by profile and system. No independent quality scores are claimed.
- A source-attributed style catalog, a same-topic learning protocol, and an actual four-variant subagent writing/editing pilot with qualitative AI review. Pilot artifacts remain outside the corpus and benchmark baseline.

## [0.5.0] - 2026-10-31

### Added

- Naturalness guidance on information flow, collocation, ellipsis, repetition, and pragmatic nuance, with attributed reading notes and separate chat/spoken-script guidance.
- Optional rewrite context and style profile, curated skill references, and structured output modes that keep review comments separate from replacement text.
- Thirty agent-authored long benchmark cases in 15 matched pairs; benchmark total is 70. No human-reviewed quality baseline is claimed.

### Changed

- Revised six corpus examples to avoid superficial synonym swaps, clarify permission to reduce hype, and request author review for unsupported promotional claims.
- Rewrite consumers must inspect `output_mode`: review comments and author decisions now return an empty `rewrite` plus `comments`. The web app handles all four modes.

### Fixed

- Updated Next.js and frontend test tooling to patched release lines, and refreshed vulnerable transitive dependencies while retaining the CI audit gate.
- The high/critical audit gate passes; moderate `minimatch` advisories remain in development lint tooling.

## [0.4.6] - 2026-09-18

### Fixed

- Trusted reverse-proxy headers only from an explicit IP/CIDR allowlist implemented without uvicorn private APIs, so `uvicorn>=0.30.0` still imports; `X-Forwarded-For` is walked right-to-left so intermediate proxies do not share client quota.
- Lint engine: curly quotes, four-backtick fences, and paragraph-scoped HUM-S01/S03 aggregation, including list items for HUM-S03.
- False positives on `vì vậy nên` advice (only flag when a full subject such as `công ty`/`dữ liệu`/`cuộc họp` is followed by a result predicate; unknown or verbal compounds stay clean), reduplication like “người người” and “từ từ”, email/filename/abbreviation spacing, `bạn` vs `người dùng`, previously defined acronyms, Markdown links, quoted URLs (ASCII and curly), URLs with parentheses or IPv6 brackets, Unicode spaces after URLs, and numbered-list markers.
- Rewrite panel no longer keeps text A’s suggestion after linting text B.
- Render CORS allowlist now includes the published Vercel origin.

### Changed

- Next.js 16.3.x (patched sharp/postcss); Gemini rewrite sends the full skill prompt and falls back to `gemini-2.5-flash-lite`.
- Catalog is 44 patterns and 40 benchmark cases, with more `no_change` fixtures.

## [0.4.5] - 2026-07-25

### Fixed

- Reduced false positives in VI-STY-T02 acronym detection by excluding Vietnamese emphasis words (NGAY, MUA, GIẢM...), common Vietnamese administrative abbreviations (UBND, CSGT, BHXH, CMND, CCCD...), additional tech terms (APP, APK, WIFI...), and text within quotation marks.
- Added context-aware heuristics to skip uppercase Vietnamese words with diacritics and uppercase clusters in CTA/advertising contexts.

### Changed

- Expanded VI-STY-T02 exclude_phrases from ~20 to ~130+ entries covering tech, business, administrative, and emphasis vocabulary.

## [0.4.4] - 2026-07-22

### Added

- Added an executable catalog contract covering all 43 rules, plus examples and benchmark cases for mismatched conjunctions, redundant result connectors, and dense administrative phrasing.
- Added focused regression coverage for sentence boundaries, protected content, aggregation modes, explained acronyms, and long excerpts.

### Changed

- Updated all four Vietnamese skills to `0.2.1` with concise guidance for the corrected rules while keeping YAML catalogs authoritative.
- Expanded the reviewed corpus to 103 examples and the benchmark set to 33 cases.

### Fixed

- Prevented sentence-scoped grammar and humanizer patterns from matching across sentence boundaries, and recognized the comma variant of “vì vậy, nên”.
- Suppressed acronym warnings at an explicit first-use definition and enforced the 100-character excerpt limit even for longer matches.

## [0.4.3] - 2026-07-22

### Added

- Added focused checks for mismatched correlative conjunctions, redundant “vì vậy nên”, and dense administrative verb stacking.
- Added occurrence details to lint findings so one aggregated finding can retain every matched location.

### Changed

- Aggregated count, density, and consistency signals into review-level findings instead of emitting one card per raw match.
- Centered excerpts on the matched text and made the web empty state accurately describe rule coverage.

### Fixed

- Prevented lowercase common nouns from triggering the capitalization rule and corrected consistency checks for pronouns, terminology, and percentage spacing.
- Prevented passive-voice matches from greedily spanning multiple clauses.

## [0.4.2] - 2026-07-22

### Added

- Added fail-closed capability controls for rewrite, contribution storage, and admin routes, with effective public capabilities exposed by the health endpoint.
- Added a native `doctor`/`setup`/`demo`/`check`/`smoke` workflow and expanded web integration CI across core and packaged resources.
- Added contributor conduct, ownership, and maintainer documentation for safe local setup and deployment.

### Changed

- Made root package metadata the runtime version authority and aligned backend dependency mirrors, OpenAPI, health, lint responses, and deployment configuration.
- Made the frontend capability-aware while retaining Vercel Analytics without adding custom events or text-derived telemetry.
- Made contribution and admin enablement explicit in the Render blueprint while keeping rewrite explicitly disabled.
- Upgraded the frontend to Next.js 16 and ESLint flat config, pinning patched transitive image/CSS processors to resolve production dependency advisories before release.

### Fixed

- Fixed the stale `0.2.0` production dependency pin and added a release-consistency gate.
- Ensured disabled write routes return stable `503` responses before body parsing, provider calls, authentication, or database access.
- Prevented provider exception details from leaking to rewrite clients and made admin-key comparison Unicode-safe and constant-time.

## [0.4.1] - 2026-07-22

### Added

- Added `npx skills add` installation support and updated public documentation in `README.md` and `README.vi.md`.
- Added local agent skill installation artifacts (`.agents/`, `.claude/`, `agent/`, `skills-lock.json`) to `.gitignore`.

### Fixed

- Handled pre-existing GitHub Releases gracefully in Release CI workflow using `gh release upload --clobber`.

## [0.4.0] - 2026-07-22

### Added

- Redesigned the entire Web UI (Next.js Frontend) following Anti-Slop (`taste-skill`) and Design System (`ui-ux-pro-max-skill`) principles.
- Integrated modern Google Fonts: `Plus Jakarta Sans` (sans-serif) and `JetBrains Mono` (monospace).
- Added real-time character/word counter, quick text clear button, and sample text loader.
- Interactive Skill Selector Cards and visual finding list with severity badges, monospace tags, and rewrite suggestions.
- Pattern detail modal with backdrop blur (`backdrop-blur-sm`).
- Standardized all UI microcopy according to `vietnamese-writing-skills` guidelines for clear, natural Vietnamese.

### Fixed

- Explicitly pass repository context to GitHub Release workflow steps when checkout is disabled.

### Changed

- Refactored public documentation for direct and natural phrasing.

## [0.3.1] - 2026-07-22

### Added

- Integrated Vercel Analytics (`@vercel/analytics`) for web app visitor tracking.
- Updated PyPI release workflow with `skip-existing: true` to prevent HTTP 400 errors when files exist on PyPI.

## [0.3.0] - 2026-07-22

### Added

- Web Application "Vietnamese Writing Skills" (`web/`): includes FastAPI Backend and Next.js Frontend.
- Integrated Gemini AI (`gemini-2.5-flash`) for experimental natural rewrites and fact preservation.
- Staging database (PostgreSQL / Neon) to record community contribution cases.
- Comprehensive SEO optimization: OpenGraph banner, Twitter card, Favicon, JSON-LD Schema, and Canonical metadata.
- Contributor acknowledgment: **Lê Ngọc Phương Thư** (`lengocphuongthuct2006@gmail.com`) — Ideated and proposed the Web App version.

## [0.2.0] - 2026-07-21

### Added

- JSON Schema and validator for 100 agent-audited preservation examples, including output mode, gold rewrite/classification, and review provenance.
- Finding taxonomy, scope, and aggregation for all 40 patterns.
- Pattern example modes and generated docs displaying the mode of each good example.
- Expected output mode, manual review schema, blocker rate, multi-reviewer summary, and unreviewed count for benchmarks.
- `vietnamese_writing_skills` package, six console commands, and wheel resources.
- Bilingual English–Vietnamese documentation for README and contribution guides.
- VietQR donation support section in both READMEs.
- Tag-triggered release workflow with shared artifacts, GitHub Release, and PyPI Trusted Publishing via OIDC.
- Vulnerability reporting policy and Dependabot configuration for Python and GitHub Actions.
- Python 3.11–3.14 CI matrix, Twine artifact checking, and smoke tests for all six console commands.

### Changed

- Completed semantic preservation audit; removed hidden context and avoided unverified subject, scope, or year assumptions.
- Linter outputs error, warning, preference, and heuristic with confidence, scope, and summary by type.
- `scripts/` converted to legacy wrappers; importable logic moved to `src/`.
- README updated with canonical repository URL explaining repository, product, distribution, and import names.
- Generated docs display full taxonomy, strategy, exceptions, and false-positive risk.
- Added package metadata, project URLs, and Python 3.11–3.14 classifiers.
- Moved unfinished 0.2 roadmap items to 0.2.x / Post-0.2 series.

## [0.1.0] - 2026-07-20

Initial MVP ready for public review.
