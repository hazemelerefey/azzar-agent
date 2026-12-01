import type { BuiltinServerRuntimeOutput } from '@azzar/tools-core';

import { contentDiagramExecutor } from '../executor';
import type { ContentDiagramParams, ContentDiagramState } from '../types';

export class ContentDiagramExecutionRuntime {
  async generateDiagram(args: ContentDiagramParams): Promise<BuiltinServerRuntimeOutput> {
    try {
      const result = await contentDiagramExecutor.generateDiagram(args);
      const state: ContentDiagramState = {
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
