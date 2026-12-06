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
  { year: '2023', text: 'We start the Delaware Youth Chorale for young singers. It debuts at our April concert and sings with us for two seasons.' },
  { year: '2026', text: 'Elisabeth von Trapp returns in April. In December, two performances of A World of Wonder.' },
] as const;

/** Photos from the chorus's Facebook page, oldest first. Origins are embedded in each file. */
import santa from '../assets/archive/2015-12-santa-hats.jpg';
import steps from '../assets/archive/2014-12-church-steps.jpg';
import garden from '../assets/archive/2013-09-garden-archway.jpg';
import group from '../assets/archive/2010-04-group-shot.jpg';
import youth from '../assets/archive/2023-youth-chorale.jpg';
import carol from '../assets/archive/2011-12-caroling.jpg';

export const archivePhotos = [
  { src: santa, slot: 'santa', caption: 'Caroling at Christmas on the Farm, Gallant Woods Farm, December 2015.', alt: 'Chorus members in Santa and elf hats sing from carol books in a farmhouse parlor while a director in a Santa hat conducts.' },
  { src: garden, slot: 'garden', caption: 'Singing in a church garden, September 2013.', alt: 'Seen through a stone archway and open iron gate, a small group of singers performs on a brick path in a church garden for a seated audience.' },
  { src: steps, slot: 'steps', caption: 'The December 2014 concert, Saint Peter\'s Episcopal Church.', alt: 'The chorus in red tops and black poses in rows on the steps of a stone church with a red door.' },
  { src: youth, slot: 'youth', caption: 'The Delaware Youth Chorale sings with the chorus, spring 2023.', alt: 'About fifteen young singers in bright spring clothes sing on the front steps of the stage while the chorus in black sings behind them and the director conducts.' },
  { src: carol, slot: 'carol', caption: 'Caroling, December 2011.', alt: 'Carolers in winter coats, one in a Santa hat, sing from black folders in an office with framed pictures on the wall.' },
  { src: group, slot: 'group', caption: 'The chorus in April 2010.', alt: 'The chorus in white shirts and black stands on a lawn in front of a stone garden archway.' },
] as const;

/** Places the chorus has sung outside its own concerts (grant presentation, 2023). */
export const aroundTown = [
  'the Christmas tree lighting and downtown caroling',
  'Willow Brook',
  'the hospice remembrance at Grady Memorial Hospital',
  'Lessons & Carols with the Ohio Wesleyan choral society',
];
