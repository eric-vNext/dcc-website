/** Single source of truth for the chorus's standing facts. */
export const site = {
  name: 'Delaware Community Chorus',
  tagline: 'Sharing the gift of song to Central Ohio since 1969.',
  founded: 1969,
  timeZone: 'America/New_York',
  email: {
    director: 'director@delawarechorus.com',
    general: 'questions@delawarechorus.com',
  },
  mail: ['Delaware Community Chorus', 'PO Box 116', 'Delaware, OH 43015'],
  rehearsal: {
    day: 'Mondays',
    time: '7–9 p.m.',
    place: 'Asbury United Methodist Church',
    address: '55 W Lincoln Ave, Delaware',
    season: 'Labor Day to Memorial Day',
  },
  people: [
    { name: 'Joshua Brodbeck', role: 'Artistic Director' },
    { name: 'Nathan Hamm', role: 'Accompanist' },
    { name: 'Daniel D. Hursey', role: 'Director Emeritus' },
  ],
  donate: {
    paypalUrl: 'https://www.paypal.com/donate/?hosted_button_id=NNK2GCS6YP8JG',
  },
  /**
   * Constant Contact hosted sign-up form URL. Until it is set, the page offers
   * an email link to join the mailing list instead of a form that cannot submit.
   */
  newsletterUrl: '',
  social: {
    facebook: 'https://facebook.com/DelawareCommunityChorus',
    youtube: 'https://www.youtube.com/channel/UC27MZhAUAzi5qXkjKlJp9Dw',
  },
  equalOpportunity:
    'The Delaware Community Chorus is an equal opportunity organization and will not allow discrimination based upon age, ethnicity, ancestry, gender, national origin, disability, race, size, religion, sexual orientation, socioeconomic background, or any other status prohibited by applicable law.',
} as const;
