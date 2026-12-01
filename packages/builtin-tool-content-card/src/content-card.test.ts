import { describe, expect, it } from 'vitest';

import { contentCardExecutor } from './executor';

const happy = {
  title: 'Weekly Sales',
  items: [
    {
      label: 'Mon',
      value: 10,
    },
    {
      label: 'Tue',
      value: 20,
    },
    {
      label: 'Wed',
      value: 15,
    },
  ],
};

describe('azzar-content-card', () => {
  it('happy path', async () => {
    const result = await contentCardExecutor.generateCard(happy as never);
    expect(result.success).toBe(true);
    expect((result.state?.result as any).items).toBe(3);
    expect((result.state?.result as any).svg).toContain('<svg');
  });
  it('invalid input returns a clear error, not an invented result', async () => {
    const bad = { ...happy, items: [] } as never;
    const result = await contentCardExecutor.generateCard(bad);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ValidationError');
  });
  it('scope denial blocks a call outside granted scope', async () => {
    const result = await contentCardExecutor.generateCard({
      ...happy,
      context: { grantedScopes: ['__none__'] },
    } as never);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ScopeDenied');
  });
  it('never claims a live send', async () => {
    const result = await contentCardExecutor.generateCard(happy as never);
    expect(result.state?.status).not.toBe('sent');
    expect(result.content).not.toContain('"sent":true');
  });
  it('low or medium risk work does not pause for approval', async () => {
    const result = await contentCardExecutor.generateCard(happy as never);
    expect(result.success).toBe(true);
  });
});
