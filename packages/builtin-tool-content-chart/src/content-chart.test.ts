import { describe, expect, it } from 'vitest';

import { contentChartExecutor } from './executor';

const happy = {
  chartType: 'bar',
  data: [
    {
      label: 'Jan',
      value: 10,
    },
    {
      label: 'Feb',
      value: 20,
    },
    {
      label: 'Mar',
      value: 30,
    },
  ],
};

describe('azzar-content-chart', () => {
  it('happy path', async () => {
    const result = await contentChartExecutor.generateChart(happy as never);
    expect(result.success).toBe(true);
    expect((result.state?.result as any).total).toBe(60);
    expect((result.state?.result as any).data.length).toBe(3);
  });
  it('invalid input returns a clear error, not an invented result', async () => {
    const bad = { ...happy, data: [] } as never;
    const result = await contentChartExecutor.generateChart(bad);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ValidationError');
  });
  it('scope denial blocks a call outside granted scope', async () => {
    const result = await contentChartExecutor.generateChart({
      ...happy,
      context: { grantedScopes: ['__none__'] },
    } as never);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ScopeDenied');
  });
  it('never claims a live send', async () => {
    const result = await contentChartExecutor.generateChart(happy as never);
    expect(result.state?.status).not.toBe('sent');
    expect(result.content).not.toContain('"sent":true');
  });
  it('low or medium risk work does not pause for approval', async () => {
    const result = await contentChartExecutor.generateChart(happy as never);
    expect(result.success).toBe(true);
  });
});
