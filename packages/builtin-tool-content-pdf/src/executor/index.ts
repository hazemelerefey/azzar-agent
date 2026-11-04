import {
  BaseExecutor,
  type BuiltinToolResult,
  bytesToBase64,
  checkScope,
  type IBuiltinToolExecutor,
  makeAudit,
  validationError,
} from '@azzar/tools-core';

import { ContentPdfApiName, ContentPdfIdentifier, type ContentPdfParams } from '../types';

class ContentPdfExecutor
  extends BaseExecutor<typeof ContentPdfApiName>
  implements IBuiltinToolExecutor
{
  readonly identifier = ContentPdfIdentifier;
  protected readonly apiEnum = ContentPdfApiName;

  generatePdf = async (params: ContentPdfParams): Promise<BuiltinToolResult> => {
    const denied = checkScope(
      params.context,
      ['project', 'department'] as never,
      'azzar-content-pdf',
    );
    if (denied) return denied;
    if (!params.title || (typeof params.title === 'string' && params.title.trim() === ''))
      return validationError('azzar-content-pdf', 'title is required');
    if (!params.sections || params.sections.length === 0)
      return validationError('azzar-content-pdf', 'sections must not be empty');
    const escapePdf = (text: string): string =>
      text.replaceAll('\\', '\\\\').replaceAll('(', '\\(').replaceAll(')', '\\)');
    const wrapText = (text: string, width: number): string[] => {
      const words = text.split(/\s+/).filter(Boolean);
      const lines: string[] = [];
      let current = '';
      for (const word of words) {
        const next = current ? `${current} ${word}` : word;
        if (next.length > width && current) {
          lines.push(current);
          current = word;
        } else {
          current = next;
        }
      }
      if (current) lines.push(current);
      return lines.length > 0 ? lines : [''];
    };
    const hasArabicText = params.sections.some((s) =>
      /[\u0600-\u06FF]/.test(s.heading + ' ' + s.paragraphs.join(' ')),
    );
    const lines: Array<{ size: number; text: string }> = [{ size: 18, text: params.title }];
    for (const section of params.sections) {
      lines.push({ size: 14, text: section.heading });
      for (const paragraph of section.paragraphs) {
        for (const line of wrapText(paragraph, 90)) lines.push({ size: 12, text: line });
      }
    }
    const pages: Array<Array<{ size: number; text: string }>> = [];
    let currentPage: Array<{ size: number; text: string }> = [];
    for (const line of lines) {
      if (currentPage.length >= 40) {
        pages.push(currentPage);
        currentPage = [];
      }
      currentPage.push(line);
    }
    if (currentPage.length > 0) pages.push(currentPage);
    const objects: string[] = ['<< /Type /Catalog /Pages 2 0 R >>'];
    const pageIds = pages.map((_, i) => 3 + i * 2);
    const contentIds = pages.map((_, i) => 4 + i * 2);
    const kids = pageIds.map((id) => `${id} 0 R`).join(' ');
    objects.push(`<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`);
    pages.forEach((page, i) => {
      objects.push(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${3 + pages.length * 2} 0 R >> >> /Contents ${contentIds[i]} 0 R >>`,
      );
      const streamLines = page
        .map(
          (line, j) =>
            `BT /F1 ${line.size} Tf 40 ${800 - j * 18} Td (${escapePdf(line.text)}) Tj ET`,
        )
        .join('\n');
      const stream = `<< /Length ${streamLines.length} >>\nstream\n${streamLines}\nendstream`;
      objects.push(stream);
    });
    const fontId = 3 + pages.length * 2;
    objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    void fontId;
    let pdf = '%PDF-1.4\n';
    const offsets: number[] = [0];
    const encoder = new TextEncoder();
    objects.forEach((obj, i) => {
      offsets.push(encoder.encode(pdf).length);
      pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
    });
    const xrefPos = encoder.encode(pdf).length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= objects.length; i += 1)
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
    const base64 = bytesToBase64(encoder.encode(pdf));
    const result = {
      arabicRendering: hasArabicText ? 'integrationRequired' : 'latinOk',
      base64,
      format: 'pdf',
      note: hasArabicText
        ? 'Arabic text is preserved in the spec and formatted text, but correct Arabic shaping in a rendered PDF needs a font-embedding renderer at integration, with a Cairo or Noto Naskh Arabic font. This writer does not fake shaped Arabic.'
        : 'Latin PDF generated with a standard font.',
      pages: pages.length,
      title: params.title,
    };
    return {
      content: JSON.stringify(result),
      state: {
        audit: makeAudit('azzar-content-pdf', params.context, 'execute', 'ok'),
        result,
        status: 'ok',
      },
      success: true,
    };
  };
}

export const contentPdfExecutor = new ContentPdfExecutor();
