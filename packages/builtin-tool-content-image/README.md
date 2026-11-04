# Content Image (azzar-content-image)

Placeholder: TOOL-SHA-11 (image generator and editor, interface only). Owner: Any agent with a grant.
Purpose: Turn an image prompt and size into a checked specification and an SVG preview placeholder, ready for a connected image model at integration.
Non-purpose: Never claim the placeholder is a photo. Never call a paid model. Never invent a real image file.

Call: `generateImageSpec` with the parameters in `src/types.ts`, plus an optional
`context` with actor, grantedScopes, department, missionId, and approval flags.
Scope is checked first, approval second, execution third.

Example input:

```json
{
  "height": 1024,
  "prompt": "A clean product card on a neutral background",
  "style": "minimal",
  "width": 1024
}
```

Approval: No external send. The result is a record, report, or draft, as described in TOOL_SPEC.md.

Limits: Interface only. A real generated image requires a connected image model at integration, with cost logged there. The SVG here is a preview placeholder, not a finished image.

Run tests with bun, from the build root:
`bun test packages/builtin-tool-content-image/src/content-image.test.ts`
At integration, Antigravity swaps the `bun:test` import for `vitest` and the
core import for `@azzar/types`. The describe, it, and expect API is the same.
