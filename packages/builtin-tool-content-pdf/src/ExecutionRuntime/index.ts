import type { BuiltinServerRuntimeOutput } from '@azzar/tools-core';

import { contentPdfExecutor } from '../executor';
import type { ContentPdfParams, ContentPdfState } from '../types';

export class ContentPdfExecutionRuntime {
  async generatePdf(args: ContentPdfParams): Promise<BuiltinServerRuntimeOutput> {
    try {
      const result = await contentPdfExecutor.generatePdf(args);
      const state: ContentPdfState = {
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
