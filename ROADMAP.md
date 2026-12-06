# Roadmap

Updated: 2026-12-06. The latest tagged product release is **0.11.0**. Further work on `main` is listed under `[Unreleased]` in the [changelog](CHANGELOG.md); a web deployment does not create a new release.

## Available today

- Release 0.11.0 includes four Vietnamese writing skills, 63 linter patterns, 103 corpus examples, and **211 benchmark cases** (adding 12 Vietnamese forum/blog/social AI slop cases `BENCH-HUM-153..164`, alongside 10 commentary/essay/review cases, 10 social/support/regional dialect cases, 10 v0.8.x naturalness cases, 8 restraint cases, 10 spoken/banter/satire cases, and 12 voice-sample/linguistic cases), plus `.pre-commit-hooks.yaml`, composite GitHub Action (`action.yml`), and `.claude-plugin/` marketplace manifests. The six writing profiles are clear prose, work communication, technical documentation, administrative writing, social posts, and marketing, alongside the default preservation mode. Channel, register, pronouns, editing depth, protected terms, and optional `voice_sample` remain independent choices.
- The rule-based checker and CLI (`viet-writing-lint`) support `.viet-writing.yml` project style guide and glossary configuration (with `--config` / `--no-config`), alongside two-phase optional AI rewrite with multi-skill selection (`humanizer-vi`, `translationese-cleaner-vi`, `grammar-checker-vi`, `style-guide-vi`), selective context loading, `protected_terms` and token-preservation audits, `voice_sample` anchoring, inline word-level diff, and apply-to-editor loop on `/check`, plus `/start` onboarding with Wave A/B scenario presets and compact downloadable Claude/Gemini packs. Stripped blind human evaluation packets for Wave A and Wave B (`BENCH-HUM-133..152`) are ready in `docs/research/2026-12-04-human-review-packets/`.
- The web application uses a dark technical UI (`/` centered hero, interactive `SkillShowcase`, `/check` workspace, examples, guide/about pages, capability-aware contributions, 10 genuine paired AI demonstrations across two recorded batches, and the capability-gated `/review` blind A/B review pilot `public-pilot-2026-12-04` with `AB_REVIEW_ENABLED=false` by default in source; enabled explicitly in deployed environments). Votes remain anonymous web feedback with session keys, not verified reviewer identities.
- Corpus review is agent-based. There is no independently human-reviewed quality baseline. The 10 published AI pairs illustrate behavior; they are not a quality score.

## Next

- Run independent native-speaker evaluation across the six existing profiles using the [review protocol](benchmarks/profile-review.md). Keep anonymous web feedback distinct from a study with independently identified reviewers, and retain disagreements and ties. The blind A/B review pilot is the anonymous collection path; it still needs cases withheld from publication before it can support a real preference claim.
- Run the [same-topic learning loop](docs/style-learning-loop.md) on held-out topics. Keep the four-variant [agent pilot](docs/research/2026-11-03-same-topic-pilot.md) separate from benchmark results; use observed failures to improve the existing profile guidance.
- Keep expanding `no_change` cases for rules that still over-trigger, together with true positives for the same rules.
- Calibrate thresholds on licensed, verified corpus data.
- Complete live account import checks, trials with 5–10 nontechnical users and the remaining plugin-submission work described in the distribution guide.

## Later

- Add domain glossaries and independently reviewed multi-paragraph fixtures.
- Add multi-model and human-annotator baseline benchmarks.
- Report precision by pattern, domain and register once reviewed data supports those estimates.
- Evaluate opt-in cheerful/humorous tones, spontaneous speech, bilingual text and subtitles. Existing chat and spoken-script guidance remains experimental; administrative, social and marketing profiles already exist.

## 1.0

- Stabilize data schemas and versioning policy.
- Publish inter-annotator evaluated benchmarks.
- Provide integration docs for diverse agent clients.

*The roadmap explicitly excludes features designed for evading AI detectors.*
