import type { BuiltinServerRuntimeOutput } from '@azzar/tools-core';

import { contentDocxExecutor } from '../executor';
import type { ContentDocxParams, ContentDocxState } from '../types';

export class ContentDocxExecutionRuntime {
  async generateDocument(args: ContentDocxParams): Promise<BuiltinServerRuntimeOutput> {
    try {
      const result = await contentDocxExecutor.generateDocument(args);
      const state: ContentDocxState = {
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
