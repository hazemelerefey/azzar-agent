import type { BuiltinServerRuntimeOutput } from '@azzar/tools-core';

import { contentChartExecutor } from '../executor';
import type { ContentChartParams, ContentChartState } from '../types';

export class ContentChartExecutionRuntime {
  async generateChart(args: ContentChartParams): Promise<BuiltinServerRuntimeOutput> {
    try {
      const result = await contentChartExecutor.generateChart(args);
      const state: ContentChartState = {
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
