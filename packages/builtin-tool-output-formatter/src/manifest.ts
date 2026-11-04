import type { BuiltinToolManifest } from '@azzar/tools-core';

import { systemPrompt } from './systemRole';
import { OutputFormatterApiName, OutputFormatterIdentifier } from './types';

export const OutputFormatterManifest: BuiltinToolManifest = {
  api: [
    {
      description:
        'Format assistant output text for correct mixed Arabic/English display: wrap Latin runs in bidi isolates, NBSP-join multi-word Latin terms, and normalize paragraph spacing. Does not change wording or meaning.',
      name: OutputFormatterApiName.formatText,
      parameters: {
        additionalProperties: false,
        properties: {
          text: {
            description: 'Assistant text to format.',
            type: 'string',
          },
          enabled: {
            description: 'When false, return text unchanged.',
            type: 'boolean',
          },
        },
        required: ['text'],
        type: 'object',
      },
    },
  ],
  identifier: OutputFormatterIdentifier,
  meta: {
    avatar: 'A',
    description:
      'Format assistant output text for correct mixed Arabic/English display: wrap Latin runs in bidi isolates, NBSP-join multi-word Latin terms, and normalize paragraph spacing. Does not change wording or meaning.',
    readme:
      'Make mixed Arabic/English paragraphs readable at render time, with correct paragraph direction per block, without changing wording, translation, or meaning.',
    title: 'Output Formatter',
  },
  systemRole: systemPrompt,
  type: 'builtin',
};
