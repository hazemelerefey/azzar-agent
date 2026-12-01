import type { ToolContext } from '@azzar/tools-core';

export const ContentChartIdentifier = 'azzar-content-chart';

export const ContentChartApiName = {
  generateChart: 'generateChart',
} as const;

export type ContentChartApiNameType =
  (typeof ContentChartApiName)[keyof typeof ContentChartApiName];

export interface ContentChartParams {
  chartType: string;
  context?: ToolContext;
  data: Array<{ label: string; value: number }>;
}

export interface ContentChartState {
  audit?: unknown;
  draft?: unknown;
  result?: unknown;
  status?: string;
}
