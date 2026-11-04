import type { BuiltinServerRuntimeOutput } from '@azzar/tools-core';

import { contentVideoExecutor } from '../executor';
import type { ContentVideoParams, ContentVideoState } from '../types';

export class ContentVideoExecutionRuntime {
  async generateVideoSpec(args: ContentVideoParams): Promise<BuiltinServerRuntimeOutput> {
    try {
      const result = await contentVideoExecutor.generateVideoSpec(args);
      const state: ContentVideoState = {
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
