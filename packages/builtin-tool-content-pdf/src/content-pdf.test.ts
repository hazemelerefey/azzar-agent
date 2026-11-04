import { describe, expect, it } from 'vitest';

import { contentPdfExecutor } from './executor';

const happy = {
  title: 'Annual Report',
  sections: [
    {
      heading: 'Summary',
      paragraphs: ['Revenue grew this year and costs were held steady.'],
    },
  ],
};

describe('azzar-content-pdf', () => {
  it('happy path', async () => {
    const result = await contentPdfExecutor.generatePdf(happy as never);
    expect(result.success).toBe(true);
    expect((result.state?.result as any).pages).toBeGreaterThanOrEqual(1);
    expect((result.state?.result as any).base64.startsWith('JVBERi0')).toBe(true);
  });
  it('invalid input returns a clear error, not an invented result', async () => {
    const bad = { ...happy, sections: [] } as never;
    const result = await contentPdfExecutor.generatePdf(bad);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ValidationError');
  });
  it('scope denial blocks a call outside granted scope', async () => {
    const result = await contentPdfExecutor.generatePdf({
      ...happy,
      context: { grantedScopes: ['__none__'] },
    } as never);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ScopeDenied');
  });
  it('never claims a live send', async () => {
    const result = await contentPdfExecutor.generatePdf(happy as never);
    expect(result.state?.status).not.toBe('sent');
    expect(result.content).not.toContain('"sent":true');
  });
  it('low or medium risk work does not pause for approval', async () => {
    const result = await contentPdfExecutor.generatePdf(happy as never);
    expect(result.success).toBe(true);
  });
});
