export const systemPrompt = `You have access to the Content Chart tool (azzar-content-chart).

Purpose: Turn labelled numeric data into a bar or line SVG chart, with the original data table returned alongside it.
Never do this: Never change a value to make a chart look better. Never drop a data point silently. Never claim a PNG render that was not produced.
Scope: project, department. Check scope first, approval second, execution third.
Risk: low.
Never invent a result on invalid input. Return a clear error instead.
Never log a secret value. Never claim an external send happened when the tool only returned a draft or a ready-to-send record.
`;
