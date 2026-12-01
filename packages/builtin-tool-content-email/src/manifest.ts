import type { BuiltinToolManifest } from '@azzar/tools-core';

import { systemPrompt } from './systemRole';
import { ContentEmailApiName, ContentEmailIdentifier } from './types';

export const ContentEmailManifest: BuiltinToolManifest = {
  api: [
    {
      description:
        'Generate email and newsletter HTML content from a section spec. This builds content only, it does not send email.',
      name: ContentEmailApiName.generateEmail,
      parameters: {
        additionalProperties: false,
        properties: {
          subject: {
            description: 'Email subject.',
            type: 'string',
          },
          sections: {
            description: 'Email sections.',
            type: 'array',
            items: {
              type: 'object',
            },
          },
        },
        required: ['subject', 'sections'],
        type: 'object',
      },
    },
  ],
  identifier: ContentEmailIdentifier,
  meta: {
    avatar: 'A',
    description:
      'Generate email and newsletter HTML content from a section spec. This builds content only, it does not send email.',
    readme:
      'Turn sections into email HTML with per-section direction, inline button styles, and bidi-formatted mixed Arabic/English text.',
    title: 'Content Email',
  },
  systemRole: systemPrompt,
  type: 'builtin',
};
