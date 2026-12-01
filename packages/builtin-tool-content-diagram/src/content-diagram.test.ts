import { describe, expect, it } from 'vitest';

import { contentDiagramExecutor } from './executor';

const happy = {
  nodes: [
    {
      id: 'a',
      label: 'Start',
    },
    {
      id: 'b',
      label: 'Build',
    },
    {
      id: 'c',
      label: 'Ship',
    },
  ],
  edges: [
    {
      from: 'a',
      to: 'b',
    },
    {
      from: 'b',
      to: 'c',
    },
  ],
};

describe('azzar-content-diagram', () => {
  it('happy path', async () => {
    const result = await contentDiagramExecutor.generateDiagram(happy as never);
    expect(result.success).toBe(true);
    expect((result.state?.result as any).nodes).toBe(3);
    expect((result.state?.result as any).svg).toContain('<svg');
  });
  it('invalid input returns a clear error, not an invented result', async () => {
    const bad = { ...happy, nodes: [] } as never;
    const result = await contentDiagramExecutor.generateDiagram(bad);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ValidationError');
  });
  it('scope denial blocks a call outside granted scope', async () => {
    const result = await contentDiagramExecutor.generateDiagram({
      ...happy,
      context: { grantedScopes: ['__none__'] },
    } as never);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ScopeDenied');
  });
  it('never claims a live send', async () => {
    const result = await contentDiagramExecutor.generateDiagram(happy as never);
    expect(result.state?.status).not.toBe('sent');
    expect(result.content).not.toContain('"sent":true');
  });
  it('low or medium risk work does not pause for approval', async () => {
    const result = await contentDiagramExecutor.generateDiagram(happy as never);
    expect(result.success).toBe(true);
  });
});
