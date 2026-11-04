import { describe, expect, it } from 'vitest';

import { contentVideoExecutor } from './executor';

const happy = {
  title: 'Launch Teaser',
  scenes: [
    {
      title: 'Opening',
      durationSeconds: 5,
    },
    {
      title: 'Product',
      durationSeconds: 5,
    },
  ],
};

describe('azzar-content-video', () => {
  it('happy path', async () => {
    const result = await contentVideoExecutor.generateVideoSpec(happy as never);
    expect(result.success).toBe(true);
    expect((result.state?.result as any).fps).toBe(60);
    expect((result.state?.result as any).frames).toBe(600);
  });
  it('invalid input returns a clear error, not an invented result', async () => {
    const bad = { ...happy, scenes: [] } as never;
    const result = await contentVideoExecutor.generateVideoSpec(bad);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ValidationError');
  });
  it('scope denial blocks a call outside granted scope', async () => {
    const result = await contentVideoExecutor.generateVideoSpec({
      ...happy,
      context: { grantedScopes: ['__none__'] },
    } as never);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ScopeDenied');
  });
  it('never claims a live send', async () => {
    const result = await contentVideoExecutor.generateVideoSpec(happy as never);
    expect(result.state?.status).not.toBe('sent');
    expect(result.content).not.toContain('"sent":true');
  });
  it('low or medium risk work does not pause for approval', async () => {
    const result = await contentVideoExecutor.generateVideoSpec(happy as never);
    expect(result.success).toBe(true);
  });
});
