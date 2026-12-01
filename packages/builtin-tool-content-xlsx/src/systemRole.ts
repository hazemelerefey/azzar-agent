export const systemPrompt = `You have access to the Content XLSX tool (azzar-content-xlsx).

Purpose: Turn a JSON workbook spec into a native XLSX with real cells, real SUM and AVERAGE formulas with cached values, and a native Office chart when a chart spec is given.
Never do this: Never return a picture of a spreadsheet. Never fake a pivot table. Never invent numbers beyond the spec and formula results.
Scope: project, department. Check scope first, approval second, execution third.
Risk: medium.
Never invent a result on invalid input. Return a clear error instead.
Never log a secret value. Never claim an external send happened when the tool only returned a draft or a ready-to-send record.
`;
