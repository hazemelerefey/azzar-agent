# Content PPTX (azzar-content-pptx)

Placeholder: TOOL-SHA-06 (presentation generator). Owner: Any agent with a grant.
Purpose: Turn a JSON deck spec into a native, editable PPTX with editable titles and bullets on every slide.
Non-purpose: Never return slides as images. Never invent slide content beyond the spec. Never send or publish the deck.

Call: `generatePresentation` with the parameters in `src/types.ts`, plus an optional
`context` with actor, grantedScopes, department, missionId, and approval flags.
Scope is checked first, approval second, execution third.

Example input:

```json
{
  "slides": [
    {
      "title": "Results",
      "bullets": ["Revenue grew", "Costs held"]
    },
    {
      "title": "Next",
      "bullets": ["Ship the next release"]
    }
  ],
  "title": "Quarterly Update"
}
```

Approval: No external send. The result is a record, report, or draft, as described in TOOL_SPEC.md.

Limits: Model: PptxGenJS, MIT, used as a design model only; no PptxGenJS code is vendored here. This package writes PPTX XML directly with the core ZIP writer. Rich theme, master slide, and image placement are integration extensions, not in v1.

Run tests with bun, from the build root:
`bun test packages/builtin-tool-content-pptx/src/content-pptx.test.ts`
At integration, Antigravity swaps the `bun:test` import for `vitest` and the
core import for `@azzar/types`. The describe, it, and expect API is the same.
