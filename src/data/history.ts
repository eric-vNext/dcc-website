/**
 * "Since 1969" chronicle on the homepage. Facts come from PRODUCT.md and the
 * 2023 Community Enhancement Grant presentation in the Fundraising folder.
 * TODO: board to confirm and extend (more guest artists, poster archive years,
 * the year concerts started streaming).
 */
export const milestones = [
  { year: '1969', text: 'Delaware County residents organize the chorus, to sing together and to bring choral music to everyone in greater Delaware County.' },
  { year: '2017', text: 'Elisabeth von Trapp joins us as guest artist.' },
  { year: '2019', text: 'Jon Powers is our guest artist, and we join the Central Ohio Symphony for its Fourth of July concert.' },
  // TODO: confirm the first streamed concert; PRODUCT.md says "since the pandemic".
  { year: '2020', text: 'During the pandemic, we start recording our concerts and posting them on YouTube.' },
  { year: '2026', text: 'Elisabeth von Trapp returns in April. In December, two performances of A World of Wonder.' },
] as const;

/** Places the chorus has sung outside its own concerts (grant presentation, 2023). */
export const aroundTown = [
  'the Christmas tree lighting and downtown caroling',
  'Willow Brook',
  'the hospice remembrance at Grady Memorial Hospital',
  'Lessons & Carols with the Ohio Wesleyan choral society',
];
