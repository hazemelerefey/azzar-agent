# Content Chart — TOOL-SHA-10 (chart generator)

Owner: Any agent with a grant.
Purpose: Turn labelled numeric data into a bar or line SVG chart, with the original data table returned alongside it.
Non-purpose: Never change a value to make a chart look better. Never drop a data point silently. Never claim a PNG render that was not produced.

Input to output: `generateChart` takes the parameters in `src/types.ts` and returns
a `BuiltinToolResult` with content, state, and success, or a clear error.
No result is invented on invalid input. Invalid input returns a
`ValidationError`, never a guessed record, total, or draft.

Data scope: project, department. Scope is checked first, approval
second, execution third. A cross-department read is blocked unless a Rule
explicitly allows sharing, and the block is logged in state.

Risk: low. Draft-first: no.
Per-action approval in v1: no.
This tool does not send or change an external record on its own. Where it produces a draft, the draft is the result.

Quality test: Chart values match the data exactly, axes and labels are readable, the total equals the sum of the data, and the data table is delivered with the chart.

Limits: Models: ECharts, Apache-2.0, and Vega-Lite, BSD-3, used as design models only; no ECharts or Vega-Lite code is vendored here. PNG rasterization is a renderer step at integration, not faked here.
