import type { BuiltinToolManifest } from '@azzar/tools-core';

import { systemPrompt } from './systemRole';
import { ContentVideoApiName, ContentVideoIdentifier } from './types';

export const ContentVideoManifest: BuiltinToolManifest = {
  api: [
    {
      description:
        'Generate a video timeline specification at 60fps from scenes. No paid render runs at runtime.',
      name: ContentVideoApiName.generateVideoSpec,
      parameters: {
        additionalProperties: false,
        properties: {
          title: {
            description: 'Video title.',
            type: 'string',
          },
          scenes: {
            description: 'Scenes with durations in seconds.',
            type: 'array',
            items: {
              type: 'object',
            },
          },
        },
        required: ['title', 'scenes'],
        type: 'object',
      },
    },
  ],
  identifier: ContentVideoIdentifier,
  meta: {
    avatar: 'A',
    description:
      'Generate a video timeline specification at 60fps from scenes. No paid render runs at runtime.',
    readme:
      'Turn scenes into a checked timeline at 60fps, with total duration and frame count, ready for an FFmpeg render at integration.',
    title: 'Content Video',
  },
  systemRole: systemPrompt,
  type: 'builtin',
};
