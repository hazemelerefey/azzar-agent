import type { ToolContext } from '@azzar/tools-core';

export const ContentDiagramIdentifier = 'azzar-content-diagram';

export const ContentDiagramApiName = {
  generateDiagram: 'generateDiagram',
} as const;

export type ContentDiagramApiNameType =
  (typeof ContentDiagramApiName)[keyof typeof ContentDiagramApiName];

export interface ContentDiagramParams {
  context?: ToolContext;
  edges?: Array<{ from: string; to: string }>;
  nodes: Array<{ id: string; label: string }>;
}

export interface ContentDiagramState {
  audit?: unknown;
  draft?: unknown;
  result?: unknown;
  status?: string;
}
