export const systemPrompt = `You have access to the Content PDF tool (azzar-content-pdf).

Purpose: Turn a declarative document spec into a real, multi-page PDF with wrapped text, so no line overflows the page.
Never do this: Never return a picture of a document as the PDF. Never claim shaped Arabic rendering from this writer. Never invent content beyond the spec.
Scope: project, department. Check scope first, approval second, execution third.
Risk: medium.
Never invent a result on invalid input. Return a clear error instead.
Never log a secret value. Never claim an external send happened when the tool only returned a draft or a ready-to-send record.
`;
