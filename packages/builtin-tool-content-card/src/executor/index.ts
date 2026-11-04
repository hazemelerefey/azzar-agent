import {
  BaseExecutor,
  type BuiltinToolResult,
  checkScope,
  escapeXml,
  type IBuiltinToolExecutor,
  makeAudit,
  validationError,
} from '@azzar/tools-core';

import { ContentCardApiName, ContentCardIdentifier, type ContentCardParams } from '../types';

class ContentCardExecutor
  extends BaseExecutor<typeof ContentCardApiName>
  implements IBuiltinToolExecutor
{
  readonly identifier = ContentCardIdentifier;
  protected readonly apiEnum = ContentCardApiName;

  generateCard = async (params: ContentCardParams): Promise<BuiltinToolResult> => {
    const denied = checkScope(
      params.context,
      ['project', 'department'] as never,
      'azzar-content-card',
    );
    if (denied) return denied;
    if (!params.title || (typeof params.title === 'string' && params.title.trim() === ''))
      return validationError('azzar-content-card', 'title is required');
    if (!params.items || params.items.length === 0)
      return validationError('azzar-content-card', 'items must not be empty');
    const max = Math.max(...params.items.map((i) => i.value));
    if (max <= 0) return validationError('azzar-content-card', 'item values must be positive');
    const bars = params.items
      .map(
        (item, i) =>
          `<rect x="${10 + i * 90}" y="${200 - (item.value / max) * 160}" width="60" height="${(item.value / max) * 160}" fill="#111111"/><text x="${10 + i * 90}" y="220">${escapeXml(item.label)}</text>`,
      )
      .join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="240"><text x="10" y="20">${escapeXml(params.title)}</text>${bars}</svg>`;
    const result = { format: 'svg', items: params.items.length, svg, title: params.title };
    return {
      content: JSON.stringify(result),
      state: {
        audit: makeAudit('azzar-content-card', params.context, 'execute', 'ok'),
        result,
        status: 'ok',
      },
      success: true,
    };
  };
}

export const contentCardExecutor = new ContentCardExecutor();
