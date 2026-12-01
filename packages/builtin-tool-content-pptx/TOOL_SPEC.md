# Content PPTX — TOOL-SHA-06 (presentation generator)

Owner: Any agent with a grant.
Purpose: Turn a JSON deck spec into a native, editable PPTX with editable titles and bullets on every slide.
Non-purpose: Never return slides as images. Never invent slide content beyond the spec. Never send or publish the deck.

Input to output: `generatePresentation` takes the parameters in `src/types.ts` and returns
a `BuiltinToolResult` with content, state, and success, or a clear error.
No result is invented on invalid input. Invalid input returns a
`ValidationError`, never a guessed record, total, or draft.

Data scope: project, department. Scope is checked first, approval
second, execution third. A cross-department read is blocked unless a Rule
explicitly allows sharing, and the block is logged in state.

Risk: medium. Draft-first: no.
Per-action approval in v1: no.
This tool does not send or change an external record on its own. Where it produces a draft, the draft is the result.

Quality test: Every slide is editable text, renders with no overflow, and the PPTX opens in LibreOffice and converts to PDF with the slide text intact.

Limits: Model: PptxGenJS, MIT, used as a design model only; no PptxGenJS code is vendored here. This package writes PPTX XML directly with the core ZIP writer. Rich theme, master slide, and image placement are integration extensions, not in v1.
