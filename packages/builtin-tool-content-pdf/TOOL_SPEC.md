# Content PDF — TOOL-SHA-05 (document generator, PDF part)

Owner: Any agent with a grant.
Purpose: Turn a declarative document spec into a real, multi-page PDF with wrapped text, so no line overflows the page.
Non-purpose: Never return a picture of a document as the PDF. Never claim shaped Arabic rendering from this writer. Never invent content beyond the spec.

Input to output: `generatePdf` takes the parameters in `src/types.ts` and returns
a `BuiltinToolResult` with content, state, and success, or a clear error.
No result is invented on invalid input. Invalid input returns a
`ValidationError`, never a guessed record, total, or draft.

Data scope: project, department. Scope is checked first, approval
second, execution third. A cross-department read is blocked unless a Rule
explicitly allows sharing, and the block is logged in state.

Risk: medium. Draft-first: no.
Per-action approval in v1: no.
This tool does not send or change an external record on its own. Where it produces a draft, the draft is the result.

Quality test: The PDF opens, has the title and section text, wraps long paragraphs at 90 characters, and breaks to a new page after 40 lines.

Limits: Model: pdfmake + pdf-lib, MIT, used as design models only; no pdfmake or pdf-lib code is vendored here. This package writes PDF directly with a standard font. Correct Arabic shaping in a rendered PDF needs a font-embedding renderer at integration, with a Cairo or Noto Naskh Arabic font, and is flagged in the result when Arabic is present, not faked here.
