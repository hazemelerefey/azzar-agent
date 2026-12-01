import type { BuiltinServerRuntimeOutput } from '@azzar/tools-core';

import { contentCardExecutor } from '../executor';
import type { ContentCardParams, ContentCardState } from '../types';

export class ContentCardExecutionRuntime {
  async generateCard(args: ContentCardParams): Promise<BuiltinServerRuntimeOutput> {
    try {
      const result = await contentCardExecutor.generateCard(args);
      const state: ContentCardState = {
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
