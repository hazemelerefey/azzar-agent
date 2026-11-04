import type { BuiltinToolManifest } from '@azzar/tools-core';

import { systemPrompt } from './systemRole';
import { ContentDiagramApiName, ContentDiagramIdentifier } from './types';

export const ContentDiagramManifest: BuiltinToolManifest = {
  api: [
    {
      description:
        'Generate an SVG diagram from a text spec of nodes and edges, keeping the source spec with the output.',
      name: ContentDiagramApiName.generateDiagram,
      parameters: {
        additionalProperties: false,
        properties: {
          nodes: {
            description: 'Diagram nodes.',
            type: 'array',
            items: {
              type: 'object',
            },
          },
          edges: {
            description: 'Edges between node ids.',
            type: 'array',
            items: {
              type: 'object',
            },
          },
        },
        required: ['nodes'],
        type: 'object',
      },
    },
  ],
  identifier: ContentDiagramIdentifier,
  meta: {
    avatar: 'A',
    description:
      'Generate an SVG diagram from a text spec of nodes and edges, keeping the source spec with the output.',
    readme:
      'Turn nodes and edges into a readable SVG diagram with labels that do not overlap the canvas.',
    title: 'Content Diagram',
  },
  systemRole: systemPrompt,
  type: 'builtin',
};
