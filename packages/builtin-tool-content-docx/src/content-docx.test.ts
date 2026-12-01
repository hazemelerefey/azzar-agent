import { describe, expect, it } from 'vitest';

import { contentDocxExecutor } from './executor';

const happy = {
  title: 'Report',
  paragraphs: [
    {
      text: 'Summary',
      heading: true,
    },
    {
      text: 'This is the body text.',
    },
  ],
};

describe('azzar-content-docx', () => {
  it('happy path', async () => {
    const result = await contentDocxExecutor.generateDocument(happy as never);
    expect(result.success).toBe(true);
    expect((result.state?.result as any).paragraphs).toBe(2);
    expect((result.state?.result as any).base64.startsWith('UEs')).toBe(true);
  });
  it('invalid input returns a clear error, not an invented result', async () => {
    const bad = { ...happy, paragraphs: [] } as never;
    const result = await contentDocxExecutor.generateDocument(bad);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ValidationError');
  });
  it('scope denial blocks a call outside granted scope', async () => {
    const result = await contentDocxExecutor.generateDocument({
      ...happy,
      context: { grantedScopes: ['__none__'] },
    } as never);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ScopeDenied');
  });
  it('never claims a live send', async () => {
    const result = await contentDocxExecutor.generateDocument(happy as never);
    expect(result.state?.status).not.toBe('sent');
    expect(result.content).not.toContain('"sent":true');
  });
  it('low or medium risk work does not pause for approval', async () => {
    const result = await contentDocxExecutor.generateDocument(happy as never);
    expect(result.success).toBe(true);
  });
});
