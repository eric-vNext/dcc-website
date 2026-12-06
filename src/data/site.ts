/**
 * Site settings: the chorus's standing facts and outside services.
 * Edit here; no component needs to change.
 */
export const site = {
  name: 'Delaware Community Chorus',
  tagline: 'Sharing the gift of song to Central Ohio since 1969.',
  founded: 1969,
  /** Mission statement as adopted by the board (2023 grant presentation, Fundraising folder). */
  mission: 'We sing to stir emotion, advance the arts, and make quality music accessible to all in our community.',
  timeZone: 'America/New_York',

  /**
   * Ticketing. Each performance stores only its event id (or a full ticketUrl
   * override); links are built from this base. Switching providers, e.g. to
   * Ticket Tailor, means changing these two values and the ids in the concert files.
   */
  tickets: {
    provider: 'Eventbrite',
    baseUrl: 'https://www.eventbrite.com/e/',
    note: 'Tickets are sold online through Eventbrite, by any chorus member, and at the door. Student tickets are sold at the door and by chorus members.',
  },

  email: {
    director: 'director@delawarechorus.com', // auditions
    general: 'questions@delawarechorus.com', // everything else
  },

  mail: {
    lines: ['Delaware Community Chorus', 'P.O. Box 116', 'Delaware, OH 43015'],
    short: 'P.O. Box 116, Delaware, OH 43015',
  },

  rehearsal: {
    when: 'Mondays, 7 to 9 PM',
    place: 'Asbury United Methodist Church',
    address: '55 W. Lincoln Ave',
    city: 'Delaware, OH',
    season: 'Labor Day to Memorial Day, with a holiday break',
  },

  giving: {
    paypalUrl: 'https://www.paypal.com/donate/?hosted_button_id=NNK2GCS6YP8JG',
    /**
     * PayPal hosted donate buttons keep their settings in the PayPal account; no
     * documented URL parameter presets an amount. The picker therefore shows the
     * amount as guidance and the button reads "Give on PayPal".
     */
    paypalAcceptsAmount: false,
    krogerNumber: 'NF831',
    /** TODO: add the EIN once confirmed by the treasurer. The EIN sentence renders only when this is set. */
    ein: '',
  },

  /**
   * Newsletter. While newsletterUrl is empty, signup opens an email to the
   * general address. Point it at the Constant Contact sign-up form later.
   */
  newsletter: {
    url: '',
    fallbackEmail: 'questions@delawarechorus.com',
  },

  social: {
    facebook: 'https://facebook.com/DelawareCommunityChorus',
    youtube: 'https://www.youtube.com/channel/UC27MZhAUAzi5qXkjKlJp9Dw',
  },

  /** Shown after photo captions and in the footer when set. Off by request (Dec 2026). */
  photoCredit: '',
} as const;

/** Full ticket link for a performance, through the provider setting. */
export function ticketHref(p: { ticketId?: string; ticketUrl?: string }) {
  if (p.ticketUrl) return p.ticketUrl;
  if (p.ticketId) return site.tickets.baseUrl + p.ticketId;
  return undefined;
}

export const newsletterHref = (email?: string) =>
  site.newsletter.url ||
  `mailto:${site.newsletter.fallbackEmail}?subject=${encodeURIComponent('Please add me to the concert news list')}${
    email ? `&body=${encodeURIComponent(`Please add ${email} to the list.`)}` : ''
  }`;
