---
version: 3
slug: "web-frontend-app-review-page-tsx"
primary_target: "web/frontend/app/review/page.tsx"
related_targets: ["web/frontend/components/ABReview.tsx","web/frontend/components/ABReview.module.css","web/frontend/app/examples/page.tsx"]
---

# Blind A/B review

Mode: Operate. Fixed supplied cases, hidden condition labels, durable database votes and private export.

## Direction contract

THESIS: Make one considered reading and one unbiased database-persisted vote the entire task.

OWN-WORLD: Linear obsidian container (`#010102` / `#0f1011`) enclosing strictly identical `#141516` Output A and Output B panels separated by `1px solid #23252a` hairlines, lavender-blue submit CTA (`#5e6ad2`), `:has(:checked)` radio/checkbox states and 44px targets. Output A and Output B keep strictly identical visual weight.

STORY: Read source draft and request, compare blind specimen panes A and B neutrally (with a narrow-viewport toggle between Cả hai, Bản A, and Bản B that preserves DOM order and visual parity), pick A/B/Hòa/Bỏ qua, review optional relative-advantage reason hints (shown only when choosing A or B), submit safely with retry support, and load next case.

FIRST VIEWPORT: Route heading and honest progress disclosure sit cleanly above source header and equal A/B specimen panes. Mobile keeps DOM order (source, A, B, ballot).

FORM: Neutral Linear dark comparison frame harmonized with the v3 Design System, preserving blind fairness and plain-text safety.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
