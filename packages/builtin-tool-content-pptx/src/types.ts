import type { ToolContext } from '@azzar/tools-core';

export const ContentPptxIdentifier = 'azzar-content-pptx';

export const ContentPptxApiName = {
  generatePresentation: 'generatePresentation',
} as const;

export type ContentPptxApiNameType = (typeof ContentPptxApiName)[keyof typeof ContentPptxApiName];

export interface ContentPptxParams {
  context?: ToolContext;
  slides: Array<{ title: string; bullets: string[] }>;
  title: string;
}

export interface ContentPptxState {
  audit?: unknown;
  draft?: unknown;
  result?: unknown;
  status?: string;
}
