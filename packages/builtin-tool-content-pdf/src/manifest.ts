import type { BuiltinToolManifest } from '@azzar/tools-core';

import { systemPrompt } from './systemRole';
import { ContentPdfApiName, ContentPdfIdentifier } from './types';

export const ContentPdfManifest: BuiltinToolManifest = {
  api: [
    {
      description:
        'Generate a designed PDF from a declarative spec with a title, headings, and wrapped paragraphs.',
      name: ContentPdfApiName.generatePdf,
      parameters: {
        additionalProperties: false,
        properties: {
          title: {
            description: 'PDF title.',
            type: 'string',
          },
          sections: {
            description: 'Sections with a heading and paragraphs.',
            type: 'array',
            items: {
              type: 'object',
            },
          },
        },
        required: ['title', 'sections'],
        type: 'object',
      },
    },
  ],
  identifier: ContentPdfIdentifier,
  meta: {
    avatar: 'A',
    description:
      'Generate a designed PDF from a declarative spec with a title, headings, and wrapped paragraphs.',
    readme:
      'Turn a declarative document spec into a real, multi-page PDF with wrapped text, so no line overflows the page.',
    title: 'Content PDF',
  },
  systemRole: systemPrompt,
  type: 'builtin',
};
