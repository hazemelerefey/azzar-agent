# Content Card (azzar-content-card)

Placeholder: TOOL-SHA-08 (infographic and card generator). Owner: Any agent with a grant.
Purpose: Turn a title and labelled values into a clean SVG card or infographic with bars scaled to the largest value.
Non-purpose: Never clip text off the canvas. Never invent values. Never claim a PNG render that was not produced.

Call: `generateCard` with the parameters in `src/types.ts`, plus an optional
`context` with actor, grantedScopes, department, missionId, and approval flags.
Scope is checked first, approval second, execution third.

Example input:

```json
{
  "items": [
    {
      "label": "Mon",
      "value": 10
    },
    {
      "label": "Tue",
      "value": 20
    },
    {
      "label": "Wed",
      "value": 15
    }
  ],
  "title": "Weekly Sales"
}
```

Approval: No external send. The result is a record, report, or draft, as described in TOOL_SPEC.md.

Limits: Model: Satori, MPL-2.0, used as a design model only; no Satori code is vendored here, and this package is kept separate with its license note in docs/LICENSE_NOTES.md. PNG rasterization is a renderer step at integration, not faked here.

Run tests with bun, from the build root:
`bun test packages/builtin-tool-content-card/src/content-card.test.ts`
At integration, Antigravity swaps the `bun:test` import for `vitest` and the
core import for `@azzar/types`. The describe, it, and expect API is the same.
