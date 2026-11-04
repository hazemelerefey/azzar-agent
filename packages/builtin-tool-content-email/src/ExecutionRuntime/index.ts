import type { BuiltinServerRuntimeOutput } from '@azzar/tools-core';

import { contentEmailExecutor } from '../executor';
import type { ContentEmailParams, ContentEmailState } from '../types';

export class ContentEmailExecutionRuntime {
  async generateEmail(args: ContentEmailParams): Promise<BuiltinServerRuntimeOutput> {
    try {
      const result = await contentEmailExecutor.generateEmail(args);
      const state: ContentEmailState = {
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
