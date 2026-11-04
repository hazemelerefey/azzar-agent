import {
  BaseExecutor,
  type BuiltinToolResult,
  checkScope,
  escapeXml,
  type IBuiltinToolExecutor,
  makeAudit,
  validationError,
} from '@azzar/tools-core';

import {
  ContentDiagramApiName,
  ContentDiagramIdentifier,
  type ContentDiagramParams,
} from '../types';

class ContentDiagramExecutor
  extends BaseExecutor<typeof ContentDiagramApiName>
  implements IBuiltinToolExecutor
{
  readonly identifier = ContentDiagramIdentifier;
  protected readonly apiEnum = ContentDiagramApiName;

  generateDiagram = async (params: ContentDiagramParams): Promise<BuiltinToolResult> => {
    const denied = checkScope(
      params.context,
      ['project', 'department'] as never,
      'azzar-content-diagram',
    );
    if (denied) return denied;
    if (!params.nodes || params.nodes.length === 0)
      return validationError('azzar-content-diagram', 'nodes must not be empty');
    const ids = new Set(params.nodes.map((n) => n.id));
    for (const edge of params.edges ?? []) {
      if (!ids.has(edge.from) || !ids.has(edge.to))
        return validationError('azzar-content-diagram', 'edge refers to an unknown node');
    }
    const boxes = params.nodes
      .map(
        (node, i) =>
          `<rect x="${10 + i * 150}" y="40" width="120" height="40" fill="none" stroke="#111111"/><text x="${20 + i * 150}" y="65">${escapeXml(node.label)}</text>`,
      )
      .join('');
    const lines = (params.edges ?? [])
      .map((edge) => {
        const from = params.nodes.findIndex((n) => n.id === edge.from);
        const to = params.nodes.findIndex((n) => n.id === edge.to);
        return `<line x1="${130 + from * 150}" y1="60" x2="${10 + to * 150}" y2="60" stroke="#111111"/>`;
      })
      .join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="140">${boxes}${lines}</svg>`;
    const result = {
      edges: (params.edges ?? []).length,
      format: 'svg',
      nodes: params.nodes.length,
      source: params,
      svg,
    };
    return {
      content: JSON.stringify(result),
      state: {
        audit: makeAudit('azzar-content-diagram', params.context, 'execute', 'ok'),
        result,
        status: 'ok',
      },
      success: true,
    };
  };
}

export const contentDiagramExecutor = new ContentDiagramExecutor();
