import type { ToolContext } from '@azzar/tools-core';

export const ContentEmailIdentifier = 'azzar-content-email';

export const ContentEmailApiName = {
  generateEmail: 'generateEmail',
} as const;

export type ContentEmailApiNameType =
  (typeof ContentEmailApiName)[keyof typeof ContentEmailApiName];

export interface ContentEmailParams {
  context?: ToolContext;
  sections: Array<{ title: string; text: string; buttonText?: string; buttonUrl?: string }>;
  subject: string;
}

export interface ContentEmailState {
  audit?: unknown;
  draft?: unknown;
  result?: unknown;
  status?: string;
}
