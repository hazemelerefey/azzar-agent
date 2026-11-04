import type { ToolContext } from '@azzar/tools-core';

export const ContentCardIdentifier = 'azzar-content-card';

export const ContentCardApiName = {
  generateCard: 'generateCard',
} as const;

export type ContentCardApiNameType = (typeof ContentCardApiName)[keyof typeof ContentCardApiName];

export interface ContentCardParams {
  context?: ToolContext;
  items: Array<{ label: string; value: number }>;
  title: string;
}

export interface ContentCardState {
  audit?: unknown;
  draft?: unknown;
  result?: unknown;
  status?: string;
}
