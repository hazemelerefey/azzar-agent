import {
  BaseExecutor,
  type BuiltinToolResult,
  checkScope,
  type IBuiltinToolExecutor,
  makeAudit,
  validationError,
} from '@azzar/tools-core';

import { ContentVideoApiName, ContentVideoIdentifier, type ContentVideoParams } from '../types';

class ContentVideoExecutor
  extends BaseExecutor<typeof ContentVideoApiName>
  implements IBuiltinToolExecutor
{
  readonly identifier = ContentVideoIdentifier;
  protected readonly apiEnum = ContentVideoApiName;

  generateVideoSpec = async (params: ContentVideoParams): Promise<BuiltinToolResult> => {
    const denied = checkScope(
      params.context,
      ['project', 'department'] as never,
      'azzar-content-video',
    );
    if (denied) return denied;
    if (!params.title || (typeof params.title === 'string' && params.title.trim() === ''))
      return validationError('azzar-content-video', 'title is required');
    if (!params.scenes || params.scenes.length === 0)
      return validationError('azzar-content-video', 'scenes must not be empty');
    let totalSeconds = 0;
    for (const scene of params.scenes) {
      if (scene.durationSeconds <= 0)
        return validationError('azzar-content-video', 'scene duration must be positive');
      totalSeconds += scene.durationSeconds;
    }
    const result = {
      fps: 60,
      frames: totalSeconds * 60,
      note: 'Timeline specification at 60fps. MP4 rendering uses FFmpeg at integration, not a paid service here.',
      scenes: params.scenes,
      title: params.title,
      totalSeconds,
    };
    return {
      content: JSON.stringify(result),
      state: {
        audit: makeAudit('azzar-content-video', params.context, 'execute', 'ok'),
        result,
        status: 'ok',
      },
      success: true,
    };
  };
}

export const contentVideoExecutor = new ContentVideoExecutor();
