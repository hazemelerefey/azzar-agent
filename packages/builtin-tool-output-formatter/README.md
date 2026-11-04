# Output Formatter (azzar-output-formatter)

Placeholder: TOOL-OUT-01 (output-formatter, approved spec + Addendum v1.1). Owner: Render pipeline and any agent, explicit use only.
Purpose: Make mixed Arabic/English paragraphs readable at render time, with correct paragraph direction per block, without changing wording, translation, or meaning.
Non-purpose: Never translate, summarize, rewrite, or reorder text. Never format code blocks, inline code, URLs, or markdown links. Never persist isolates in stored history.

Call: `formatText` with the parameters in `src/types.ts`, plus an optional
`context` with actor, grantedScopes, department, missionId, and approval flags.
Scope is checked first, approval second, execution third.

Example input:

```json
{
  "enabled": true,
  "text": "هذا تقرير عن Visual Studio Code و Machine Learning اليوم"
}
```

Approval: No external send. The result is a record, report, or draft, as described in TOOL_SPEC.md.

Limits: Render-time only, mixed Arabic/Latin paragraphs only, per spec Addendum v1.1. Streaming chunk-safe formatting is v2, not v1. The pipeline hook location in the AZZAR repo is documented in INTEGRATION.md for Antigravity to wire, not wired in this pack.

Run tests with bun, from the build root:
`bun test packages/builtin-tool-output-formatter/src/output-formatter.test.ts`
At integration, Antigravity swaps the `bun:test` import for `vitest` and the
core import for `@azzar/types`. The describe, it, and expect API is the same.
