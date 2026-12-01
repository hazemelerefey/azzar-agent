import type { ToolContext } from '@azzar/tools-core';

export const ContentImageIdentifier = 'azzar-content-image';

export const ContentImageApiName = {
  generateImageSpec: 'generateImageSpec',
} as const;

export type ContentImageApiNameType =
  (typeof ContentImageApiName)[keyof typeof ContentImageApiName];

export interface ContentImageParams {
  context?: ToolContext;
  height: number;
  prompt: string;
  style?: string;
  width: number;
}

export interface ContentImageState {
  audit?: unknown;
  draft?: unknown;
  result?: unknown;
  status?: string;
}
