// AZZAR tools core. Standalone shim for the AZZAR repo types.
// At integration, Antigravity replaces the import source in each package
// from this core with '@azzar/types' and the repo BaseExecutor. The shapes
// below mirror the Calculator package's usage: identifier, api names,
// BuiltinToolResult with content / state / success / error.

export type RiskLevel = 'low' | 'medium' | 'high';
export type DataScope = 'global' | 'department' | 'project' | 'mission' | 'individual';
export type ApprovalState =
  'notRequired' | 'paused' | 'approved' | 'rejected' | 'automationApproved';

export interface ToolContext {
  actor?: string;
  approvalGranted?: boolean;
  automationApproved?: boolean;
  department?: string;
  grantedScopes?: DataScope[];
  missionId?: string;
  projectId?: string;
  sharingAllowed?: boolean;
}

export interface ToolResult {
  content: string;
  error?: { message: string; type: string };
  state?: Record<string, unknown>;
  success: boolean;
}

export interface BuiltinToolResult extends ToolResult {}

export interface BuiltinServerRuntimeOutput {
  content: string;
  deferred?: boolean;
  error?: any;
  state?: any;
  success: boolean;
}

export interface AuditRecord {
  action: string;
  actor: string;
  missionId: string;
  result: string;
  timestamp: string;
  toolId: string;
}

export interface DraftResult {
  approvalQuestion: string;
  draft: unknown;
  status: 'draft' | 'paused';
}

export interface ParameterSchema {
  additionalProperties: false;
  properties: Record<string, unknown>;
  required: string[];
  type: 'object';
}

export interface BuiltinToolManifest {
  api: Array<{ description: string; name: string; parameters: ParameterSchema }>;
  identifier: string;
  meta: { avatar: string; description: string; readme: string; title: string };
  systemRole: string;
  type: 'builtin';
}

export interface IBuiltinToolExecutor {
  getApiNames: () => string[];
  hasApi: (apiName: string) => boolean;
}

export abstract class BaseExecutor<
  ApiEnum extends Record<string, string>,
> implements IBuiltinToolExecutor {
  abstract readonly identifier: string;
  protected abstract readonly apiEnum: ApiEnum;
  getApiNames(): string[] {
    return Object.values(this.apiEnum) as string[];
  }
  hasApi(apiName: string): boolean {
    return (Object.values(this.apiEnum) as string[]).includes(apiName);
  }
}

const SECRET_KEYS = new Set([
  'secret',
  'password',
  'token',
  'apikey',
  'apiKey',
  'key',
  'byokKey',
  'privateKey',
]);

export function redactSecrets(value: unknown): unknown {
  if (Array.isArray(value)) return value.map((item) => redactSecrets(item));
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      out[key] = SECRET_KEYS.has(key) ? '[redacted]' : redactSecrets(item);
    }
    return out;
  }
  return value;
}

export function makeAudit(
  toolId: string,
  context: ToolContext | undefined,
  action: string,
  result: string,
): AuditRecord {
  return {
    action,
    actor: context?.actor ?? 'unknown',
    missionId: context?.missionId ?? 'none',
    result,
    timestamp: new Date().toISOString(),
    toolId,
  };
}

export function checkScope(
  context: ToolContext | undefined,
  allowed: DataScope[],
  toolId: string,
): ToolResult | null {
  if (!context) return null;
  if (!context.grantedScopes || context.grantedScopes.length === 0) return null;
  const ok = context.grantedScopes.some((scope) => allowed.includes(scope));
  if (ok) return null;
  return {
    content: `Scope denied for ${toolId}: granted scopes do not include any of ${allowed.join(', ')}.`,
    error: { message: 'Scope denied', type: 'ScopeDenied' },
    state: { audit: makeAudit(toolId, context, 'scopeCheck', 'denied'), status: 'scopeDenied' },
    success: false,
  };
}

export function pausedDraft(
  toolId: string,
  context: ToolContext | undefined,
  draft: unknown,
): ToolResult {
  const result: DraftResult = {
    approvalQuestion: 'Send this now, or automate this type of action going forward?',
    draft,
    status: 'paused',
  };
  return {
    content: JSON.stringify(result),
    error: {
      message: 'Approval required: draft created, execution paused.',
      type: 'ApprovalPaused',
    },
    state: {
      audit: makeAudit(toolId, context, 'approvalGate', 'paused'),
      draft,
      status: 'paused',
    },
    success: false,
  };
}

export function isApproved(context: ToolContext | undefined): boolean {
  if (!context) return false;
  return context.approvalGranted === true || context.automationApproved === true;
}

export function validationError(toolId: string, message: string): ToolResult {
  return {
    content: message,
    error: { message, type: 'ValidationError' },
    state: { status: 'validationError' },
    success: false,
  };
}

export function deterministicId(prefix: string, input: unknown): string {
  const text = typeof input === 'string' ? input : JSON.stringify(input ?? '');
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `${prefix}-${(hash >>> 0).toString(16).padStart(8, '0')}`;
}

export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const CRC_TABLE: number[] = (() => {
  const table: number[] = [];
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table.push(c >>> 0);
  }
  return table;
})();

export function crc32(data: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of data) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

// Minimal ZIP writer, stored (no compression), no dependency. Used by the
// native DOCX, PPTX and XLSX generators so files are real Office packages.
export function createZip(files: Record<string, string>): Uint8Array {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;
  for (const [name, content] of Object.entries(files)) {
    const nameBytes = encoder.encode(name);
    const data = encoder.encode(content);
    const crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0, true);
    local.setUint16(8, 0, true);
    local.setUint16(10, 0, true);
    local.setUint16(12, 0, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, nameBytes.length, true);
    local.setUint16(28, 0, true);
    const localBytes = new Uint8Array(local.buffer);
    localParts.push(localBytes, nameBytes, data);
    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    central.setUint16(6, 20, true);
    central.setUint16(8, 0, true);
    central.setUint16(10, 0, true);
    central.setUint16(12, 0, true);
    central.setUint16(14, 0, true);
    central.setUint32(16, crc, true);
    central.setUint32(20, data.length, true);
    central.setUint32(24, data.length, true);
    central.setUint16(28, nameBytes.length, true);
    central.setUint16(30, 0, true);
    central.setUint16(32, 0, true);
    central.setUint16(34, 0, true);
    central.setUint16(36, 0, true);
    central.setUint32(38, 0, true);
    central.setUint32(42, offset, true);
    centralParts.push(new Uint8Array(central.buffer), nameBytes);
    offset += 30 + nameBytes.length + data.length;
  }
  const centralStart = offset;
  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, Object.keys(files).length, true);
  end.setUint16(10, Object.keys(files).length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, centralStart, true);
  end.setUint16(20, 0, true);
  const all = [...localParts, ...centralParts, new Uint8Array(end.buffer)];
  const total = all.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(total);
  let pos = 0;
  for (const part of all) {
    out.set(part, pos);
    pos += part.length;
  }
  return out;
}

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export function isArabicChar(char: string): boolean {
  const code = char.codePointAt(0) ?? 0;
  return (
    (code >= 0x0600 && code <= 0x06ff) ||
    (code >= 0x0750 && code <= 0x077f) ||
    (code >= 0x08a0 && code <= 0x08ff) ||
    (code >= 0xfb50 && code <= 0xfdff) ||
    (code >= 0xfe70 && code <= 0xfeff)
  );
}

export function hasArabic(text: string): boolean {
  return [...text].some((char) => isArabicChar(char));
}

export function hasLatin(text: string): boolean {
  return /[A-Z]/i.test(text);
}

export function directionForBlock(text: string): 'rtl' | 'ltr' | 'neutral' {
  for (const char of text) {
    if (isArabicChar(char)) return 'rtl';
    if (/[A-Z]/i.test(char)) return 'ltr';
  }
  return 'neutral';
}

const LRI = '\u2066';
const PDI = '\u2069';
const NBSP = ' ';
const LATIN_RUN = /[A-Z][A-Z0-9 .,/:;&'’+]*[A-Z0-9]|[A-Z]/gi;

// Port of bidi_fix-reference.py, per spec Addendum v1.1.
// Only mixed Arabic/Latin paragraphs change. Pure Arabic and pure English
// are byte-for-byte unchanged. Protected segments are left untouched.
export function formatOutputText(input: string, enabled = true): string {
  if (!enabled || input === '') return input;
  const paragraphs = input.split('\n\n');
  const formatted = paragraphs.map((paragraph) => formatParagraph(paragraph));
  return formatted
    .join('\n\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/u, ''))
    .join('\n')
    .replaceAll(/\n{3,}/gu, '\n\n');
}

function formatParagraph(paragraph: string): string {
  if (!hasArabic(paragraph) || !hasLatin(paragraph)) return paragraph;
  const segments = splitProtected(paragraph);
  return segments
    .map((segment) =>
      segment.protected
        ? segment.text
        : segment.text.replaceAll(LATIN_RUN, (match) => LRI + match.replaceAll(' ', NBSP) + PDI),
    )
    .join('');
}

interface Segment {
  protected: boolean;
  text: string;
}

function splitProtected(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  const pushProse = (text: string): void => {
    if (text) segments.push({ protected: false, text });
  };
  while (i < input.length) {
    if (input.startsWith('```', i)) {
      const end = input.indexOf('```', i + 3);
      const close = end === -1 ? input.length : end + 3;
      segments.push({ protected: true, text: input.slice(i, close) });
      i = close;
      continue;
    }
    if (input[i] === '`') {
      const end = input.indexOf('`', i + 1);
      const newline = input.indexOf('\n', i + 1);
      if (end !== -1 && (newline === -1 || end < newline)) {
        segments.push({ protected: true, text: input.slice(i, end + 1) });
        i = end + 1;
        continue;
      }
    }
    if (input[i] === '\u2066') {
      const end = input.indexOf('\u2069', i + 1);
      const close = end === -1 ? input.length : end + 1;
      segments.push({ protected: true, text: input.slice(i, close) });
      i = close;
      continue;
    }
    const linkMatch = /!?\[[^\]]*\]\([^)]+\)/u.exec(input.slice(i));
    if (linkMatch && linkMatch.index === 0) {
      segments.push({ protected: true, text: linkMatch[0] });
      i += linkMatch[0].length;
      continue;
    }
    const urlMatch = /https?:\/\/[^ \t\n<>\])]+/u.exec(input.slice(i));
    if (urlMatch && urlMatch.index === 0) {
      segments.push({ protected: true, text: urlMatch[0] });
      i += urlMatch[0].length;
      continue;
    }
    // Consume one prose run up to the next protected opener.
    let j = i + 1;
    while (j < input.length) {
      if (
        input.startsWith('```', j) ||
        input[j] === '`' ||
        input[j] === '\u2066' ||
        input.startsWith('http://', j) ||
        input.startsWith('https://', j)
      ) {
        break;
      }
      j += 1;
    }
    pushProse(input.slice(i, j));
    i = j;
  }
  return segments;
}
