// Derived collections for each page, mirroring the prototype's selection rules
// so no headline appears twice on the homepage.
import { ARCHIVE_RAW, IN_DEPTH, CITY_LONGFORM, CITY_BRIEFS, IN_FOCUS as IN_FOCUS_RAW } from './content';
import POSTS from './posts.json';
import type { RawStory, Story } from './types';
import { CURRENT_ISSUE } from './print';

/** Squarespace-era stories, then posts added since from Canva (scripts/add-post.ts). */
const ALL_RAW: RawStory[] = [...ARCHIVE_RAW, ...POSTS];

export { IN_DEPTH, CITY_LONGFORM, CITY_BRIEFS, BLOTTER, FORUM, OPINION } from './content';

/**
 * In Focus: the new West Leb bridge by the old sex shop. The prototype's summary line and date were
 * placeholders written by the design tool, so they're left out until there's real copy.
 */
export const IN_FOCUS = { ...IN_FOCUS_RAW, dek: '', date: '' };

export function formatDate(iso: string): string {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

/** Lowercase, ASCII, hyphenated; cut at a word boundary so very long headlines stay usable. */
export function slugify(text: string, max = 80): string {
  const s = text
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’'"“”]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (s.length <= max) return s;
  return s.slice(0, max).replace(/-[^-]*$/, '');
}

// Slugs are assigned oldest-first, so a repeated headline gets -2, -3… and adding
// newer stories never changes an existing URL.
const SLUGS = new Map<string, string>();
{
  const seen = new Map<string, number>();
  for (const s of ALL_RAW) {
    const base = slugify(s.title);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    SLUGS.set(s.id, n === 1 ? base : `${base}-${n}`);
  }
}

/** Every story, newest first. Kicker colors alternate by original catalog order. */
export const ARCHIVE: Story[] = ALL_RAW
  .map((s, i): Story => ({ ...s, kickerColor: i % 2 === 0 ? 'primary' : 'secondary', displayDate: formatDate(s.date), slug: SLUGS.get(s.id)! }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const STORY_BY_ID = new Map(ARCHIVE.map(s => [s.id, s]));

export const ARCHIVE_TAGS = ['All', ...Array.from(new Set(ARCHIVE.map(s => s.tag))).sort()];
export const TAG_SLUGS = new Map(ARCHIVE_TAGS.filter(t => t !== 'All').map(t => [t, slugify(t)]));

const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, '');
const STORY_BY_NORM = new Map<string, Story>();
for (const s of [...ARCHIVE].reverse()) STORY_BY_NORM.set(norm(s.title), s); // newest wins on repeats

/** The current print issue's stories, in the order listed in print.ts. Unmatched headlines are skipped. */
export const ISSUE_STORIES: Story[] = (CURRENT_ISSUE.stories ?? [])
  .map(t => STORY_BY_NORM.get(norm(t)))
  .filter((s): s is Story => !!s)
  .filter((s, i, a) => a.indexOf(s) === i);

// Fall back to the newest stories if the issue has no story list.
const ISSUE_OR_NEWEST = ISSUE_STORIES.length >= 4 ? ISSUE_STORIES : ARCHIVE.slice(0, 4);
export const LEAD_STORY = ISSUE_OR_NEWEST[0];
export const RECENT_STORIES = ISSUE_OR_NEWEST.slice(1, 4);
/** The rest of the issue, listed under the lead on the homepage. */
export const ISSUE_MORE = ISSUE_STORIES.slice(4);
const HOME_STORIES = ISSUE_OR_NEWEST;
const ISSUE_IDS = new Set(ISSUE_STORIES.map(s => s.id));

/** Posted since the current issue went to print, newest first: the homepage's timely column. */
export const SINCE_ISSUE: Story[] = ARCHIVE.filter(s => s.date > CURRENT_ISSUE.date && !ISSUE_IDS.has(s.id)).slice(0, 4);

const SEASON_KEYWORDS: Record<number, string[]> = {
  1: ['snow', 'ice', 'winter', 'new year', 'resolution', 'plow', 'january', 'cold'],
  2: ['valentine', 'snow', 'ice', 'winter', 'february', 'mud', 'sugar'],
  3: ['mud', 'sugar', 'maple', 'town meeting', 'march', 'spring', 'daylight'],
  4: ['mud', 'spring', 'april', 'tax', 'rain', 'easter'],
  5: ['may', 'spring', 'graduation', 'mother', 'memorial', 'planting', 'garden'],
  6: ['june', 'summer', 'graduation', 'father', 'solstice', 'swim', 'tourist'],
  7: ['july', 'fourth', 'summer', 'heat', 'a/c', 'fair', 'parade', 'swim', 'tourist'],
  8: ['august', 'summer', 'heat', 'fair', 'back to school', 'corn'],
  9: ['september', 'fall', 'leaf', 'school', 'dartmouth', 'apple', 'harvest'],
  10: ['october', 'fall', 'leaf', 'foliage', 'halloween', 'pumpkin', 'apple', 'cider'],
  11: ['november', 'thanksgiving', 'turkey', 'election', 'vote', 'snow', 'deer'],
  12: ['december', 'christmas', 'holiday', 'snow', 'ski', 'gift', 'new year', 'santa', 'winter'],
};

/**
 * Seasonal picks: stories from this calendar month in a past year, headlines matching the month's
 * keywords first. Seeded by date so they change once a day (the site rebuilds daily), not on every render.
 * The first is Recycled Content; the next three fill the homepage's "This Time of Year" column.
 */
const SEASONAL_PICKS: Story[] = (() => {
  const now = new Date();
  const m = now.getMonth() + 1;
  const taken = new Set([...HOME_STORIES, ...SINCE_ISSUE].map(s => s.title));
  const pool = ARCHIVE.filter(s => !taken.has(s.title) && !ISSUE_IDS.has(s.id));
  const kw = SEASON_KEYWORDS[m] ?? [];
  const isHit = (s: Story) => kw.some(k => s.title.toLowerCase().includes(k));
  const sameMonth = pool.filter(s => Number(s.date.slice(5, 7)) === m);
  const ranked = [
    ...pool.filter(isHit),
    ...sameMonth.filter(s => !isHit(s)),
  ];
  const cands = ranked.length >= 4 ? ranked : [...ranked, ...pool.filter(s => !ranked.includes(s))];
  const seed = Number(`${now.getFullYear()}${String(m).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`);
  const start = seed % cands.length;
  const rotated = [...cands.slice(start), ...cands.slice(0, start)];
  const titles = new Set<string>();
  return rotated.filter(s => !titles.has(s.title) && !!titles.add(s.title)).slice(0, 4);
})();

/** Recycled Content: a seasonal story from a past year. */
export const RECYCLED: Story = SEASONAL_PICKS[0];
export const SEASONAL: Story[] = SEASONAL_PICKS.slice(1);

/**
 * Stories anyone can read without the archive gate: the current issue, everything since it, and the
 * seasonal picks on the homepage. Every other story counts against the free-story meter.
 */
export const FREE_STORY_IDS: string[] = [...new Set([
  ...ISSUE_OR_NEWEST, ...ISSUE_STORIES, ...ARCHIVE.filter(s => s.date > CURRENT_ISSUE.date), ...SEASONAL_PICKS,
].map(s => s.id))];

const IN_DEPTH_TITLES = new Set(IN_DEPTH.map(d => d.title));
const HOME_TITLES = new Set(HOME_STORIES.map(s => s.title));

/** @deprecated The sidebar now shows SINCE_ISSUE; kept so USED_TITLES stays de-duplicated. */
export const MOST_READ = SINCE_ISSUE.slice(0, 3);

const USED_TITLES = new Set([
  ...HOME_TITLES,
  ...IN_DEPTH_TITLES,
  ...SINCE_ISSUE.map(s => s.title),
  ...SEASONAL_PICKS.map(s => s.title),
  ...ISSUE_MORE.map(s => s.title),
  ...CITY_LONGFORM.map(d => d.title),
  ...CITY_BRIEFS.map(b => b.title),
  ...IN_FOCUS.related.map(s => s.title),
]);

export const TOPIC_COLUMNS = (['Food & Dining', 'West Leb', 'Transportation'] as const).map((tag, i) => ({
  tag,
  kickerColor: (i === 1 ? 'secondary' : 'primary') as Story['kickerColor'],
  items: ARCHIVE.filter(s => s.tag === tag && !USED_TITLES.has(s.title)).slice(0, 3),
}));

const ON_HOME = new Set([...USED_TITLES, ...TOPIC_COLUMNS.flatMap(c => c.items.map(s => s.title))]);

/** Stories not shown anywhere on the homepage; the Microfiche ticker draws from these. */
export const DEEP_CUTS = ARCHIVE.filter(s => !ON_HOME.has(s.title));

/**
 * "Follow @uvobserver" tiles: the newest posts not already on the homepage (every story is an Instagram
 * post), using the site's own copies of the images so nothing depends on Squarespace's image servers.
 */
export const IG_TILES = DEEP_CUTS.slice(0, 3);

export function shuffled<T>(list: readonly T[]): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
