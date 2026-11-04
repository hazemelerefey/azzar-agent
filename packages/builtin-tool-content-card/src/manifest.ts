import type { BuiltinToolManifest } from '@azzar/tools-core';

import { systemPrompt } from './systemRole';
import { ContentCardApiName, ContentCardIdentifier } from './types';

export const ContentCardManifest: BuiltinToolManifest = {
  api: [
    {
      description:
        'Generate an SVG infographic, card, or tile from a JSON visual spec, with values that match the spec.',
      name: ContentCardApiName.generateCard,
      parameters: {
        additionalProperties: false,
        properties: {
          title: {
            description: 'Card title.',
            type: 'string',
          },
          items: {
            description: 'Labelled values for the bars.',
            type: 'array',
            items: {
              type: 'object',
            },
          },
        },
        required: ['title', 'items'],
        type: 'object',
      },
    },
  ],
  identifier: ContentCardIdentifier,
  meta: {
    avatar: 'A',
    description:
      'Generate an SVG infographic, card, or tile from a JSON visual spec, with values that match the spec.',
    readme:
      'Turn a title and labelled values into a clean SVG card or infographic with bars scaled to the largest value.',
    title: 'Content Card',
  },
  systemRole: systemPrompt,
  type: 'builtin',
};
