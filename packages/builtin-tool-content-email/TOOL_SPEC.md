# Content Email — Tier A 8 (email and newsletter content)

Owner: Any agent with a grant.
Purpose: Turn sections into email HTML with per-section direction, inline button styles, and bidi-formatted mixed Arabic/English text.
Non-purpose: Never send an email. Never claim an email was sent. Sending is a later, draft-first system tool, not this package.

Input to output: `generateEmail` takes the parameters in `src/types.ts` and returns
a `BuiltinToolResult` with content, state, and success, or a clear error.
No result is invented on invalid input. Invalid input returns a
`ValidationError`, never a guessed record, total, or draft.

Data scope: project, department. Scope is checked first, approval
second, execution third. A cross-department read is blocked unless a Rule
explicitly allows sharing, and the block is logged in state.

Risk: medium. Draft-first: no.
Per-action approval in v1: no.
This tool does not send or change an external record on its own. Where it produces a draft, the draft is the result.

Quality test: HTML contains every section title and text, each section carries its correct dir attribute, the result status is draft, and sent is false.

Limits: Model: MJML, MIT, used as a design model only; no MJML code is vendored here. This package writes HTML directly. Deliverability, tracking, and sending require a connected channel at integration.
