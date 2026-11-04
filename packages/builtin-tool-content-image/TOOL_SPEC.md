# Content Image — TOOL-SHA-11 (image generator and editor, interface only)

Owner: Any agent with a grant.
Purpose: Turn an image prompt and size into a checked specification and an SVG preview placeholder, ready for a connected image model at integration.
Non-purpose: Never claim the placeholder is a photo. Never call a paid model. Never invent a real image file.

Input to output: `generateImageSpec` takes the parameters in `src/types.ts` and returns
a `BuiltinToolResult` with content, state, and success, or a clear error.
No result is invented on invalid input. Invalid input returns a
`ValidationError`, never a guessed record, total, or draft.

Data scope: project, department. Scope is checked first, approval
second, execution third. A cross-department read is blocked unless a Rule
explicitly allows sharing, and the block is logged in state.

Risk: medium. Draft-first: no.
Per-action approval in v1: no.
This tool does not send or change an external record on its own. Where it produces a draft, the draft is the result.

Quality test: Spec matches the prompt and size, the preview is an SVG with the prompt text, isPhoto is false, and the result states that a real model is connected at integration.

Limits: Interface only. A real generated image requires a connected image model at integration, with cost logged there. The SVG here is a preview placeholder, not a finished image.
