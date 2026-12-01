import {
  BaseExecutor,
  type BuiltinToolResult,
  checkScope,
  escapeXml,
  type IBuiltinToolExecutor,
  makeAudit,
  validationError,
} from '@azzar/tools-core';

import { ContentChartApiName, ContentChartIdentifier, type ContentChartParams } from '../types';

class ContentChartExecutor
  extends BaseExecutor<typeof ContentChartApiName>
  implements IBuiltinToolExecutor
{
  readonly identifier = ContentChartIdentifier;
  protected readonly apiEnum = ContentChartApiName;

  generateChart = async (params: ContentChartParams): Promise<BuiltinToolResult> => {
    const denied = checkScope(
      params.context,
      ['project', 'department'] as never,
      'azzar-content-chart',
    );
    if (denied) return denied;
    if (!params.data || params.data.length === 0)
      return validationError('azzar-content-chart', 'data must not be empty');
    if (params.chartType !== 'bar' && params.chartType !== 'line')
      return validationError('azzar-content-chart', 'chartType must be bar or line');
    const max = Math.max(...params.data.map((d) => d.value));
    if (max <= 0) return validationError('azzar-content-chart', 'data values must be positive');
    const points = params.data
      .map((d, i) => `${10 + i * 80},${200 - (d.value / max) * 160}`)
      .join(' ');
    const labels = params.data
      .map(
        (d, i) =>
          `<text x="${10 + i * 80}" y="220">${escapeXml(d.label)}</text><text x="${10 + i * 80}" y="${190 - (d.value / max) * 160}">${d.value}</text>`,
      )
      .join('');
    const svg =
      params.chartType === 'line'
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="240"><polyline points="${points}" fill="none" stroke="#111111"/>${labels}</svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="240">${params.data.map((d, i) => `<rect x="${10 + i * 80}" y="${200 - (d.value / max) * 160}" width="50" height="${(d.value / max) * 160}" fill="#111111"/>`).join('')}${labels}</svg>`;
    const total = params.data.reduce((a, b) => a + b.value, 0);
    const result = { chartType: params.chartType, data: params.data, format: 'svg', svg, total };
    return {
      content: JSON.stringify(result),
      state: {
        audit: makeAudit('azzar-content-chart', params.context, 'execute', 'ok'),
        result,
        status: 'ok',
      },
      success: true,
    };
  };
}

export const contentChartExecutor = new ContentChartExecutor();
