# AZZAR AI product pages

Branch design, from master 821a1ab. Folder azzar-ai-design, isolated. Nothing here touches apps, src, packages, or master.

Source of truth: PRD azzar_PRD_0_be3m.pdf, version 1.0, 40 pages. Section 12.1 lists 7 pages. Read GATES.md first. It records the PRD extraction per page, every conflict with the Pearl layouts, the preview, and the repo workbench UI, and the acceptance gates.

## Pages

Open index.html, then the 7 pages, plus the Arabic page.

1. pages/01-signup.html, Sign-up and sign-in, PRD 12.1, FR1
2. pages/02-task-list.html, Task list, PRD 12.1, FR5, FR14
3. pages/03-new-task.html, New Task, PRD 12.1, FR4, FR7
4. pages/04-task-detail.html, Task detail, PRD 12.1, FR5, FR6, FR11, FR12
5. pages/05-spend-limits.html, Spend limits, PRD 12.1, FR15
6. pages/06-members.html, Members and roles, PRD 12.1, FR2
7. pages/07-settings.html, Settings, PRD 12.1, NFR11
8. pages/ar-task-list.html, Task list in Arabic, RTL, PRD NFR11
9. pages/ar-signup.html, Sign-up and sign-in in Arabic, RTL, PRD NFR11
10. pages/ar-new-task.html, New Task in Arabic, RTL, PRD NFR11
11. pages/ar-task-detail.html, Task detail in Arabic, RTL, PRD NFR11
12. pages/ar-spend-limits.html, Spend limits in Arabic, RTL, PRD NFR11
13. pages/ar-members.html, Members and roles in Arabic, RTL, PRD NFR11
14. pages/ar-settings.html, Settings in Arabic, RTL, PRD NFR11

## Rules that hold on every page

All numbers are sample data only, labelled sample. No claim in the PRD marked Not yet validated is presented as a fact. No model is named. No price is set. No social integration, no publishing from AZZAR, no Marketplace action. The user publishes manually, outside AZZAR. User approval comes before any publishing, system action or sensitive action. Status is plain coloured text, never a pill. No green accent. No em or en dashes. No line under any title.

## Files

GATES.md, plan, PRD extraction, conflicts, gates. tokens.json, single token source, design system 1.0.0. brand.json, source for css/brand.css. css/design-system.css, Pearl core, unchanged. css/brand.css, css/azzar-status.css, css/azzar-edge.css, css/azzar-fixes.css, AZZAR layers. ds.js, Pearl behaviour, theme toggle, toast, tool cards. logo/azzar-badge.svg, K3 badge, solid blue #3F86E6, mark white #F6F5F1.

## Fonts

Inter and Cairo woff2 files are binary and cannot go through the GitHub MCP snapshot push, which accepts UTF-8 text only. They stay in the local design system pack at ~/workspace/azzar-ai-design/azzar-ai-design-system/fonts/. Pages in this folder use the Inter and Cairo font stack with a system fallback, so they render correctly in the repo copy and with the self hosted fonts when the woff2 files are added by a binary capable upload.

## What is not here

The repo workbench UI is not rebuilt and not replaced. The agent is not built here. The Arabic file and structure QA across all 7 pages is done, see GATES.md, Arabic QA 2026-11-29. Human fluent reviewer sign off, brandbook, Azzar Studio identity, glow decision, JetBrains Mono self hosting, and the lint-tokens crash are open, see GATES.md.
