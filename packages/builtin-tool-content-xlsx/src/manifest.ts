import type { BuiltinToolManifest } from '@azzar/tools-core';

import { systemPrompt } from './systemRole';
import { ContentXlsxApiName, ContentXlsxIdentifier } from './types';

export const ContentXlsxManifest: BuiltinToolManifest = {
  api: [
    {
      description:
        'Generate a native XLSX with real cells, real formulas, and a native chart. Real pivot tables are not included.',
      name: ContentXlsxApiName.generateWorkbook,
      parameters: {
        additionalProperties: false,
        properties: {
          title: {
            description: 'Workbook title.',
            type: 'string',
          },
          sheets: {
            description: 'Sheets with headers and rows. A cell starting with = is a formula.',
            type: 'array',
            items: {
              type: 'object',
            },
          },
          chart: {
            description: 'Optional native bar chart spec.',
            type: 'object',
          },
        },
        required: ['title', 'sheets'],
        type: 'object',
      },
    },
  ],
  identifier: ContentXlsxIdentifier,
  meta: {
    avatar: 'A',
    description:
      'Generate a native XLSX with real cells, real formulas, and a native chart. Real pivot tables are not included.',
    readme:
      'Turn a JSON workbook spec into a native XLSX with real cells, real SUM and AVERAGE formulas with cached values, and a native Office chart when a chart spec is given.',
    title: 'Content XLSX',
  },
  systemRole: systemPrompt,
  type: 'builtin',
};
