import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../site';

export type Concert = CollectionEntry<'concerts'>;

const tz = site.timeZone;

export const fmt = {
  weekdayDate: (d: Date) =>
    new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'long', month: 'long', day: 'numeric' }).format(d),
  shortDate: (d: Date) =>
    new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short', month: 'short', day: 'numeric' }).format(d),
  time: (d: Date) => {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).formatToParts(d);
    const h = parts.find((p) => p.type === 'hour')?.value ?? '';
    const m = parts.find((p) => p.type === 'minute')?.value ?? '00';
    const ap = (parts.find((p) => p.type === 'dayPeriod')?.value ?? '').toLowerCase();
    return `${h}${m === '00' ? '' : ':' + m} ${ap === 'pm' ? 'p.m.' : 'a.m.'}`;
  },
  dayKey: (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(d),
};

/** "3 & 5 p.m." when performances share a day and period. */
export function timesLine(perfs: Date[]): string {
  const t = perfs.map(fmt.time);
  if (t.length === 2 && t[0].slice(-4) === t[1].slice(-4)) {
    return `${t[0].replace(/ [ap]\.m\.$/, '')} & ${t[1]}`;
  }
  return t.join(' & ');
}

export function endOf(c: Concert): number {
  const last = c.data.performances.at(-1);
  return last ? last.getTime() + c.data.durationMinutes * 60_000 : 0;
}

export async function seasonConcerts() {
  const all = await getCollection('concerts');
  const order = { winter: 0, spring: 1, special: 2 } as const;
  return all.sort((a, b) => {
    const ta = a.data.performances[0]?.getTime() ?? Infinity;
    const tb = b.data.performances[0]?.getTime() ?? Infinity;
    return ta - tb || order[a.data.slot] - order[b.data.slot];
  });
}

/** Concerts that can be a cover: dated, not over at build time. */
export function coverCandidates(list: Concert[], now = Date.now()) {
  return list.filter((c) => c.data.performances.length > 0 && endOf(c) > now);
}

export const money = (n: number) => (n === 0 ? 'Free' : `$${n}`);

/** "May 2027" from "2027-05". */
export function monthLabel(ym?: string) {
  if (!ym) return '';
  const [y, m] = ym.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, 15)));
}
/** End of the expected month, as epoch ms (Ohio time, approximate to the day). */
export function expectedUntil(ym?: string) {
  if (!ym) return 0;
  const [y, m] = ym.split('-').map(Number);
  return Date.UTC(y, m, 1, 5); // first day of next month, 00:00 EST
}

/** Bodoni Moda leaves a wide gap after a capital W; tuck the next letter in. Returns safe HTML. */
export function kernDisplay(text: string) {
  const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/([WVY])(?=[a-z])/g, '<span class="kern-tuck">$1</span>');
}
