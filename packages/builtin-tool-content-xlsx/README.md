# Content XLSX (azzar-content-xlsx)

Placeholder: TOOL-SHA-07 (spreadsheet generator). Owner: Any agent with a grant.
Purpose: Turn a JSON workbook spec into a native XLSX with real cells, real SUM and AVERAGE formulas with cached values, and a native Office chart when a chart spec is given.
Non-purpose: Never return a picture of a spreadsheet. Never fake a pivot table. Never invent numbers beyond the spec and formula results.

Call: `generateWorkbook` with the parameters in `src/types.ts`, plus an optional
`context` with actor, grantedScopes, department, missionId, and approval flags.
Scope is checked first, approval second, execution third.

Example input:

```json
{
  "chart": {
    "title": "Sales",
    "categories": ["Widget", "Gadget"],
    "values": [100, 150]
  },
  "sheets": [
    {
      "name": "Sales",
      "headers": ["Product", "Amount"],
      "rows": [
        ["Widget", 100],
        ["Gadget", 150],
        ["Total", "=SUM(B2:B3)"]
      ]
    }
  ],
  "title": "Sales"
}
```

Approval: No external send. The result is a record, report, or draft, as described in TOOL_SPEC.md.

Limits: Model: ExcelJS Community, MIT, used as a design model only; no ExcelJS code is vendored here. Formulas supported in v1 are SUM and AVERAGE over a single-column range. Real pivot tables stay a GridCraft job, noted in the result, not faked here.

Run tests with bun, from the build root:
`bun test packages/builtin-tool-content-xlsx/src/content-xlsx.test.ts`
At integration, Antigravity swaps the `bun:test` import for `vitest` and the
core import for `@azzar/types`. The describe, it, and expect API is the same.
