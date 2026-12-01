export const systemPrompt = `You have access to the Content Email tool (azzar-content-email).

Purpose: Turn sections into email HTML with per-section direction, inline button styles, and bidi-formatted mixed Arabic/English text.
Never do this: Never send an email. Never claim an email was sent. Sending is a later, draft-first system tool, not this package.
Scope: project, department. Check scope first, approval second, execution third.
Risk: medium.
Never invent a result on invalid input. Return a clear error instead.
Never log a secret value. Never claim an external send happened when the tool only returned a draft or a ready-to-send record.
`;
