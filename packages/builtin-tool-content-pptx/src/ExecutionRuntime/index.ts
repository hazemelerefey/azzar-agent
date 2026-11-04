import type { BuiltinServerRuntimeOutput } from '@azzar/tools-core';

import { contentPptxExecutor } from '../executor';
import type { ContentPptxParams, ContentPptxState } from '../types';

export class ContentPptxExecutionRuntime {
  async generatePresentation(args: ContentPptxParams): Promise<BuiltinServerRuntimeOutput> {
    try {
      const result = await contentPptxExecutor.generatePresentation(args);
      const state: ContentPptxState = {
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
