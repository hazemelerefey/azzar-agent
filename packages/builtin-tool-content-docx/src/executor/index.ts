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

import { ContentDocxApiName, ContentDocxIdentifier, type ContentDocxParams } from '../types';

class ContentDocxExecutor
  extends BaseExecutor<typeof ContentDocxApiName>
  implements IBuiltinToolExecutor
{
  readonly identifier = ContentDocxIdentifier;
  protected readonly apiEnum = ContentDocxApiName;

  generateDocument = async (params: ContentDocxParams): Promise<BuiltinToolResult> => {
    const denied = checkScope(
      params.context,
      ['project', 'department'] as never,
      'azzar-content-docx',
    );
    if (denied) return denied;
    if (!params.title || (typeof params.title === 'string' && params.title.trim() === ''))
      return validationError('azzar-content-docx', 'title is required');
    if (!params.paragraphs || params.paragraphs.length === 0)
      return validationError('azzar-content-docx', 'paragraphs must not be empty');
    const bodyXml = params.paragraphs
      .map((p) =>
        p.heading
          ? `<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>${escapeXml(p.text)}</w:t></w:r></w:p>`
          : `<w:p><w:r><w:t>${escapeXml(p.text)}</w:t></w:r></w:p>`,
      )
      .join('');
    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${bodyXml}</w:body></w:document>`;
    const files: Record<string, string> = {
      '[Content_Types].xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`,
      '_rels/.rels': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
      'word/document.xml': documentXml,
    };
    const base64 = bytesToBase64(createZip(files));
    const result = {
      base64,
      format: 'docx',
      paragraphs: params.paragraphs.length,
      title: params.title,
    };
    return {
      content: JSON.stringify(result),
      state: {
        audit: makeAudit('azzar-content-docx', params.context, 'execute', 'ok'),
        result,
        status: 'ok',
      },
      success: true,
    };
  };
}

export const contentDocxExecutor = new ContentDocxExecutor();
