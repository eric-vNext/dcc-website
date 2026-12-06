/** "A season with the chorus" timeline. `color` is a brand token name. */
export const seasonSteps = [
  { when: 'September', title: 'Fall auditions', text: 'Rehearsals begin after Labor Day.', color: 'teal' },
  { when: 'December', title: 'Holiday concert', text: 'Christmas and classical sacred music.', color: 'pink' },
  { when: 'January', title: 'Spring auditions', text: 'Rehearsals resume for spring.', color: 'purple' },
  { when: 'April or May', title: 'Spring concert', text: 'Classical, popular and featured guests.', color: 'green' },
  { when: 'Memorial Day', title: 'Summer break', text: 'No rehearsals until September.', color: 'ink' },
] as const;
