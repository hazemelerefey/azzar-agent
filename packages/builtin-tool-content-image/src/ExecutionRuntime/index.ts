import type { BuiltinServerRuntimeOutput } from '@azzar/tools-core';

import { contentImageExecutor } from '../executor';
import type { ContentImageParams, ContentImageState } from '../types';

export class ContentImageExecutionRuntime {
  async generateImageSpec(args: ContentImageParams): Promise<BuiltinServerRuntimeOutput> {
    try {
      const result = await contentImageExecutor.generateImageSpec(args);
      const state: ContentImageState = {
        audit: result.state?.audit,
        draft: result.state?.draft,
        result: result.state?.result,
        status: result.state?.status as string | undefined,
      };
      return { content: result.content || '', state, success: result.success };
    } catch (error) {
      return {
        content: error instanceof Error ? error.message : String(error),
        error,
        success: false,
      };
    }
  }
}
