export type Base = 'A' | 'T' | 'C' | 'G';

export interface BaseToken {
  base: Base;
  hexColor: string;
  cssVar: string;
}

const BASE_TABLE: readonly BaseToken[] = [
  { base: 'A', hexColor: '#4ADE80', cssVar: 'var(--base-a)' },
  { base: 'T', hexColor: '#F87171', cssVar: 'var(--base-t)' },
  { base: 'C', hexColor: '#60A5FA', cssVar: 'var(--base-c)' },
  { base: 'G', hexColor: '#FACC15', cssVar: 'var(--base-g)' },
] as const;

export function sha256ToSequence(sha256Hex: string, length = 44): BaseToken[] {
  const clean = (sha256Hex || '').replace(/[^0-9a-fA-F]/g, '');
  const out: BaseToken[] = [];
  for (let i = 0; i < clean.length && out.length < length; i++) {
    const nibble = parseInt(clean[i], 16);
    out.push(BASE_TABLE[(nibble >> 2) & 0b11]);
    if (out.length < length) {
      out.push(BASE_TABLE[nibble & 0b11]);
    }
  }
  while (out.length < length) {
    out.push(BASE_TABLE[out.length % 4]);
  }
  return out;
}

export function humanizeVerdict(verdict: string): string {
  switch (verdict) {
    case 'CERTIFIED_CITOGENESIS':
      return 'Certified citogenesis';
    case 'CIRCULAR_TEXTUAL_ECHO':
      return 'Circular echo';
    case 'STAGE_1_OPEN_ECHO':
      return 'Open echo (no return found)';
    case 'TRAP_F_PARTIAL_OR_DRIFTED_REF':
      return 'Mismatched footnote';
    case 'TRAP_A_ANACHRONISTIC_CITE':
      return 'Earlier source';
    case 'NEEDS_REVIEW':
      return 'Evidence inconclusive';
    default:
      return verdict.replaceAll('_', ' ').toLowerCase();
  }
}
