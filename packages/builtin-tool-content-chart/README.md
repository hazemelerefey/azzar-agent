# Content Chart (azzar-content-chart)

Placeholder: TOOL-SHA-10 (chart generator). Owner: Any agent with a grant.
Purpose: Turn labelled numeric data into a bar or line SVG chart, with the original data table returned alongside it.
Non-purpose: Never change a value to make a chart look better. Never drop a data point silently. Never claim a PNG render that was not produced.

Call: `generateChart` with the parameters in `src/types.ts`, plus an optional
`context` with actor, grantedScopes, department, missionId, and approval flags.
Scope is checked first, approval second, execution third.

Example input:

```json
{
  "chartType": "bar",
  "data": [
    {
      "label": "Jan",
      "value": 10
    },
    {
      "label": "Feb",
      "value": 20
    },
    {
      "label": "Mar",
      "value": 30
    }
  ]
}
```

Approval: No external send. The result is a record, report, or draft, as described in TOOL_SPEC.md.

Limits: Models: ECharts, Apache-2.0, and Vega-Lite, BSD-3, used as design models only; no ECharts or Vega-Lite code is vendored here. PNG rasterization is a renderer step at integration, not faked here.

Run tests with bun, from the build root:
`bun test packages/builtin-tool-content-chart/src/content-chart.test.ts`
At integration, Antigravity swaps the `bun:test` import for `vitest` and the
core import for `@azzar/types`. The describe, it, and expect API is the same.
