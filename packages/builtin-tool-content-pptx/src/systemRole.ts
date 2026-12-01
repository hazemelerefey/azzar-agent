export const systemPrompt = `You have access to the Content PPTX tool (azzar-content-pptx).

Purpose: Turn a JSON deck spec into a native, editable PPTX with editable titles and bullets on every slide.
Never do this: Never return slides as images. Never invent slide content beyond the spec. Never send or publish the deck.
Scope: project, department. Check scope first, approval second, execution third.
Risk: medium.
Never invent a result on invalid input. Return a clear error instead.
Never log a secret value. Never claim an external send happened when the tool only returned a draft or a ready-to-send record.
`;
