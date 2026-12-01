# Content Video (azzar-content-video)

Placeholder: TOOL-SHA-12 (video and motion generator, spec only). Owner: Any agent with a grant.
Purpose: Turn scenes into a checked timeline at 60fps, with total duration and frame count, ready for an FFmpeg render at integration.
Non-purpose: Never claim an MP4 was rendered here. Never use a frame rate other than 60fps. Never invent scene durations.

Call: `generateVideoSpec` with the parameters in `src/types.ts`, plus an optional
`context` with actor, grantedScopes, department, missionId, and approval flags.
Scope is checked first, approval second, execution third.

Example input:

```json
{
  "scenes": [
    {
      "title": "Opening",
      "durationSeconds": 5
    },
    {
      "title": "Product",
      "durationSeconds": 5
    }
  ],
  "title": "Launch Teaser"
}
```

Approval: No external send. The result is a record, report, or draft, as described in TOOL_SPEC.md.

Limits: Spec only. MP4 rendering uses FFmpeg at integration, not a paid service here. Audio sync is checked at render time, not here.

Run tests with bun, from the build root:
`bun test packages/builtin-tool-content-video/src/content-video.test.ts`
At integration, Antigravity swaps the `bun:test` import for `vitest` and the
core import for `@azzar/types`. The describe, it, and expect API is the same.
