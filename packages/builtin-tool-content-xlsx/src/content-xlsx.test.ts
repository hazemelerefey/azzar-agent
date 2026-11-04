import { describe, expect, it } from 'vitest';

import { contentXlsxExecutor } from './executor';

const happy = {
  title: 'Sales',
  sheets: [
    {
      name: 'Sales',
      headers: ['Product', 'Amount'],
      rows: [
        ['Widget', 100],
        ['Gadget', 150],
        ['Total', '=SUM(B2:B3)'],
      ],
    },
  ],
  chart: {
    title: 'Sales',
    categories: ['Widget', 'Gadget'],
    values: [100, 150],
  },
};

describe('azzar-content-xlsx', () => {
  it('happy path', async () => {
    const result = await contentXlsxExecutor.generateWorkbook(happy as never);
    expect(result.success).toBe(true);
    expect((result.state?.result as any).totals.Amount).toBe(250);
    expect((result.state?.result as any).chart).toBe(true);
    expect((result.state?.result as any).pivots).toBe(false);
    expect((result.state?.result as any).base64.startsWith('UEs')).toBe(true);
  });
  it('invalid input returns a clear error, not an invented result', async () => {
    const bad = { ...happy, sheets: [] } as never;
    const result = await contentXlsxExecutor.generateWorkbook(bad);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ValidationError');
  });
  it('scope denial blocks a call outside granted scope', async () => {
    const result = await contentXlsxExecutor.generateWorkbook({
      ...happy,
      context: { grantedScopes: ['__none__'] },
    } as never);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ScopeDenied');
  });
  it('never claims a live send', async () => {
    const result = await contentXlsxExecutor.generateWorkbook(happy as never);
    expect(result.state?.status).not.toBe('sent');
    expect(result.content).not.toContain('"sent":true');
  });
  it('low or medium risk work does not pause for approval', async () => {
    const result = await contentXlsxExecutor.generateWorkbook(happy as never);
    expect(result.success).toBe(true);
  });
});
