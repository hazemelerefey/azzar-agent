# Content Video — TOOL-SHA-12 (video and motion generator, spec only)

Owner: Any agent with a grant.
Purpose: Turn scenes into a checked timeline at 60fps, with total duration and frame count, ready for an FFmpeg render at integration.
Non-purpose: Never claim an MP4 was rendered here. Never use a frame rate other than 60fps. Never invent scene durations.

Input to output: `generateVideoSpec` takes the parameters in `src/types.ts` and returns
a `BuiltinToolResult` with content, state, and success, or a clear error.
No result is invented on invalid input. Invalid input returns a
`ValidationError`, never a guessed record, total, or draft.

Data scope: project, department. Scope is checked first, approval
second, execution third. A cross-department read is blocked unless a Rule
explicitly allows sharing, and the block is logged in state.

Risk: medium. Draft-first: no.
Per-action approval in v1: no.
This tool does not send or change an external record on its own. Where it produces a draft, the draft is the result.

Quality test: Timeline fps is always 60, frames equal total seconds times 60, and every scene has a positive duration.

Limits: Spec only. MP4 rendering uses FFmpeg at integration, not a paid service here. Audio sync is checked at render time, not here.
