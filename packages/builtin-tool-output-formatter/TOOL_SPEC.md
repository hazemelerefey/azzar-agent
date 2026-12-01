# Output Formatter — TOOL-OUT-01 (output-formatter, approved spec + Addendum v1.1)

Owner: Render pipeline and any agent, explicit use only.
Purpose: Make mixed Arabic/English paragraphs readable at render time, with correct paragraph direction per block, without changing wording, translation, or meaning.
Non-purpose: Never translate, summarize, rewrite, or reorder text. Never format code blocks, inline code, URLs, or markdown links. Never persist isolates in stored history.

Input to output: `formatText` takes the parameters in `src/types.ts` and returns
a `BuiltinToolResult` with content, state, and success, or a clear error.
No result is invented on invalid input. Invalid input returns a
`ValidationError`, never a guessed record, total, or draft.

Data scope: global, project. Scope is checked first, approval
second, execution third. A cross-department read is blocked unless a Rule
explicitly allows sharing, and the block is logged in state.

Risk: low. Draft-first: no.
Per-action approval in v1: no.
This tool does not send or change an external record on its own. Where it produces a draft, the draft is the result.

Quality test: Arabic paragraph with Visual Studio Code and Machine Learning stays in one piece, in correct order, NBSP-joined inside isolates. Pure Arabic and pure English are byte-for-byte unchanged. Already-formatted input is unchanged on a second pass. Code fences, inline code, links, and URLs are untouched. Toggle off returns the original text.

Limits: Render-time only, mixed Arabic/Latin paragraphs only, per spec Addendum v1.1. Streaming chunk-safe formatting is v2, not v1. The pipeline hook location in the AZZAR repo is documented in INTEGRATION.md for Antigravity to wire, not wired in this pack.
