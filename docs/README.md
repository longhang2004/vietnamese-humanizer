# Documentation

[Tiếng Việt](../README.vi.md) | [English project overview](../README.md)

The public project overview and contribution guide are available in English and Vietnamese. The specialist documents below use Vietnamese as their canonical language because they cover Vietnamese linguistic judgments, examples, and evaluation constraints.

## Architecture and evaluation

- [Architecture](architecture.md): package layout, rewrite pipeline, data flow, and CLI boundaries.
- [Evaluation methodology](evaluation-methodology.md): corpus review and benchmark methodology.
- [Limitations](limitations.md): known technical and representational limits.
- [Research notes](research-notes.md): sources, comparisons, and attribution.
- [Attributed reading notes](sources.md): Vietnamese and international sources, scope boundaries, and editorial attribution.
- [Style learning loop](style-learning-loop.md): same-topic reading, writing, editing, and evaluation.
- [Style catalog](style-catalog.md): proposed writing tasks, tones, source notes, and research gaps.

## Guides and maintenance

- [Maintainer guide](maintainer-guide.md): local dev commands, capability gates, contribution review, and quality checks.
- [CLI configuration guide](cli-config.md): `.viet-writing.yml` project style guide, glossary, protected terms, and CLI flags.
- [User distribution](user-distribution.md): onboarding, platform downloads, generated assets, and release packaging.
- [Web copy guide](web-copy-guide.md): Vietnamese UI voice, task names, examples, and preservation checks using the repository's own skills.
- [Pattern authoring guide](pattern-authoring-guide.md): requirements for adding or changing patterns.
- [Generated pattern catalog](generated-patterns.md): the current generated catalog (57 patterns).
- [Maintenance agent prompt](maintenance-agent-prompt.md): repository maintenance guidance for coding agents.

## Research and empirical runs

- [Same-topic pilot](research/2026-11-03-same-topic-pilot.md): actual agent drafts, edits, and qualitative AI review.
- [Formulaic-prose research](research/2026-11-04-formulaic-prose.md): recent research, newsletters, Reddit discussions, X access limits, and contextual editing decisions.
- [Vietnamese writing discussions](research/2026-11-04-vietnamese-writing-discussions.md): Vietnamese articles, writing blogs, VOZ/Tinh tế discussions, and local editorial examples.
- [Administrative, social and marketing profiles](research/2026-11-04-administrative-social-marketing.md): primary sources, editorial boundaries, and the three profiles added for v0.6.0.
- [Web comparison runs](research/2026-11-04-web-comparisons/README.md): raw paired AI generations, shared briefs, limitations, and verbatim publication.
- [Vietnamese voice notes](research/2026-11-21-vietnamese-voice.md): perspective shifts, topic-comment flow, and visible completion cues.
- [Marketing voice notes](research/2026-11-22-marketing-voice.md): register flexibility, meaningful negation, and proximity of offer conditions.
- [Report and research notes](research/2026-11-22-report-and-research.md): reporting periods, interview quotes, and scope of conclusions.
- [Spoken dialogue, humor and satire notes](research/2026-11-23-spoken-humor-satire.md): film dialogue, vlog, explainer scripts, social self-deprecation, and *Số đỏ*-inspired satirical techniques.
- [Commentary, personal essay and review notes](research/2026-12-04-commentary-essay-review.md): opinion journalism (*Góc nhìn*, *Tia Sáng*), personal essays/blogs, and candid product/book/film reviews.
- [Everyday social, support dialogue and regional dialect notes](research/2026-12-04-social-support-regional.md): short social posts, direct customer-support turns, and North–Central–South modal particle preservation.
- [Wave A/B paired comparisons](research/2026-12-04-wave-ab-comparisons/README.md): four recorded paired subagent runs for review, commentary, CSKH chat turns, and regional social tone preservation.
- [Wave A/B blind human review packets](research/2026-12-04-human-review-packets/README.md): stripped 20-case packets (`BENCH-HUM-133..152`) ready for native-speaker evaluation.

If an English summary differs from a Vietnamese specialist document, follow the Vietnamese specialist document and the validated schemas for linguistic behavior.
