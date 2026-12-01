import {
  BaseExecutor,
  type BuiltinToolResult,
  checkScope,
  directionForBlock,
  escapeXml,
  formatOutputText,
  type IBuiltinToolExecutor,
  makeAudit,
  validationError,
} from '@azzar/tools-core';

import { ContentEmailApiName, ContentEmailIdentifier, type ContentEmailParams } from '../types';

class ContentEmailExecutor
  extends BaseExecutor<typeof ContentEmailApiName>
  implements IBuiltinToolExecutor
{
  readonly identifier = ContentEmailIdentifier;
  protected readonly apiEnum = ContentEmailApiName;

  generateEmail = async (params: ContentEmailParams): Promise<BuiltinToolResult> => {
    const denied = checkScope(
      params.context,
      ['project', 'department'] as never,
      'azzar-content-email',
    );
    if (denied) return denied;
    if (!params.subject || (typeof params.subject === 'string' && params.subject.trim() === ''))
      return validationError('azzar-content-email', 'subject is required');
    if (!params.sections || params.sections.length === 0)
      return validationError('azzar-content-email', 'sections must not be empty');
    const sectionsHtml = params.sections
      .map((section) => {
        const direction = directionForBlock(section.text);
        const formatted = formatOutputText(section.text, true);
        const button =
          section.buttonText && section.buttonUrl
            ? `<p><a href="${escapeXml(section.buttonUrl)}" style="background:#111111;color:#ffffff;padding:10px 16px;text-decoration:none;">${escapeXml(section.buttonText)}</a></p>`
            : '';
        return `<div dir="${direction === 'rtl' ? 'rtl' : 'ltr'}"><h2>${escapeXml(section.title)}</h2><p>${escapeXml(formatted)}</p>${button}</div>`;
      })
      .join('\n');
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeXml(params.subject)}</title></head><body>${sectionsHtml}</body></html>`;
    const result = {
      html,
      sections: params.sections.length,
      sent: false,
      status: 'draft',
      subject: params.subject,
    };
    return {
      content: JSON.stringify(result),
      state: {
        audit: makeAudit('azzar-content-email', params.context, 'execute', 'ok'),
        result,
        status: 'draft',
      },
      success: true,
    };
  };
}

export const contentEmailExecutor = new ContentEmailExecutor();
