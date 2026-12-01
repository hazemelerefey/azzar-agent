# Content Email (azzar-content-email)

Placeholder: Tier A 8 (email and newsletter content). Owner: Any agent with a grant.
Purpose: Turn sections into email HTML with per-section direction, inline button styles, and bidi-formatted mixed Arabic/English text.
Non-purpose: Never send an email. Never claim an email was sent. Sending is a later, draft-first system tool, not this package.

Call: `generateEmail` with the parameters in `src/types.ts`, plus an optional
`context` with actor, grantedScopes, department, missionId, and approval flags.
Scope is checked first, approval second, execution third.

Example input:

```json
{
  "sections": [
    {
      "title": "Hello",
      "text": "Welcome to the new release.",
      "buttonText": "Read more",
      "buttonUrl": "https://example.com/release"
    }
  ],
  "subject": "Welcome"
}
```

Approval: No external send. The result is a record, report, or draft, as described in TOOL_SPEC.md.

Limits: Model: MJML, MIT, used as a design model only; no MJML code is vendored here. This package writes HTML directly. Deliverability, tracking, and sending require a connected channel at integration.

Run tests with bun, from the build root:
`bun test packages/builtin-tool-content-email/src/content-email.test.ts`
At integration, Antigravity swaps the `bun:test` import for `vitest` and the
core import for `@azzar/types`. The describe, it, and expect API is the same.
