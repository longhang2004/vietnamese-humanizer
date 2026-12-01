---
name: Vietnamese Writing Skills
description: Linear-inspired dark software-craft interface for reviewing and editing Vietnamese with context.
colors:
  background: "#010102"
  surface: "#0f1011"
  surface-raised: "#141516"
  surface-3: "#18191a"
  surface-4: "#191a1b"
  surface-inset: "#090a0c"
  border: "#23252a"
  control-border: "#34343a"
  border-hover: "#3e3e44"
  foreground: "#f7f8f8"
  ink-muted: "#d0d6e0"
  muted: "#8a8f98"
  accent: "#5e6ad2"
  accent-hover: "#515dc4"
  accent-ink: "#ffffff"
  accent-text: "#828fff"
  accent-text-hover: "#a5afff"
  inverse-surface: "#f7f8f8"
  inverse-ink: "#010102"
  success: "#27a644"
  success-text: "#4ade80"
  danger: "#f87171"
  danger-text: "#fca5a5"
  warning: "#f0c265"
typography:
  display:
    fontFamily: "Be Vietnam Pro, Segoe UI, sans-serif"
    fontSize: "clamp(42px, 5.2vw, 68px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Be Vietnam Pro, Segoe UI, sans-serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.03em"
  workspace-heading:
    fontFamily: "Be Vietnam Pro, Segoe UI, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Be Vietnam Pro, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  reading:
    fontFamily: "Be Vietnam Pro, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.85
  label:
    fontFamily: "Be Vietnam Pro, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.3
  command:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  field: "8px"
  button: "8px"
  panel: "12px"
  showcase: "16px"
  pill: "9999px"
spacing:
  inline-gap: "12px"
  field-block: "10px"
  control-inline: "18px"
  panel-padding: "24px"
  desktop-gutter: "32px"
  mobile-gutter: "18px"
  reading-gap: "56px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "10px 18px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "10px 18px"
  field:
    backgroundColor: "{colors.surface-inset}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.field}"
    padding: "10px 13px"
  surface-panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
---

# Design System: Vietnamese Writing Skills (v3 — Linear Obsidian Craft)

## Overview

On 02 December 2026 the website was refactored around the dark software-craft design system documented in [Linear's `DESIGN.md`](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/linear.app/DESIGN.md) and adapted for full Vietnamese diacritic legibility.

The interface uses a deep near-black canvas (`#010102`) layered through a four-step dark surface ladder (`#0f1011` → `#141516` → `#18191a` → `#191a1b`) with crisp `1px` tonal hairlines (`#23252a` / `#34343a` / `#3e3e44`), zero decorative drop shadows, and a single chromatic accent in Linear Lavender-Blue (`#5e6ad2` for primary controls and focus rings; `#828fff` for accessible dark-ground text links and technical tokens).

**Key Characteristics:**

- **Four-step dark luminance ladder:** elevation is communicated through surface brightness and `1px` hairline rules instead of drop shadows or light/dark card collisions.
- **Sticky translucent header & wide hero showcase:** blurred obsidian header (`backdrop-filter: blur(16px)`), authoritative hero paired with a direct copy-ready `npx skills` CLI bar, and a full-width framed `ComparisonExplorer` window (`16px` radius).
- **2×2 connected hairline capabilities grid:** seamless `1px`-gapped skill matrix lifting from `#0f1011` to `#141516` on hover.
- **Accessible dark-mode contrast:** body ink `#f7f8f8` / `#d0d6e0`, metadata `#8a8f98` (>= 5:1 on surfaces), `#ffffff` on `#5e6ad2` buttons (5.22:1), `#828fff` text links (> 6.5:1), semantic green (`#27a644` / `#4ade80`) and soft red (`#f87171` / `#fca5a5`) reserved strictly for copy confirmation, inline diff changes, and error states.
- **Respectful motion:** opt-in `@view-transition { navigation: auto; }` inside `@media (prefers-reduced-motion: no-preference)`, keeping essential non-motion color/border feedback intact for reduced-motion users.

## Colors

Canonical tokens live in `web/frontend/app/globals.css`.

### Canvas & Surface Ladder

- **Canvas (`--background`):** `#010102` page frame, top bar backdrop, and footer.
- **Surface 1 (`--surface`):** `#0f1011` comparison baseline, capability cells, workbench drafting bed, selection rail, and guide note panels.
- **Surface 2 (`--surface-raised`):** `#141516` skill-guided output pane, inspector column, blind A/B Output A & B sheets, and secondary buttons.
- **Surface 3 & 4 (`--surface-3`, `--surface-4`):** `#18191a` toolbars, skeleton lines, and `#191a1b` hover states.
- **Inset Bed (`--surface-inset`):** `#090a0c` textarea beds, CLI command bar, code excerpts, and provenance bars.
- **Hairlines (`--border`, `--control-border`, `--border-hover`):** `#23252a`, `#34343a`, and `#3e3e44`.

### Ink & Semantic Accents

- **Primary & Reading Ink (`--foreground`, `--ink-muted`, `--muted`):** `#f7f8f8`, `#d0d6e0`, and `#8a8f98`.
- **Linear Lavender-Blue (`--accent`, `--accent-hover`, `--accent-text`):** `#5e6ad2`, `#515dc4`, and `#828fff` (`#a5afff` hover).
- **Semantic Status:** `#27a644` / `#4ade80` for copy success and diff additions; `#f87171` / `#fca5a5` for errors and diff deletions; `#f0c265` for character/limit warnings.

**The Evidence Rule.** On `/examples` and `/`, surface step (`#0f1011` vs `#141516`) plus heading accent separates the baseline run from the skill-loaded run without inventing quality scores. On `/review`, both blind outputs (`a` and `b`) share the exact same `#141516` panel treatment so visual weight remains strictly unbiased.

## Typography

- **Display and Body Font:** self-hosted Be Vietnam Pro (400, 600, 700) preserving Vietnamese tone marks cleanly across sizes.
- **Monospace Font:** self-hosted JetBrains Mono (`13px`) restricted strictly to CLI commands, skill IDs, pattern codes, span locations, and numeric counts.
- **Scale & Measure:** hero display `clamp(42px, 5.2vw, 68px)` (`fontWeight: 600`, `-0.035em`); route headings `40px`; workspace headings `2rem`; reading prose `16px` within `73ch` at `1.85` line height.

## Layout & Breakpoints

- Shared container width: `1200px` with `32px` desktop gutters (`18px` at and below `600px`).
- **Home (`/`):** hero title + actions alongside the copyable `npx skills` CLI install card (`7fr / 5fr`), followed by the full-width `16px`-radius `ComparisonExplorer` window, the 2×2 connected hairline `.capability-list`, asymmetric 6/6 launch paths, and crisp hairline FAQ.
- **Workbench (`/check` & `/contribute`):** `#0f1011` left drafting column paired with `#141516` inspector findings column and inline diff `RewritePanel` below.
- **Onboarding (`/start`):** sticky `#0f1011` selection rail beside setup instructions, `#090a0c` copyable prompt bed, and bottom CLI install band.
- **Blind Review (`/review`) & Reading (`/examples`, `/guide`, `/about`):** dark obsidian framing with `73ch` measure and identical `#141516` A/B specimen panes.

Design references: [VoltAgent/awesome-design-md — Linear](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/linear.app/DESIGN.md), [GoogleChrome/modern-web-guidance](https://github.com/googlechrome/modern-web-guidance), [Impeccable 4.8.0](https://github.com/pbakaus/impeccable/tree/c8891a9ae865d6ee311836ae5199bfce0fe115b1). See [PRODUCT.md](PRODUCT.md) and [.impeccable/surfaces/](.impeccable/surfaces/).
