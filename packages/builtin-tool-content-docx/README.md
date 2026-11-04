# Content DOCX (azzar-content-docx)

Placeholder: TOOL-SHA-05 (document generator, DOCX part). Owner: Any agent with a grant.
Purpose: Turn a JSON document spec into a native, editable DOCX with real headings and paragraph text.
Non-purpose: Never return a picture of a document. Never invent document content beyond the spec. Never send the document.

Call: `generateDocument` with the parameters in `src/types.ts`, plus an optional
`context` with actor, grantedScopes, department, missionId, and approval flags.
Scope is checked first, approval second, execution third.

Example input:

```json
{
  "paragraphs": [
    {
      "text": "Summary",
      "heading": true
    },
    {
      "text": "This is the body text."
    }
  ],
  "title": "Report"
}
```

Approval: No external send. The result is a record, report, or draft, as described in TOOL_SPEC.md.

Limits: Model: docx.js, MIT, used as a design model only; no docx.js code is vendored here. This package writes DOCX XML directly with the core ZIP writer. Tables, images, and footnotes are integration extensions, not in v1.

Run tests with bun, from the build root:
`bun test packages/builtin-tool-content-docx/src/content-docx.test.ts`
At integration, Antigravity swaps the `bun:test` import for `vitest` and the
core import for `@azzar/types`. The describe, it, and expect API is the same.
