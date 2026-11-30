const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** Integer cents as BRL in pt-BR, such as "R$ 79,99"; the same text on the server and in the browser. */
export function formatMoney(cents: number): string {
  if (!Number.isSafeInteger(cents))
    throw new RangeError(`Money must be integer cents: ${String(cents)}`);
  return BRL.format(cents / 100);
}
