import type { BuiltinToolManifest } from '@azzar/tools-core';

import { systemPrompt } from './systemRole';
import { ContentChartApiName, ContentChartIdentifier } from './types';

export const ContentChartManifest: BuiltinToolManifest = {
  api: [
    {
      description:
        'Generate a chart SVG from data, with the data table in the result, so values can be checked exactly.',
      name: ContentChartApiName.generateChart,
      parameters: {
        additionalProperties: false,
        properties: {
          chartType: {
            description: 'bar or line.',
            type: 'string',
            enum: ['bar', 'line'],
          },
          data: {
            description: 'Labelled numeric data.',
            type: 'array',
            items: {
              type: 'object',
            },
          },
        },
        required: ['chartType', 'data'],
        type: 'object',
      },
    },
  ],
  identifier: ContentChartIdentifier,
  meta: {
    avatar: 'A',
    description:
      'Generate a chart SVG from data, with the data table in the result, so values can be checked exactly.',
    readme:
      'Turn labelled numeric data into a bar or line SVG chart, with the original data table returned alongside it.',
    title: 'Content Chart',
  },
  systemRole: systemPrompt,
  type: 'builtin',
};
