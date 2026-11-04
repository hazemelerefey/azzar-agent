import type { ToolContext } from '@azzar/tools-core';

export const ContentDocxIdentifier = 'azzar-content-docx';

export const ContentDocxApiName = {
  generateDocument: 'generateDocument',
} as const;

export type ContentDocxApiNameType = (typeof ContentDocxApiName)[keyof typeof ContentDocxApiName];

export interface ContentDocxParams {
  context?: ToolContext;
  paragraphs: Array<{ text: string; heading?: boolean }>;
  title: string;
}

export interface ContentDocxState {
  audit?: unknown;
  draft?: unknown;
  result?: unknown;
  status?: string;
}
