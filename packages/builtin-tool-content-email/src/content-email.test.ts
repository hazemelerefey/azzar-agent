import { describe, expect, it } from 'vitest';

import { contentEmailExecutor } from './executor';

const happy = {
  subject: 'Welcome',
  sections: [
    {
      title: 'Hello',
      text: 'Welcome to the new release.',
      buttonText: 'Read more',
      buttonUrl: 'https://example.com/release',
    },
  ],
};

describe('azzar-content-email', () => {
  it('happy path', async () => {
    const result = await contentEmailExecutor.generateEmail(happy as never);
    expect(result.success).toBe(true);
    expect((result.state?.result as any).sent).toBe(false);
    expect((result.state?.result as any).status).toBe('draft');
    expect((result.state?.result as any).html).toContain('Welcome');
  });
  it('invalid input returns a clear error, not an invented result', async () => {
    const bad = { ...happy, sections: [] } as never;
    const result = await contentEmailExecutor.generateEmail(bad);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ValidationError');
  });
  it('scope denial blocks a call outside granted scope', async () => {
    const result = await contentEmailExecutor.generateEmail({
      ...happy,
      context: { grantedScopes: ['__none__'] },
    } as never);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ScopeDenied');
  });
  it('never claims a live send', async () => {
    const result = await contentEmailExecutor.generateEmail(happy as never);
    expect(result.state?.status).not.toBe('sent');
    expect(result.content).not.toContain('"sent":true');
  });
  it('low or medium risk work does not pause for approval', async () => {
    const result = await contentEmailExecutor.generateEmail(happy as never);
    expect(result.success).toBe(true);
  });
});
