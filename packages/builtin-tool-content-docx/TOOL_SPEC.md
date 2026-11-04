# Content DOCX — TOOL-SHA-05 (document generator, DOCX part)

Owner: Any agent with a grant.
Purpose: Turn a JSON document spec into a native, editable DOCX with real headings and paragraph text.
Non-purpose: Never return a picture of a document. Never invent document content beyond the spec. Never send the document.

Input to output: `generateDocument` takes the parameters in `src/types.ts` and returns
a `BuiltinToolResult` with content, state, and success, or a clear error.
No result is invented on invalid input. Invalid input returns a
`ValidationError`, never a guessed record, total, or draft.

Data scope: project, department. Scope is checked first, approval
second, execution third. A cross-department read is blocked unless a Rule
explicitly allows sharing, and the block is logged in state.

Risk: medium. Draft-first: no.
Per-action approval in v1: no.
This tool does not send or change an external record on its own. Where it produces a draft, the draft is the result.

Quality test: The DOCX opens in LibreOffice, converts to PDF with the heading and paragraph text intact, and the text is editable in the DOCX XML.

Limits: Model: docx.js, MIT, used as a design model only; no docx.js code is vendored here. This package writes DOCX XML directly with the core ZIP writer. Tables, images, and footnotes are integration extensions, not in v1.
