import { describe, expect, it } from 'vitest';

import {
  bytesToBase64,
  checkScope,
  createZip,
  formatOutputText,
  isApproved,
  pausedDraft,
  redactSecrets,
} from './index';

describe('azzar-tools-core', () => {
  it('denies a scope that is not granted', () => {
    const denied = checkScope({ grantedScopes: ['project'] }, ['department'], 'azzar-test');
    expect(denied).not.toBeNull();
    expect(denied?.success).toBe(false);
    expect(denied?.error?.type).toBe('ScopeDenied');
  });
  it('allows an unscoped test context', () => {
    expect(checkScope(undefined, ['department'], 'azzar-test')).toBeNull();
  });
  it('returns a paused draft, not an execution, when approval is missing', () => {
    const paused = pausedDraft('azzar-test', undefined, { subject: 'draft' });
    expect(paused.success).toBe(false);
    expect(paused.error?.type).toBe('ApprovalPaused');
    expect(paused.state?.status).toBe('paused');
  });
  it('reads approval flags', () => {
    expect(isApproved({ approvalGranted: true })).toBe(true);
    expect(isApproved({ automationApproved: true })).toBe(true);
    expect(isApproved({})).toBe(false);
  });
  it('redacts secret values from audit data', () => {
    const redacted = redactSecrets({ apiKey: 'secret-123', name: 'ok' }) as Record<string, unknown>;
    expect(redacted.apiKey).toBe('[redacted]');
    expect(redacted.name).toBe('ok');
  });
  it('writes a stored ZIP with a PK header', () => {
    const bytes = createZip({ 'hello.txt': 'hello' });
    expect(bytes[0]).toBe(0x50);
    expect(bytes[1]).toBe(0x4b);
    expect(bytesToBase64(bytes).startsWith('UEs')).toBe(true);
  });
  it('isolates a Latin term in a mixed paragraph and leaves pure text alone', () => {
    const mixed = formatOutputText('هذا تقرير عن Visual Studio Code اليوم');
    expect(mixed).toContain('Visual Studio Code');
    expect(mixed.includes('\u2066')).toBe(true);
    expect(formatOutputText('This is English only')).toBe('This is English only');
    expect(formatOutputText('هذا عربي فقط')).toBe('هذا عربي فقط');
    expect(formatOutputText(mixed)).toBe(mixed);
  });
  it('leaves code fences and URLs untouched', () => {
    const input = 'اقرأ https://example.com/docs ثم ```code Visual Studio Code```';
    const out = formatOutputText(input);
    expect(out).toContain('https://example.com/docs');
    expect(out).toContain('```code Visual Studio Code```');
  });
});
