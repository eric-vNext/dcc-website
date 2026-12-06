/**
 * Donor recognition levels, as printed in the concert program.
 * TODO: ranges are assumed until the board confirms them.
 */
export const givingLevels = [
  { name: 'Friend', range: '$1 to $99', amount: 50 },
  { name: 'Contributor', range: '$100 to $249', amount: 100, default: true },
  { name: 'Benefactor', range: '$250 to $499', amount: 250 },
  { name: 'Silver Benefactor', range: '$500 to $999', amount: 500 },
  { name: 'Gold Benefactor', range: '$1,000 and above', amount: 1000 },
] as const;

export const formatAmount = (n: number) => `$${n.toLocaleString('en-US')}`;
