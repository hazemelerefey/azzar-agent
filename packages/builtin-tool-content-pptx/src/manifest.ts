import type { BuiltinToolManifest } from '@azzar/tools-core';

import { systemPrompt } from './systemRole';
import { ContentPptxApiName, ContentPptxIdentifier } from './types';

export const ContentPptxManifest: BuiltinToolManifest = {
  api: [
    {
      description:
        'Generate a native editable PPTX from a JSON deck spec. Every slide is editable text, not a slide image.',
      name: ContentPptxApiName.generatePresentation,
      parameters: {
        additionalProperties: false,
        properties: {
          title: {
            description: 'Deck title.',
            type: 'string',
          },
          slides: {
            description: 'Slides with a title and bullet lines.',
            type: 'array',
            items: {
              type: 'object',
            },
          },
        },
        required: ['title', 'slides'],
        type: 'object',
      },
    },
  ],
  identifier: ContentPptxIdentifier,
  meta: {
    avatar: 'A',
    description:
      'Generate a native editable PPTX from a JSON deck spec. Every slide is editable text, not a slide image.',
    readme:
      'Turn a JSON deck spec into a native, editable PPTX with editable titles and bullets on every slide.',
    title: 'Content PPTX',
  },
  systemRole: systemPrompt,
  type: 'builtin',
};
