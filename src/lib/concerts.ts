import { getCollection, type CollectionEntry } from 'astro:content';
import { site, ticketHref, newsletterHref } from '../data/site';

export type Concert = CollectionEntry<'concerts'>;

// Performance dates are calendar dates (parsed as UTC midnight), so format in UTC.
const dateFmt = (opts: Intl.DateTimeFormatOptions) => (d: Date) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...opts }).format(d);
export const fmt = {
  long: dateFmt({ weekday: 'long', month: 'long', day: 'numeric' }),
  short: dateFmt({ weekday: 'short', month: 'short', day: 'numeric' }),
  monthDay: dateFmt({ month: 'short', day: 'numeric' }),
};

/** "3:00 PM and 5:00 PM", or "3 and 5 PM" in compact form. */
export function timesText(c: Concert, compact = false) {
  const t = c.data.performances.map((p) => p.time);
  if (!compact) return t.join(' and ');
  const short = t.map((x) => x.replace(':00', ''));
  const sameSuffix = short.every((x) => x.slice(-2) === short[0].slice(-2));
  return sameSuffix && short.length > 1
    ? `${short.map((x) => x.slice(0, -3)).join(' and ')} ${short[0].slice(-2)}`
    : short.join(' and ');
}

export interface Featured {
  concert: Concert;
  mode: 'tickets' | 'notify';
  /** Unique ticket links, one per performance. */
  tickets: { label: string; href: string }[];
  /** Where a single "Tickets" action goes: the only ticket link, or the concert bar. */
  primaryHref: string;
  notifyHref: string;
}

const statusRank = { 'on-sale': 0, announced: 1, tba: 2, performed: 3 } as const;

/**
 * The concert the homepage features: the earliest on-sale concert; otherwise the
 * next announced or tba concert ("Get notified"). Performed concerts never feature.
 */
export async function featuredConcert(): Promise<Featured | undefined> {
  const all = await getCollection('concerts');
  const firstDate = (c: Concert) => c.data.performances[0]?.date.getTime() ?? Infinity;
  const candidates = all
    .filter((c) => c.data.status !== 'performed')
    .sort((a, b) => statusRank[a.data.status] - statusRank[b.data.status] || a.data.year - b.data.year || firstDate(a) - firstDate(b));
  const concert = candidates[0];
  if (!concert) return undefined;

  const onSale = concert.data.status === 'on-sale';
  const tickets = onSale
    ? concert.data.performances
        .map((p) => ({ label: p.time, href: ticketHref(p) }))
        .filter((t): t is { label: string; href: string } => Boolean(t.href))
    : [];
  const unique = [...new Set(tickets.map((t) => t.href))];
  return {
    concert,
    mode: onSale && tickets.length ? 'tickets' : 'notify',
    tickets,
    primaryHref: unique.length === 1 ? unique[0] : '#concert',
    notifyHref: '#newsletter',
  };
}

/** The most recent performed concert, for a "missed it?" line between seasons. */
export async function lastPerformed(): Promise<Concert | undefined> {
  const all = await getCollection('concerts');
  const firstDate = (c: Concert) => c.data.performances[0]?.date.getTime() ?? 0;
  return all
    .filter((c) => c.data.status === 'performed')
    .sort((a, b) => b.data.year - a.data.year || firstDate(b) - firstDate(a))[0];
}

export const priceLine = (c: Concert) => `$${c.data.prices.adult} adults · $${c.data.prices.student} students`;
export const fromPrice = (c: Concert) => `from $${Math.min(c.data.prices.adult, c.data.prices.student)}`;
export { site, newsletterHref };
