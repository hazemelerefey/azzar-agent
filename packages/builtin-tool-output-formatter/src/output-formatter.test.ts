import { describe, expect, it } from 'vitest';

import { outputFormatterExecutor } from './executor';

const happy = {
  text: 'هذا تقرير عن Visual Studio Code و Machine Learning اليوم',
  enabled: true,
};

describe('azzar-output-formatter', () => {
  it('happy path', async () => {
    const result = await outputFormatterExecutor.formatText(happy as never);
    expect(result.success).toBe(true);
    expect(result.content).toContain('Visual\u00A0Studio\u00A0Code');
    expect(result.content.includes('\u2066')).toBe(true);
    expect((result.state?.result as any).directionCounts.rtl).toBe(1);
  });
  it('invalid input returns a clear error, not an invented result', async () => {
    const bad = { ...happy, text: 123 } as never;
    const result = await outputFormatterExecutor.formatText(bad);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ValidationError');
  });
  it('scope denial blocks a call outside granted scope', async () => {
    const result = await outputFormatterExecutor.formatText({
      ...happy,
      context: { grantedScopes: ['__none__'] },
    } as never);
    expect(result.success).toBe(false);
    expect(result.error?.type).toBe('ScopeDenied');
  });
  it('never claims a live send', async () => {
    const result = await outputFormatterExecutor.formatText(happy as never);
    expect(result.state?.status).not.toBe('sent');
    expect(result.content).not.toContain('"sent":true');
  });
  it('low or medium risk work does not pause for approval', async () => {
    const result = await outputFormatterExecutor.formatText(happy as never);
    expect(result.success).toBe(true);
  });
});

describe('azzar-output-formatter spec cases', () => {
  it('toggle off returns original text', async () => {
    const input = 'هذا تقرير عن Visual Studio Code اليوم';
    const result = await outputFormatterExecutor.formatText({ text: input, enabled: false });
    expect(result.success).toBe(true);
    expect(result.content).toBe(input);
  });
  it('fenced code, inline code, links, and URLs are untouched', async () => {
    const input =
      'اقرأ https://example.com/docs و [دليل](https://example.com/guide) ثم `Visual Studio Code` ثم ```code Visual Studio Code```';
    const result = await outputFormatterExecutor.formatText({ text: input });
    expect(result.content).toContain('https://example.com/docs');
    expect(result.content).toContain('[دليل](https://example.com/guide)');
    expect(result.content).toContain('`Visual Studio Code`');
    expect(result.content).toContain('```code Visual Studio Code```');
  });
  it('pure Arabic and pure English are unchanged, empty and long inputs do not crash', async () => {
    expect((await outputFormatterExecutor.formatText({ text: 'هذا عربي فقط' })).content).toBe(
      'هذا عربي فقط',
    );
    expect((await outputFormatterExecutor.formatText({ text: 'English only here' })).content).toBe(
      'English only here',
    );
    expect((await outputFormatterExecutor.formatText({ text: '' })).content).toBe('');
    const long = 'هذا تقرير عن Machine Learning ' + 'word '.repeat(2000);
    const longResult = await outputFormatterExecutor.formatText({ text: long });
    expect(longResult.success).toBe(true);
    expect(longResult.content.length).toBeGreaterThan(10000);
  });
  it('second pass is unchanged', async () => {
    const first = await outputFormatterExecutor.formatText({
      text: 'هذا تقرير عن Visual Studio Code اليوم',
    });
    const second = await outputFormatterExecutor.formatText({ text: first.content ?? '' });
    expect(second.content).toBe(first.content);
  });
});
