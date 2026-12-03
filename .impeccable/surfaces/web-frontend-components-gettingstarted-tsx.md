---
version: 3
slug: "web-frontend-components-gettingstarted-tsx"
primary_target: "web/frontend/components/GettingStarted.tsx"
related_targets: ["web/frontend/app/start/page.tsx","web/frontend/components/GettingStarted.module.css","web/frontend/components/InstallCommand.tsx"]
---

# Chatbot onboarding layout

Mode: Operate. Scope: platform/task/scenario selection, skill downloads, prompt bed, and CLI band.

## Direction contract

THESIS: Separate choosing a platform, writing skill, and scenario context on a sticky dark rail from copying the recessed prompt bed, setup steps, and bottom CLI agent bar.

OWN-WORLD: Surface-1 selection rail (`#0f1011`) with Linear lavender-blue (`#5e6ad2`) active platform controls alongside `#090a0c` recessed prompt textarea, `#4ade80` copy confirmations, `8px`/`12px` radii, and 44px touch targets.

STORY: Pick a chatbot, choose a writing task and optional spoken/banter/satire scenario, download the compact ZIP package or open the platform, copy the ready-to-paste Vietnamese prompt, or copy the per-skill `npx skills` CLI command below.

FIRST VIEWPORT: Concise header introduces the sticky selection rail beside the setup column on desktop; mobile stacks choices before instructions and prompt in clean DOM order.

FORM: Linear sidebar + configuration bed harmonized with the v3 Design System, retaining exact real platform links, byte sizes and advanced references disclosure.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
