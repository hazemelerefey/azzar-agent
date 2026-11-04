import type { ToolContext } from '@azzar/tools-core';

export const ContentXlsxIdentifier = 'azzar-content-xlsx';

export const ContentXlsxApiName = {
  generateWorkbook: 'generateWorkbook',
} as const;

export type ContentXlsxApiNameType = (typeof ContentXlsxApiName)[keyof typeof ContentXlsxApiName];

export interface ContentXlsxParams {
  chart?: { title: string; categories: string[]; values: number[] };
  context?: ToolContext;
  sheets: Array<{ name: string; headers: string[]; rows: Array<Array<string | number>> }>;
  title: string;
}

export interface ContentXlsxState {
  audit?: unknown;
  draft?: unknown;
  result?: unknown;
  status?: string;
}
