import type { BuiltinServerRuntimeOutput } from '@azzar/tools-core';

import { outputFormatterExecutor } from '../executor';
import type { OutputFormatterParams, OutputFormatterState } from '../types';

export class OutputFormatterExecutionRuntime {
  async formatText(args: OutputFormatterParams): Promise<BuiltinServerRuntimeOutput> {
    try {
      const result = await outputFormatterExecutor.formatText(args);
      const state: OutputFormatterState = {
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
