# AZZAR AI product pages, acceptance gates

Branch: design, from master 821a1ab. Folder: azzar-ai-design, isolated. Nothing in this folder touches apps, src, packages, or master.

Source of truth: PRD azzar_PRD_0_be3m.pdf, version 1.0, Draft for management review, owner Hazem Elerefy, 40 pages. Read in full 2026-11-29. Section 12.1 lists 7 pages. Layout is not designed in the PRD, so structure here is built from the requirements that describe each page, not from any template.

Tools, fixed, not redesigned: design system 1.0.0 on Obsidian Pearl 1.6.1, tokens.json is the single token source, fonts Inter and Cairo, status colours dark success #06FF02 warning #FFA600, light success #038001 warning #8C5B00, danger and info GitHub Primer, no green accent, edge static full perimeter, send button fixed circle, no coloured left border bar, logo K3 badge solid blue #3F86E6 with mark knocked out white #F6F5F1, wordmark AZZAR, no trailing dot.

Standing rules for this folder: no em or en dashes in any file. No green accent. Never draw a line under any title or sentence. Status is plain coloured text, never a pill, never a chip plus bullet plus label. No social integrations, no publishing from AZZAR, no Marketplace, no model named, no price, no proven claim. All money numbers are sample data only, labelled sample. User approval comes before any publishing, system action or sensitive action. The user publishes manually, outside AZZAR.

## How to read the gates

Each gate is CHECK plus EXPECT. CHECK is the action. EXPECT is what must be true. A gate is met only with fresh evidence from the pushed files on branch design, read back from GitHub, not from a local file and not from a builder claim.

## Per page, what the PRD says

### Page 1, Sign-up and sign-in. PRD 12.1, FR1, FR2, FR3, NFR1 open, Q13 open, 1.4, 3.1, 6.2

Features and content taken from the PRD: company account and individual account, both paid, plan details open. Registration in Egypt. Outside Egypt, registration requires an invitation code, without one the visitor joins a waitlist. Registering does not by itself give access. Pilot admission is open. Sign-in design is open, so the sign-in part is shown as open, not invented. Roles assigned to people are Owner, Admin per unit, End user, Individual user. Task owner and Approver are labels, not roles to grant. Account data isolation: a user only reaches data of their own account. No social integrations and no publishing permissions in the MVP.

Fields: account type choice (company or individual), name, email, Egypt or outside Egypt, invitation code field for outside Egypt, waitlist choice for outside Egypt without a code, pilot admission notice, sign-in section marked open.

States: success, validation error, empty, loading. Confirmation before a sensitive action. Role based navigation hides what the user cannot use.

### Page 2, Task list. PRD 12.1, FR5, FR14, FR15, FR2, 3.2 lifecycle, 11.3, 12.3, 12.4, US4

Features and content taken from the PRD: see all Tasks and their status, cost per Task, in-app notices, new Task. All account roles. Status lifecycle, proposed: Created, In progress, Waiting for input, Waiting for approval, Delivered, Accepted, Declined, Stopped, with the allowed next status for each. Cost per Task and spend against the limit visible when a Task is opened. Notices appear inside AZZAR only: a Task is ready, or a Task is paused and needs an answer. Email and messaging notices come after the MVP. Role based navigation. Loading, empty, success, validation and error states.

Fields: Task title, status, cost, scope summary, in-app notice, filter by PRD status, New Task action.

### Page 3, New Task. PRD 12.1, FR4, FR7, FR8, FR9, FR10, FR11, FR12, 4.2, 6.2, WF1 steps 1 and 2, WF2

Features and content taken from the PRD: submit a brief and brand files, create a scoped Task. Before any operation, check Task scope, user permissions and spend limit. If required input is missing, ask the user for it. Skill check: AZZAR works out the skills the Task needs and compares them with the skills the account has. In a company account, route to the Marketing agent. In an individual account, AZZAR executes directly, research and content drafting, no publishing, no actions on connected external systems. Out of specialty in a company account: decline with a clear explanation. Missing skill: say plainly what is missing. No add or request skill window in the MVP, that comes with the Marketplace after the MVP. Language choice for written content: Egyptian Arabic, Modern Standard Arabic, English. Unsupported dialect or language: explain it is not supported and offer the nearest supported option, no silent substitution. No model named, model selection is open in AI1 and Q1.

Fields: brief, brand files upload, language choice, account context (company or individual), scope summary, spend limit check note, submit.

### Page 4, Task detail. PRD 12.1, FR5, FR6, FR11, FR12, FR13, FR14, FR16, 8.1, 8.2, 10.1 S4, 12.3, WF1 steps 3 to 10, US2, US3, US4

Features and content taken from the PRD: status, cost, research with citations, plan, calendar, drafts, AI notice, pause and answer. Task record keeps scope, status, cost, and where applicable research, plan, calendar and drafts. Drafts are editable by the user. Research is public sources only, with citations. If no relevant sources, say so and ask the user. Plan, calendar and post drafts in the requested language. Each draft is labelled AI-generated inside AZZAR. Short notice: research and drafts are AI-generated and may contain errors, review before use or publication. Pause and ask: when input is missing or the agent cannot continue with confidence, pause the Task, keep the work so far, ask the user, stay paused until the user answers, pausing gives no agent authority to act. Approval: approve or reject a gated action with a reason, see what will happen before deciding. In the MVP, nothing publishes and no action runs on a connected external system, even if the user asks. The user publishes manually, outside AZZAR. Cost, approvals and outcome go to the audit log. Model and prompt version are recorded on every AI output, but the model is not selected, so the page names no model. Execution and coordination steps are visible on the Task.

Fields: Task title, status, cost so far, spend limit progress, scope, skill check result, research sources with citations, plan, calendar, drafts editable, AI notice, pause and answer box, approval section, manual publish instruction, audit log line.

### Page 5, Spend limits. PRD 12.1, FR15, FR14, FR2, FR16, 8.7 open, Q16 open, WF1 step 6, WF2 step 3, US4, US6

Features and content taken from the PRD: set and view limits within the person's authority. Roles: Owner, Admin, Individual user. Before each step that adds cost, check the limit. If the step would pass it, pause the Task, keep the work, show the cost so far, and ask for a decision. The step does not run until a person with the authority raises the limit. A user cannot override an Admin limit, and an Admin cannot override a higher limit set by the Owner. In an individual account the user decides. Variable cost: bound or reserve the cost before the call, or refuse the call if the limit cannot be enforced. Cost per Task is shown to the Task owner. Amounts, how cost is estimated and how limits are enforced are open in Q16. The AI cost budget table in 8.7 is blank. So every amount on this page is sample data only, labelled sample.

Fields: current limit, used so far, cost per Task, paused Tasks waiting for a limit raise, who can raise, raise request, authority hierarchy.

### Page 6, Members and roles. PRD 12.1, FR2, FR3, 3.1, WF3, WF4, US5, US6, US7

Features and content taken from the PRD: manage people in a company account: members, roles, units. Roles: Owner, Admin per unit, End user, Individual user. Owner creates the company workspace and units and appoints and removes Admins. Admin of a unit invites members, sets their roles, uploads brand files, sets the agent allowed tools, approval rules and spend limits, enables the agent for the unit members. Changes are logged. Admin does not exceed or override a limit set by the Owner. A user does not exceed a limit set by their Admin. Admin reviews Tasks of their own unit that are paused, declined or flagged, and sees only records they are authorised to access. Admin disables a tool and the agent can no longer call it. Task owner and Approver are labels, not roles to grant, and they add no permissions. Account data isolation applies.

Fields: member name, unit, role, invite action, role change with confirmation, units list, agent tools allowed per unit, audit log of changes.

### Page 7, Settings. PRD 12.1, NFR11, FR2, 12.4

Features and content taken from the PRD: choose the interface language, Arabic or English, Arabic right to left. Everyone role. That is the whole PRD scope for this page. Billing and prices are open in Q2. Sign-in, session and account recovery design are open in NFR1 and Q13. Email and messaging notices come after the MVP. Accessibility standard is open in Q14. So this page has no profile editing, no notifications settings, no security settings, no billing. Theme toggle is a design system tool, labelled as such, not a PRD requirement.

Fields: interface language selector, Arabic RTL note, account type display read only, theme toggle as a system tool.

### Arabic page. PRD NFR11, 12.1, 12.4, FR5, FR14

A full Arabic RTL Task list page, dir rtl, lang ar, Cairo for Arabic, Inter for Latin, technical terms stay in English inside Arabic text. Same PRD statuses, same cost, same in-app notices, same approval wording, in Arabic.

## Conflicts, PRD wins

Every conflict below was found by reading the PRD against the Pearl layouts, the design preview, and the repo workbench UI. Where they disagree, the PRD wins, and the page built here follows the PRD.

C1. Sign-in layout. PRD 12.1 and FR1. The Pearl signin-split layout is Sign in only, Username and password, keep me signed in, accounts are created by your administrator. The PRD has no admin created accounts, no username, registration is self service in Egypt, invitation code or waitlist outside Egypt, registering does not guarantee access, sign-in design is open. Left out: the admin created account line, the username field, the invented sign-in flow. Built instead: account type, Egypt or outside, invitation code, waitlist, pilot notice, sign-in marked open.

C2. Task list is Projects. PRD 12.1 and 3.2. The Pearl table-list layout is Projects, with Owner, Updated, Export, filters All, Active, In review, Draft, and badges Active, In review, Draft, Blocked. The PRD has Tasks, not Projects, no Export, no Owner column as a role, and the status set is the 8 state lifecycle. Left out: Projects title, Export, the four Pearl filters, the badge statuses. Built instead: Tasks, PRD status filter, cost, in-app notices.

C3. Task list status words. PRD 3.2. The design preview used Paused, needs input as a status. The PRD status is Waiting for input. Pausing is a behaviour, not a status. Left out: Paused as a status. Built instead: Waiting for input, Waiting for approval, with the full 8 state list shown.

C4. New Task is a chat. PRD 12.1, FR4, FR7. The Pearl app-home layout is a generic chat composer, Good morning, Agent picker, Start with an idea, Summarize, Make a plan. It has no brief field, no brand file upload, no language choice, no scope, no skill check, no spend limit check. Left out: the chat composer, the Agent picker, the idea cards. Built instead: a Task creation form with brief, brand files, language, scope, skill check result, spend limit check.

C5. Task detail is a cache strategy. PRD 12.1, FR5, FR11, FR12, AI1. The Pearl agent-workspace layout is Cache strategy for the API, Research agent, a named model, web_search tool, benchmark script. The PRD names no model, model selection is open, the agent is the Marketing agent, the output is a campaign plan, calendar and post drafts with cited public research. Left out: the cache topic, the Research agent name, the named model, the web_search tool card. Built instead: a Task record with scope, cost, cited research, plan, calendar, editable drafts, AI notice, pause and answer, approval.

C6. Model named in the workspace. PRD 8.1 AI1, Q1. Model and provider are selected after testing and management review, none is adopted. Naming a model on a page contradicts the PRD. Left out: every model name.

C7. Spend limit is monthly and fixed. PRD FR15, Q16, 8.7. The design preview showed a monthly spend limit of 500 EGP, 310 used, 62 percent, as if fixed. The PRD does not set a monthly period, does not set 500 EGP, and Q16 leaves amounts, estimation and enforcement open. The 8.7 budget table is blank. Left out: the fixed monthly limit presented as a product fact. Built instead: sample amounts, labelled sample, with the open amounts note and the authority hierarchy.

C8. Members page does not exist in the templates. PRD 12.1, FR2, WF3. The Pearl pack reuses the Projects table for members, with no members, roles, units, invite, or Owner above Admin hierarchy. The preview showed no Members page at all. Left out: the reused Projects table. Built instead: a Members and roles page from FR2 and WF3.

C9. Settings is profile, notifications, security, billing. PRD 12.1, NFR11, Q2, NFR1, 11.3. The Pearl settings layout has Profile, Full name, Email, Bio, Email updates, Weekly summary, Sounds, Density, Notifications, Security, Billing. None of those are in PRD 12.1 for Settings. Billing is open, security design is open, email notices come after the MVP. Left out: profile editing, notifications, security, billing, sounds, density. Built instead: interface language only, plus account type read only and theme as a system tool.

C10. Publish button and social actions. PRD 1.4, FR13, 6.2, 11.3. The repo workbench UI and the generic Lobe UI carry publish, share, posting and connected app actions. The PRD MVP has no social integrations, no publishing permissions, no actions on connected external systems, even if the user asks. Left out: every publish, post, share to a platform, and connect a platform action. Built instead: manual publish instruction, outside AZZAR, with approval before any future action.

C11. Marketplace, agents, skills install. PRD 6.4, FR7, US12, US13, US15. The repo UI has Marketplace, My Agents, agent building, skill install and request windows. Those are post-MVP in the PRD. Left out: Marketplace, install a skill, request a skill, build an agent, call a Marketplace agent. Built instead: a missing skill note that says plainly what is missing, with no install or request action in the MVP.

C12. Admin dashboard and per department model control. PRD 6.4, 5.2, Q8. The repo UI and the comparison tables imply an admin dashboard with usage and cost per employee and department, and per department model control. Phase is not decided in the PRD. Left out: a full admin dashboard, per department model control, usage per employee. Built instead: only the MVP cost and limit views that FR14 and FR15 require.

C13. Chat as the product. PRD 1.1, 3.2, 4.1, 6.2. The repo workbench UI is a chat first product, with chat threads, workbench, marketplace. The PRD product is Task first: a Task record with scope, status, cost, research, plan, calendar, drafts. Left out: the chat thread as the Task view. Built instead: Task list and Task detail as the core, with a brief and an answer box only where FR4 and FR6 require them.

C14. Sample numbers presented as facts. PRD 2.1, 2.4, 6.3, AI9. The preview and the repo carry numbers that read as product facts. The PRD marks its differentiators Not yet validated, its success metrics baselines and targets open, its quality thresholds set after baseline. Left out: any number presented as a proven result. Built instead: sample data only, labelled sample on every page that carries numbers.

C15. Arabic is a sample section only. PRD NFR11, 12.1. The preview proved one RTL section. The PRD requires the whole interface in Arabic or English, Arabic right to left. Left out: treating one RTL section as proof. Built instead: a full Arabic RTL Task list page, plus language choice on every page, with full Arabic QA still open.

## Gates

G1. Branch and isolation. CHECK: list commits on branch design and list the folder azzar-ai-design on that branch. EXPECT: head is a descendant of master 821a1ab, master is unchanged, no file outside azzar-ai-design is added or changed, no merge commit.

G2. Sign-up and sign-in. CHECK: open pages/01-signup.html. EXPECT: account type choice, Egypt registration, outside Egypt invitation code, waitlist without a code, pilot notice that registering does not guarantee access, sign-in marked open, no username field, no admin created account line, no social action.

G3. Task list. CHECK: open pages/02-task-list.html. EXPECT: Tasks, not Projects, PRD status set, cost per Task, in-app notices, New Task action, filter by PRD status, empty state text, no Export, no badge status, status is plain coloured text.

G4. New Task. CHECK: open pages/03-new-task.html. EXPECT: brief field, brand files upload, language choice Egyptian Arabic, Modern Standard Arabic, English, scope summary, skill check result, spend limit check note, submit, missing input message, no chat composer, no Agent picker, no model name, no Marketplace action.

G5. Task detail. CHECK: open pages/04-task-detail.html. EXPECT: scope, status, cost, cited research, plan, calendar, editable drafts each labelled AI-generated, AI notice that drafts may contain errors, pause and answer, approval section with approve and reject with reason, manual publish instruction, audit log line, no model name, no publish button.

G6. Spend limits. CHECK: open pages/05-spend-limits.html. EXPECT: current limit, used so far, cost per Task, paused Tasks waiting for a limit raise, authority hierarchy Owner above Admin above user, cannot override above, sample label on every amount, open amounts note, no fixed monthly fact.

G7. Members and roles. CHECK: open pages/06-members.html. EXPECT: members, units, roles Owner, Admin per unit, End user, Individual user, invite action, role change with confirmation, Owner appoints Admins, Admin scope is one unit, Task owner and Approver shown as labels not grantable roles, changes logged note, no Projects table.

G8. Settings. CHECK: open pages/07-settings.html. EXPECT: interface language Arabic or English, Arabic RTL note, account type read only, theme as a system tool, no profile editing, no notifications, no security, no billing, no sounds, no density.

G9. Arabic RTL. CHECK: open pages/ar-task-list.html. EXPECT: dir rtl, lang ar, full Task list in Arabic, PRD statuses in Arabic, cost in Arabic, in-app notice in Arabic, approval wording in Arabic, technical terms stay in English inside Arabic text, Cairo for Arabic.

G10. Tokens and styles. CHECK: open tokens.json, css/brand.css, css/azzar-status.css, css/azzar-edge.css, css/azzar-fixes.css. EXPECT: tokens match design system 1.0.0, dark success #06FF02 warning #FFA600, light success #038001 warning #8C5B00, accent Pearl, no hex colour written in page code, no green accent, edge static full perimeter, send button fixed circle, no coloured left border bar.

G11. No em or en dashes, no line under a title. CHECK: search every file in azzar-ai-design for the em dash and en dash characters, and for hr elements and for a bottom border or underline on h1, h2, ds-h1, ds-title. EXPECT: zero matches, zero hr elements, zero underlines on titles.

G12. No fake claims, no social, no model, no price. CHECK: search every page for publish, post to, connect, Marketplace, install skill, model names, prices, and for words that present a sample as proven. EXPECT: publish appears only in the manual publish instruction and in the no publishing rule, no connect action, no Marketplace action, no model name, no plan price, every money number carries the sample label.

G13. Verification by reading back. CHECK: after each push, read the pushed files back from GitHub on branch design with get_file_contents and list_commits. EXPECT: each pushed file is present at the reported commit SHA, content matches the local file, master head is still 821a1ab.

## Arabic QA, 2026-11-29, all 7 pages

Built from the PRD, NFR11, 12.1, 12.4, FR5, FR14, and the English pages in this folder. Arabic pages: ar-signup.html, ar-task-list.html, ar-new-task.html, ar-task-detail.html, ar-spend-limits.html, ar-members.html, ar-settings.html. Content is natural Egyptian Arabic for interface and content, MSA where the PRD uses it, for example العربية الفصحى as a language choice. Technical terms stay in English inside Arabic text, for example AZZAR, Marketing agent, Marketplace as a post-MVP note, PRD, FR, NFR, Q, US, WF, S, L, AI1, MVP, tokens, Inter, and the person name Hazem Elerefy. Task is written as مهمة, as in the existing Arabic Task list. Costs match the English pages exactly: 120, 85 and 105 جنيه, total 310 جنيه, limit 500 جنيه, 62 percent, paused Task 90 جنيه. Statuses use the Arabic set from the existing Arabic Task list: تم الإنشاء، قيد التنفيذ، بانتظار إدخال، بانتظار الموافقة، تم التسليم، تم القبول، مرفوضة، متوقفة.

Findings and fixes.
F1. The existing Arabic Task list nav linked to the English pages with English labels, Task list, New Task, Task detail, Spend limits, Members, Settings. Fixed: nav now links to the 7 Arabic pages with Arabic labels, plus one English link back to the matching English page. Its New Task button and its Task title link also pointed to English pages. Fixed: both now point to ar-new-task.html and ar-task-detail.html.
F2. The English pages العربية link pointed to ar-task-list.html from every page. Fixed: each English page now links to its matching Arabic page.
F3. index.html listed one Arabic page only. Fixed: it now lists all 7 Arabic pages.
F4. The Arabic Task list has one extra section the English Task list does not have, الموافقة والنشر اليدوي, with approve and reject buttons. Kept, not a defect: gate G9 requires approval wording in Arabic on the Arabic Task list, and that section carries it. All other structure counts match the English pages exactly: h1, h2, tables, rows, inputs, textareas, selects, buttons, options, alerts. Checked by script, see G14.
F5. No em or en dash, no hr element, no bottom border or underline on a title, no green accent, in any Arabic page. Checked by script. Status is plain coloured text in every Arabic page, same classes as the English pages.
F6. The English Task detail page carries spent this month 310 EGP, sample. The Arabic page carries the same figure, المصروف الشهر ده، عينة, 310 جنيه. Kept as sample, as in C7. It is not presented as a product fact. The spend limit amounts stay open in the PRD, Q16.
F7. Latin words left in the Arabic pages are only the allowed set above, plus the English draft text in ar-task-detail.html, which is the English draft itself, labelled English and AI-generated, and the English language option in ar-settings.html. No English status word remains in any Arabic page.
F8. This QA is a file and structure check plus an Arabic text review. It is not a human fluent reviewer sign off. The PRD pilot gate AI9 still requires review by reviewers fluent in the language or dialect, so that sign off stays open.

G14. Arabic RTL, all 7 pages. CHECK: open each ar page and compare it with its English page. EXPECT: dir rtl, lang ar, h1, h2, tables, rows, inputs, textareas, selects, buttons, options and alerts match the English page except the F4 approval section in ar-task-list.html, costs match the English page, statuses are the Arabic set above, technical terms stay in English, no English status word, no em or en dash, no hr, no underline on a title, no green accent, status is plain coloured text.
G15. Arabic navigation. CHECK: the nav on each ar page. EXPECT: every page link is an ar page with an Arabic label, one English link goes back to the matching English page, no English page label in the Arabic nav.
G16. Index and English cross links. CHECK: index.html and each English page. EXPECT: index.html lists all 7 Arabic pages, each English page العربية link goes to its matching ar page.

## What stays open after this build

Human fluent reviewer sign off for the Arabic pages, PRD AI9 and 6.3. The file and structure QA above is done, the human review is not. Brandbook and brand voice. Azzar Studio identity. Glow, gradient, aurora and grain decision, deferred by HAZEM. JetBrains Mono self-hosting, or accept the system monospace fallback. lint-tokens.py crash on brand.css, a Pearl script bug, worked around by manual checks. Fonts Inter and Cairo woff2 files are binary and cannot go through the GitHub MCP snapshot push, so they stay in the local design system pack, pages use the Inter and Cairo font stack with a system fallback in the repo copy. Model selection AI1, plan prices Q2, pilot admission Q3, sign-in design NFR1 and Q13, spend limit amounts Q16, admin dashboard phase Q8, accessibility standard Q14, all open in the PRD.
