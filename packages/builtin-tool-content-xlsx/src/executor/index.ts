import {
  BaseExecutor,
  type BuiltinToolResult,
  bytesToBase64,
  checkScope,
  createZip,
  escapeXml,
  type IBuiltinToolExecutor,
  makeAudit,
  validationError,
} from '@azzar/tools-core';

import { ContentXlsxApiName, ContentXlsxIdentifier, type ContentXlsxParams } from '../types';

class ContentXlsxExecutor
  extends BaseExecutor<typeof ContentXlsxApiName>
  implements IBuiltinToolExecutor
{
  readonly identifier = ContentXlsxIdentifier;
  protected readonly apiEnum = ContentXlsxApiName;

  generateWorkbook = async (params: ContentXlsxParams): Promise<BuiltinToolResult> => {
    const denied = checkScope(
      params.context,
      ['project', 'department'] as never,
      'azzar-content-xlsx',
    );
    if (denied) return denied;
    if (!params.title || (typeof params.title === 'string' && params.title.trim() === ''))
      return validationError('azzar-content-xlsx', 'title is required');
    if (!params.sheets || params.sheets.length === 0)
      return validationError('azzar-content-xlsx', 'sheets must not be empty');
    const sheet = params.sheets[0];
    if (!sheet.headers || sheet.headers.length === 0)
      return validationError('azzar-content-xlsx', 'sheet headers must not be empty');
    const colLetter = (n: number): string => String.fromCharCode(65 + n);
    const colIndex = (letter: string): number => letter.charCodeAt(0) - 65;
    const cellValue = (rowIndex: number, col: number): number | null => {
      const value = sheet.rows[rowIndex]?.[col];
      return typeof value === 'number' ? value : null;
    };
    const evalFormula = (formula: string): number | null => {
      const sumMatch = /^SUM\(([A-Z])(\d+):([A-Z])(\d+)\)$/.exec(formula);
      if (sumMatch && sumMatch[1] === sumMatch[3]) {
        const col = colIndex(sumMatch[1]);
        let total = 0;
        for (let r = Number(sumMatch[2]); r <= Number(sumMatch[4]); r += 1) {
          const value = cellValue(r - 2, col);
          if (value !== null) total += value;
        }
        return total;
      }
      const avgMatch = /^AVERAGE\(([A-Z])(\d+):([A-Z])(\d+)\)$/.exec(formula);
      if (avgMatch && avgMatch[1] === avgMatch[3]) {
        const col = colIndex(avgMatch[1]);
        let total = 0;
        let count = 0;
        for (let r = Number(avgMatch[2]); r <= Number(avgMatch[4]); r += 1) {
          const value = cellValue(r - 2, col);
          if (value !== null) {
            total += value;
            count += 1;
          }
        }
        return count > 0 ? total / count : null;
      }
      return null;
    };
    const cellXml = (row: Array<string | number>, r: number): string =>
      row
        .map((cell, c) => {
          if (typeof cell === 'string' && cell.startsWith('=')) {
            const formula = cell.slice(1);
            const computed = evalFormula(formula);
            if (computed === null) return '';
            return `<c r="${colLetter(c)}${r + 2}"><f>${escapeXml(formula)}</f><v>${computed}</v></c>`;
          }
          if (typeof cell === 'number') return `<c r="${colLetter(c)}${r + 2}"><v>${cell}</v></c>`;
          if (typeof cell === 'string' && cell !== '')
            return `<c r="${colLetter(c)}${r + 2}" t="inlineStr"><is><t>${escapeXml(cell)}</t></is></c>`;
          return `<c r="${colLetter(c)}${r + 2}"/>`;
        })
        .join('');
    const rowsXml = sheet.rows
      .map((row, r) => `<row r="${r + 2}">${cellXml(row, r)}</row>`)
      .join('');
    const headerXml = `<row r="1">${sheet.headers.map((h, c) => `<c r="${colLetter(c)}1" t="inlineStr"><is><t>${escapeXml(h)}</t></is></c>`).join('')}</row>`;
    const hasChart = Boolean(params.chart);
    const drawingRef = hasChart ? '<drawing r:id="rId1"/>' : '';
    const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetData>${headerXml}${rowsXml}</sheetData>${drawingRef}</worksheet>`;
    const files: Record<string, string> = {
      '[Content_Types].xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>${hasChart ? '<Override PartName="/xl/charts/chart1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/><Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>' : ''}</Types>`,
      '_rels/.rels': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      'xl/_rels/workbook.xml.rels': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`,
      'xl/workbook.xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${escapeXml(sheet.name)}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
      'xl/worksheets/sheet1.xml': sheetXml,
    };
    if (hasChart && params.chart) {
      const categories = params.chart.categories
        .map((c: string) => `<c><v>${escapeXml(c)}</v></c>`)
        .join('');
      const values = params.chart.values.map((v: number) => `<c><v>${v}</v></c>`).join('');
      files['xl/charts/chart1.xml'] =
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart><c:title><c:tx><c:rich><a:bodyPr xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"/><a:p xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:r><a:t>${escapeXml(params.chart.title)}</a:t></a:r></a:p></c:rich></c:tx></c:title><c:plotArea><c:barChart><c:barDir val="col"/><c:ser><c:cat><c:strRef><c:strCache><c:ptCount val="${params.chart.categories.length}"/>${categories}</c:strCache></c:strRef></c:cat><c:val><c:numRef><c:numCache><c:ptCount val="${params.chart.values.length}"/>${values}</c:numCache></c:numRef></c:val></c:ser></c:barChart></c:plotArea></c:chart></c:chartSpace>`;
      files['xl/drawings/drawing1.xml'] =
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><xdr:twoCellAnchor><xdr:from><xdr:col>0</xdr:col><xdr:row>0</xdr:row></xdr:from><xdr:to><xdr:col>10</xdr:col><xdr:row>20</xdr:row></xdr:to><xdr:graphicFrame><xdr:nvGraphicFramePr><xdr:cNvPr id="2" name="Chart 1"/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" r:id="rId1"/></a:graphicData></a:graphic></xdr:graphicFrame></xdr:twoCellAnchor></xdr:wsDr>`;
      files['xl/worksheets/_rels/sheet1.xml.rels'] =
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing1.xml"/></Relationships>`;
      files['xl/drawings/_rels/drawing1.xml.rels'] =
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart" Target="../charts/chart1.xml"/></Relationships>`;
    }
    const base64 = bytesToBase64(createZip(files));
    const totals: Record<string, number> = {};
    sheet.headers.forEach((header, c) => {
      const values = sheet.rows
        .map((row) => row[c])
        .filter((v): v is number => typeof v === 'number');
      if (values.length > 0) totals[header] = values.reduce((a, b) => a + b, 0);
    });
    const result = {
      base64,
      chart: hasChart,
      format: 'xlsx',
      pivots: false,
      pivotNote: 'Real pivot tables are a GridCraft job, not faked here.',
      rows: sheet.rows.length,
      sheets: params.sheets.length,
      title: params.title,
      totals,
    };
    return {
      content: JSON.stringify(result),
      state: {
        audit: makeAudit('azzar-content-xlsx', params.context, 'execute', 'ok'),
        result,
        status: 'ok',
      },
      success: true,
    };
  };
}

export const contentXlsxExecutor = new ContentXlsxExecutor();
