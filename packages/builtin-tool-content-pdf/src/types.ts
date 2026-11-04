import type { ToolContext } from '@azzar/tools-core';

export const ContentPdfIdentifier = 'azzar-content-pdf';

export const ContentPdfApiName = {
  generatePdf: 'generatePdf',
} as const;

export type ContentPdfApiNameType = (typeof ContentPdfApiName)[keyof typeof ContentPdfApiName];

export interface ContentPdfParams {
  context?: ToolContext;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  title: string;
}

export interface ContentPdfState {
  audit?: unknown;
  draft?: unknown;
  result?: unknown;
  status?: string;
}
