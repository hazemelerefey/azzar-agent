# Content XLSX — TOOL-SHA-07 (spreadsheet generator)

Owner: Any agent with a grant.
Purpose: Turn a JSON workbook spec into a native XLSX with real cells, real SUM and AVERAGE formulas with cached values, and a native Office chart when a chart spec is given.
Non-purpose: Never return a picture of a spreadsheet. Never fake a pivot table. Never invent numbers beyond the spec and formula results.

Input to output: `generateWorkbook` takes the parameters in `src/types.ts` and returns
a `BuiltinToolResult` with content, state, and success, or a clear error.
No result is invented on invalid input. Invalid input returns a
`ValidationError`, never a guessed record, total, or draft.

Data scope: project, department. Scope is checked first, approval
second, execution third. A cross-department read is blocked unless a Rule
explicitly allows sharing, and the block is logged in state.

Risk: medium. Draft-first: no.
Per-action approval in v1: no.
This tool does not send or change an external record on its own. Where it produces a draft, the draft is the result.

Quality test: Cells are real, formulas calculate and match the source data, the chart is a native Office chart, and the file opens in LibreOffice with values and totals intact.

Limits: Model: ExcelJS Community, MIT, used as a design model only; no ExcelJS code is vendored here. Formulas supported in v1 are SUM and AVERAGE over a single-column range. Real pivot tables stay a GridCraft job, noted in the result, not faked here.
