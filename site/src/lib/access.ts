// Archive access, kept in the reader's browser (honor system). Storage can be missing or blocked
// (private browsing, some embedded views), so every read and write is guarded; without storage the
// reader simply gets the free meter again on each visit.
import { FREE_ARCHIVE_STORIES, FREE_WINDOW_DAYS } from '../data/paywall';

const ACCESS_KEY = 'uvo-archive-access';
const READS_KEY = 'uvo-archive-reads';
const DAY = 24 * 60 * 60 * 1000;

export type Access = { kind: 'paid' | 'free'; at: number };
type Read = { id: string; at: number };

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}

export function getAccess(): Access | null {
  const a = load<Access | null>(ACCESS_KEY, null);
  return a && (a.kind === 'paid' || a.kind === 'free') ? a : null;
}

export function grantAccess(kind: Access['kind']) {
  const current = getAccess();
  if (current?.kind === 'paid' && kind === 'free') return; // never downgrade a payer
  save(ACCESS_KEY, { kind, at: Date.now() });
  document.documentElement.classList.remove('is-gated', 'is-archive-gated');
}

/** Picks up ?archive=paid from the Stripe redirect, then removes it from the address bar. */
export function claimPaymentRedirect(): boolean {
  try {
    const u = new URL(location.href);
    if (u.searchParams.get('archive') !== 'paid') return false;
    grantAccess('paid');
    u.searchParams.delete('archive');
    history.replaceState(null, '', u.pathname + u.search + u.hash);
    return true;
  } catch {
    return false;
  }
}

function recentReads(): Read[] {
  const cutoff = Date.now() - FREE_WINDOW_DAYS * DAY;
  return load<Read[]>(READS_KEY, []).filter(r => r && typeof r.id === 'string' && r.at > cutoff);
}

/**
 * Records a metered story view. Re-reading a story already counted is free.
 * Returns which free story this is (1-based), or null if the meter is used up.
 */
export function countMeteredRead(storyId: string): { n: number; total: number } | null {
  const reads = recentReads();
  const seen = reads.findIndex(r => r.id === storyId);
  if (seen >= 0) return { n: seen + 1, total: FREE_ARCHIVE_STORIES };
  if (reads.length >= FREE_ARCHIVE_STORIES) return null;
  reads.push({ id: storyId, at: Date.now() });
  save(READS_KEY, reads);
  return { n: reads.length, total: FREE_ARCHIVE_STORIES };
}
