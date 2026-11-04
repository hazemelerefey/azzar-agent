import type { BuiltinToolManifest } from '@azzar/tools-core';

import { systemPrompt } from './systemRole';
import { ContentDocxApiName, ContentDocxIdentifier } from './types';

export const ContentDocxManifest: BuiltinToolManifest = {
  api: [
    {
      description:
        'Generate a native editable DOCX from a JSON document spec with headings and paragraphs.',
      name: ContentDocxApiName.generateDocument,
      parameters: {
        additionalProperties: false,
        properties: {
          title: {
            description: 'Document title.',
            type: 'string',
          },
          paragraphs: {
            description: 'Paragraphs, with heading flags.',
            type: 'array',
            items: {
              type: 'object',
            },
          },
        },
        required: ['title', 'paragraphs'],
        type: 'object',
      },
    },
  ],
  identifier: ContentDocxIdentifier,
  meta: {
    avatar: 'A',
    description:
      'Generate a native editable DOCX from a JSON document spec with headings and paragraphs.',
    readme:
      'Turn a JSON document spec into a native, editable DOCX with real headings and paragraph text.',
    title: 'Content DOCX',
  },
  systemRole: systemPrompt,
  type: 'builtin',
};
