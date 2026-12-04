# Paired AI Editing Comparisons — Wave A & B (2026-12-04)

Four genuine paired outputs comparing two isolated `research` subagent runs on four original fictional Vietnamese drafts covering Wave A (`commentary-review`, `essay-opinion`) and Wave B (`support-turn`, `regional-social`).

## Protocol and Limits

- Recorded at commit `7cd6cb87a066ed9ef1ec6bf00d4c6a4dafabcb5a` on 2026-12-04.
- Subagent 1 (`baseline.json`) received only the four `briefs.json` requests and drafts, with instructions not to open any repository files.
- Subagent 2 (`with-skills.json`) read `skills/humanizer-vi/SKILL.md` and the 10 reference files listed in `references_read` (exact SHA-256 digests archived in `reference-hashes.json`) before editing the same four drafts.
- Both subagents ran in the Antigravity environment with `Model="inherit"` (exact upstream model version and fixed seed are not exposed by the host runtime).
- All outputs are published verbatim with zero post-editing. They are qualitative demonstrations of behavior on fictional drafts rather than an independent human preference score.
