export function formatGBP(amount: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatGBPCompact(amount: number): string {
  if (amount % 1 === 0) {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return formatGBP(amount);
}

export function penceToGBP(pence: number): number {
  return pence / 100;
}

export function gbpToPence(gbp: number): number {
  return Math.round(gbp * 100);
}
