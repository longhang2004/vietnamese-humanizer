# Paired AI Editing Comparisons — Wave C Social AI Slop (2026-12-06)

Two genuine paired outputs comparing two isolated `research` subagent runs on two original fictional Vietnamese social-media drafts covering Wave C (`linkedin-career-slop`, `threads-healing-slop`).

## Protocol and Limits

- Recorded at commit `ae2fa17e3213f586714dd483d04387a627684fda` on 2026-12-06.
- Subagent 1 (`baseline.json`) received only the two `briefs.json` requests and drafts, with instructions not to open any repository files.
- Subagent 2 (`with-skills.json`) read `skills/humanizer-vi/SKILL.md` and the 7 reference files listed in `references_read` (exact SHA-256 digests archived in `reference-hashes.json`) before editing the same two drafts.
- Both subagents ran in the Antigravity environment with `Model="inherit"` (exact upstream model version and fixed seed are not exposed by the host runtime).
- All outputs are published verbatim with zero post-editing. They are qualitative demonstrations of behavior on fictional drafts rather than an independent human preference score.
