import {
  BaseExecutor,
  type BuiltinToolResult,
  checkScope,
  escapeXml,
  type IBuiltinToolExecutor,
  makeAudit,
  validationError,
} from '@azzar/tools-core';

import { ContentImageApiName, ContentImageIdentifier, type ContentImageParams } from '../types';

class ContentImageExecutor
  extends BaseExecutor<typeof ContentImageApiName>
  implements IBuiltinToolExecutor
{
  readonly identifier = ContentImageIdentifier;
  protected readonly apiEnum = ContentImageApiName;

  generateImageSpec = async (params: ContentImageParams): Promise<BuiltinToolResult> => {
    const denied = checkScope(
      params.context,
      ['project', 'department'] as never,
      'azzar-content-image',
    );
    if (denied) return denied;
    if (!params.prompt || (typeof params.prompt === 'string' && params.prompt.trim() === ''))
      return validationError('azzar-content-image', 'prompt is required');
    if (params.width <= 0 || params.height <= 0)
      return validationError('azzar-content-image', 'width and height must be positive');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${params.width}" height="${params.height}"><rect width="100%" height="100%" fill="#eeeeee"/><text x="20" y="40">${escapeXml(params.prompt.slice(0, 80))}</text></svg>`;
    const result = {
      format: 'svg',
      height: params.height,
      isPhoto: false,
      note: 'Generated placeholder specification only. A real image model is connected at integration, not here.',
      prompt: params.prompt,
      style: params.style,
      svg,
      width: params.width,
    };
    return {
      content: JSON.stringify(result),
      state: {
        audit: makeAudit('azzar-content-image', params.context, 'execute', 'ok'),
        result,
        status: 'ok',
      },
      success: true,
    };
  };
}

export const contentImageExecutor = new ContentImageExecutor();
