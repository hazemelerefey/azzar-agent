# Content PDF (azzar-content-pdf)

Placeholder: TOOL-SHA-05 (document generator, PDF part). Owner: Any agent with a grant.
Purpose: Turn a declarative document spec into a real, multi-page PDF with wrapped text, so no line overflows the page.
Non-purpose: Never return a picture of a document as the PDF. Never claim shaped Arabic rendering from this writer. Never invent content beyond the spec.

Call: `generatePdf` with the parameters in `src/types.ts`, plus an optional
`context` with actor, grantedScopes, department, missionId, and approval flags.
Scope is checked first, approval second, execution third.

Example input:

```json
{
  "sections": [
    {
      "heading": "Summary",
      "paragraphs": ["Revenue grew this year and costs were held steady."]
    }
  ],
  "title": "Annual Report"
}
```

Approval: No external send. The result is a record, report, or draft, as described in TOOL_SPEC.md.

Limits: Model: pdfmake + pdf-lib, MIT, used as design models only; no pdfmake or pdf-lib code is vendored here. This package writes PDF directly with a standard font. Correct Arabic shaping in a rendered PDF needs a font-embedding renderer at integration, with a Cairo or Noto Naskh Arabic font, and is flagged in the result when Arabic is present, not faked here.

Run tests with bun, from the build root:
`bun test packages/builtin-tool-content-pdf/src/content-pdf.test.ts`
At integration, Antigravity swaps the `bun:test` import for `vitest` and the
core import for `@azzar/types`. The describe, it, and expect API is the same.
