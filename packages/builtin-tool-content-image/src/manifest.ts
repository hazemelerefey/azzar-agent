import type { BuiltinToolManifest } from '@azzar/tools-core';

import { systemPrompt } from './systemRole';
import { ContentImageApiName, ContentImageIdentifier } from './types';

export const ContentImageManifest: BuiltinToolManifest = {
  api: [
    {
      description:
        'Generate an image specification and preview placeholder. No paid model is called at runtime, and a generated image is labelled generated.',
      name: ContentImageApiName.generateImageSpec,
      parameters: {
        additionalProperties: false,
        properties: {
          prompt: {
            description: 'Image prompt.',
            type: 'string',
          },
          width: {
            description: 'Image width in pixels.',
            type: 'number',
          },
          height: {
            description: 'Image height in pixels.',
            type: 'number',
          },
          style: {
            description: 'Image style, if any.',
            type: 'string',
          },
        },
        required: ['prompt', 'width', 'height'],
        type: 'object',
      },
    },
  ],
  identifier: ContentImageIdentifier,
  meta: {
    avatar: 'A',
    description:
      'Generate an image specification and preview placeholder. No paid model is called at runtime, and a generated image is labelled generated.',
    readme:
      'Turn an image prompt and size into a checked specification and an SVG preview placeholder, ready for a connected image model at integration.',
    title: 'Content Image',
  },
  systemRole: systemPrompt,
  type: 'builtin',
};
