import { describe, expect, it } from 'vitest';
import { formatMoney } from './money';

// Intl puts a no-break space between the symbol and the value.
const NBSP = '\u00a0';

describe('formatMoney', () => {
  it('formats integer cents as BRL in pt-BR', () => {
    expect(formatMoney(7999)).toBe(`R$${NBSP}79,99`);
    expect(formatMoney(0)).toBe(`R$${NBSP}0,00`);
    expect(formatMoney(5)).toBe(`R$${NBSP}0,05`);
    expect(formatMoney(123456789)).toBe(`R$${NBSP}1.234.567,89`);
    expect(formatMoney(-1500)).toBe(`-R$${NBSP}15,00`);
  });

  it('refuses anything that is not integer cents', () => {
    expect(() => formatMoney(79.99)).toThrow(RangeError);
    expect(() => formatMoney(Number.NaN)).toThrow(RangeError);
    expect(() => formatMoney(Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => formatMoney(Number.MAX_SAFE_INTEGER + 1)).toThrow(RangeError);
  });
});
