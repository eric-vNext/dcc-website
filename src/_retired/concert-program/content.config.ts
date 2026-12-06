import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * One file per concert. Dates decide what the home page shows:
 * the next concert whose last performance has not finished becomes the cover;
 * nothing is ever hidden or shown by editing page HTML.
 * Times are ISO 8601 with the Ohio offset, e.g. 2026-12-05T15:00:00-05:00.
 */
const concerts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/concerts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** e.g. "A Christmas Concert" */
      subtitle: z.string().optional(),
      /** One line in the chorus's own words. */
      description: z.string().optional(),
      season: z.string(), // "2026–27"
      slot: z.enum(['winter', 'spring', 'special']),
      /** Leave empty while dates are unannounced; the concert then lists as "details to come". */
      performances: z.array(z.coerce.date()).default([]),
      /** Used to decide when a performance is over. */
      durationMinutes: z.number().default(120),
      /** While undated: the expected month, "YYYY-MM". The concert is announced as coming until that month ends. */
      expectedMonth: z.string().regex(/^\d{4}-\d{2}$/).optional(),
      venue: z
        .object({
          name: z.string(),
          short: z.string().optional(),
          address: z.string(),
          mapUrl: z.string().url(),
        })
        .optional(),
      tickets: z
        .object({
          eventbriteUrl: z.string().url().optional(),
          /** After this moment the cover switches to "tickets at the door". */
          onlineSalesEnd: z.coerce.date().optional(),
          doorSales: z.boolean().default(true),
          adult: z.number().default(20),
          student: z.number().default(5),
          childrenFreeUnder: z.number().default(5),
        })
        .default({}),
      poster: image().optional(),
      posterAlt: z.string().optional(),
      /** Card-stock color of this concert's program cover. */
      cover: z.enum(['navy', 'purple', 'pink', 'green']).default('navy'),
      guests: z.array(z.object({ name: z.string(), role: z.string().optional() })).default([]),
      /** The printed program: work titles and composers, in performance order. */
      repertoire: z.array(z.object({ title: z.string(), composer: z.string().optional() })).default([]),
      /** Override for exceptional cases. */
      status: z.enum(['scheduled', 'soldout', 'cancelled', 'postponed']).default('scheduled'),
      statusNote: z.string().optional(),
    }),
});

export const collections = { concerts };
