import type { ToolContext } from '@azzar/tools-core';

export const ContentVideoIdentifier = 'azzar-content-video';

export const ContentVideoApiName = {
  generateVideoSpec: 'generateVideoSpec',
} as const;

export type ContentVideoApiNameType =
  (typeof ContentVideoApiName)[keyof typeof ContentVideoApiName];

export interface ContentVideoParams {
  context?: ToolContext;
  scenes: Array<{ title: string; durationSeconds: number }>;
  title: string;
}

export interface ContentVideoState {
  audit?: unknown;
  draft?: unknown;
  result?: unknown;
  status?: string;
}
