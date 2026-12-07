# Project instructions

## Terminal

Run routine terminal commands in Ubuntu on WSL2 with Bash. On Windows, use PowerShell only as the launcher for `wsl.exe --distribution Ubuntu --cd <Linux-path> --exec bash -lc '<command>'`. Keep filesystem operations in that Bash session. Use native Windows tooling only for a Windows-specific operation and explain why.

## Frontend work

- When present locally, read `.agents/skills/impeccable/SKILL.md`, `PRODUCT.md`, `DESIGN.md`, and the relevant `.impeccable/surfaces/` brief for design, layout, UI copy and frontend changes (these design/tooling files are gitignored locally to keep the public repo clean). The v2 design follows the monochrome dark pattern from `shadcn-ui/ui` (`v4`: zinc/neutral dark ground `#09090b`, `border-grid` structural rails, composable `data-slot` primitives in `web/frontend/components/ui/`), paired with accessible DPUB-ARIA enterprise footnotes (`FootnoteRef` / `FootnoteList`) for secondary disclaimers and provenance notes.
- Keep established English UI and product terms (`FAQ`, `prompt`, `plugin`, `skill`, `CLI`, `demo`, etc.) in English when they read cleaner and more natural than forced Vietnamese translations.
- Preserve genuine comparison outputs in `web/frontend/content/comparisons.json`; update them only through their exporter and recorded source files.
- Keep optional features gated by backend capabilities. Text edits and changed checks must invalidate old results.
- Run `pnpm run format` after editing UI source. Before shipping, run `pnpm run lint`, `pnpm test` and `pnpm run build` from `web/frontend`. Lint includes formatting and the pinned Impeccable detector.
- Local agent tooling lives under `.agents/skills` (gitignored); the four user-facing Vietnamese writing skills remain tracked under `skills/`.
