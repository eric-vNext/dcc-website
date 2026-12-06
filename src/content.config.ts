import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * One file per concert in src/content/concerts/.
 * The hero path, the next-concert bar and the mobile ticket bar all read the
 * status field:
 *   on-sale   dates set, tickets on sale: shows dates and ticket buttons
 *   announced dates set, tickets not on sale yet: shows dates and "Get notified"
 *   tba       no dates yet: shows `announceNote` and "Get notified"
 *   performed in the past; never featured
 */
const concerts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/concerts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      season: z.enum(['holiday', 'spring']),
      year: z.number(),
      status: z.enum(['on-sale', 'announced', 'tba', 'performed']),
      /** Shown while status is tba, e.g. "Date announced in January". */
      announceNote: z.string().default('Date announced in January'),
      performances: z
        .array(
          z.object({
            /** Calendar date, e.g. 2026-12-05 */
            date: z.coerce.date(),
            /** Display time, e.g. "3:00 PM" */
            time: z.string(),
            /** Event id at the ticket provider (see src/data/site.ts). */
            ticketId: z.string().optional(),
            /** Full ticket link, only if it can't be built from the provider base URL. */
            ticketUrl: z.string().url().optional(),
          }),
        )
        .default([]),
      venue: z
        .object({
          name: z.string(),
          short: z.string().optional(),
          address: z.string(),
          city: z.string().default('Delaware, OH'),
        })
        .optional(),
      prices: z
        .object({
          adult: z.number(),
          student: z.number(),
          childrenFreeUnder: z.number().default(5),
        })
        .default({ adult: 20, student: 5, childrenFreeUnder: 5 }),
      poster: image().optional(),
      posterAlt: z.string().optional(),
      youtube: z.string().url().optional(),
    }),
});

export const collections = { concerts };
