# Content Diagram — TOOL-SHA-09 (diagram generator)

Owner: Any agent with a grant.
Purpose: Turn nodes and edges into a readable SVG diagram with labels that do not overlap the canvas.
Non-purpose: Never invent nodes or edges. Never return a diagram whose edges point to unknown nodes. Never claim a PNG render that was not produced.

Input to output: `generateDiagram` takes the parameters in `src/types.ts` and returns
a `BuiltinToolResult` with content, state, and success, or a clear error.
No result is invented on invalid input. Invalid input returns a
`ValidationError`, never a guessed record, total, or draft.

Data scope: project, department. Scope is checked first, approval
second, execution third. A cross-department read is blocked unless a Rule
explicitly allows sharing, and the block is logged in state.

Risk: low. Draft-first: no.
Per-action approval in v1: no.
This tool does not send or change an external record on its own. Where it produces a draft, the draft is the result.

Quality test: Diagram layout is readable, labels fit the canvas, every edge points to a known node, and the source spec is kept in the result.

Limits: Model: Mermaid, MIT, used as a design model only; no Mermaid code is vendored here. PNG rasterization is a renderer step at integration, with Chromium or Inkscape, not faked here. The SVG in v1 is the correct output, with a fixed horizontal layout.
