import type { BuiltinServerRuntimeOutput } from '@azzar/tools-core';

import { contentXlsxExecutor } from '../executor';
import type { ContentXlsxParams, ContentXlsxState } from '../types';

export class ContentXlsxExecutionRuntime {
  async generateWorkbook(args: ContentXlsxParams): Promise<BuiltinServerRuntimeOutput> {
    try {
      const result = await contentXlsxExecutor.generateWorkbook(args);
      const state: ContentXlsxState = {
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
