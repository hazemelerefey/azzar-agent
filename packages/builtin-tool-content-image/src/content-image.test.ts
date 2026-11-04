import { describe, expect, it } from 'vitest';

import { contentImageExecutor } from './executor';

const happy = {
  prompt: 'A clean product card on a neutral background',
  width: 1024,
  height: 1024,
  style: 'minimal',
};

describe('azzar-content-image', () => {
  it('happy path', async () => {
    const result = await contentImageExecutor.generateImageSpec(happy as never);
    expect(result.success).toBe(true);
    expect((result.state?.result as any).isPhoto).toBe(false);
    expect((result.state?.result as any).width).toBe(1024);
  });
  it('invalid input returns a clear error, not an invented result', async () => {
    const bad = { ...happy, width: -1 } as never;
    const result = await contentImageExecutor.generateImageSpec(bad);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ValidationError');
  });
  it('scope denial blocks a call outside granted scope', async () => {
    const result = await contentImageExecutor.generateImageSpec({
      ...happy,
      context: { grantedScopes: ['__none__'] },
    } as never);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ScopeDenied');
  });
  it('never claims a live send', async () => {
    const result = await contentImageExecutor.generateImageSpec(happy as never);
    expect(result.state?.status).not.toBe('sent');
    expect(result.content).not.toContain('"sent":true');
  });
  it('low or medium risk work does not pause for approval', async () => {
    const result = await contentImageExecutor.generateImageSpec(happy as never);
    expect(result.success).toBe(true);
  });
});
