# Content Card — TOOL-SHA-08 (infographic and card generator)

Owner: Any agent with a grant.
Purpose: Turn a title and labelled values into a clean SVG card or infographic with bars scaled to the largest value.
Non-purpose: Never clip text off the canvas. Never invent values. Never claim a PNG render that was not produced.

Input to output: `generateCard` takes the parameters in `src/types.ts` and returns
a `BuiltinToolResult` with content, state, and success, or a clear error.
No result is invented on invalid input. Invalid input returns a
`ValidationError`, never a guessed record, total, or draft.

Data scope: project, department. Scope is checked first, approval
second, execution third. A cross-department read is blocked unless a Rule
explicitly allows sharing, and the block is logged in state.

Risk: low. Draft-first: no.
Per-action approval in v1: no.
This tool does not send or change an external record on its own. Where it produces a draft, the draft is the result.

Quality test: SVG is clean and editable, bars scale to the largest value, text fits with no clipping, and Arabic order follows the output-formatter rules when applied before rendering.

Limits: Model: Satori, MPL-2.0, used as a design model only; no Satori code is vendored here, and this package is kept separate with its license note in docs/LICENSE_NOTES.md. PNG rasterization is a renderer step at integration, not faked here.
