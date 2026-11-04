import type { ToolContext } from '@azzar/tools-core';

export const OutputFormatterIdentifier = 'azzar-output-formatter';

export const OutputFormatterApiName = {
  formatText: 'formatText',
} as const;

export type OutputFormatterApiNameType =
  (typeof OutputFormatterApiName)[keyof typeof OutputFormatterApiName];

export interface OutputFormatterParams {
  context?: ToolContext;
  enabled?: boolean;
  text: string;
}

export interface OutputFormatterState {
  audit?: unknown;
  draft?: unknown;
  result?: unknown;
  status?: string;
}
