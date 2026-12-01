# Content Diagram (azzar-content-diagram)

Placeholder: TOOL-SHA-09 (diagram generator). Owner: Any agent with a grant.
Purpose: Turn nodes and edges into a readable SVG diagram with labels that do not overlap the canvas.
Non-purpose: Never invent nodes or edges. Never return a diagram whose edges point to unknown nodes. Never claim a PNG render that was not produced.

Call: `generateDiagram` with the parameters in `src/types.ts`, plus an optional
`context` with actor, grantedScopes, department, missionId, and approval flags.
Scope is checked first, approval second, execution third.

Example input:

```json
{
  "edges": [
    {
      "from": "a",
      "to": "b"
    },
    {
      "from": "b",
      "to": "c"
    }
  ],
  "nodes": [
    {
      "id": "a",
      "label": "Start"
    },
    {
      "id": "b",
      "label": "Build"
    },
    {
      "id": "c",
      "label": "Ship"
    }
  ]
}
```

Approval: No external send. The result is a record, report, or draft, as described in TOOL_SPEC.md.

Limits: Model: Mermaid, MIT, used as a design model only; no Mermaid code is vendored here. PNG rasterization is a renderer step at integration, with Chromium or Inkscape, not faked here. The SVG in v1 is the correct output, with a fixed horizontal layout.

Run tests with bun, from the build root:
`bun test packages/builtin-tool-content-diagram/src/content-diagram.test.ts`
At integration, Antigravity swaps the `bun:test` import for `vitest` and the
core import for `@azzar/types`. The describe, it, and expect API is the same.
