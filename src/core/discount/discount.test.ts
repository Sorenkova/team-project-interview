// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { isValidPromoCode } from './discount';

describe('isValidPromoCode', () => {
  beforeEach(() => {
    document.body.innerHTML = '<input class="input" id="promo" />';
  });

  it('returns true for a valid promo code regardless of case and whitespace', () => {
    const input = document.querySelector<HTMLInputElement>('.input')!;
    input.value = '  sAle10    ';
    expect(isValidPromoCode()).toBe(true);
  });

  it('returns false for an invalid promo code', () => {
    const input = document.querySelector<HTMLInputElement>('.input')!;
    input.value = 'DISCOUNT15';
    expect(isValidPromoCode()).toBe(false);
  });

  it('returns false if the input value is empty', () => {
    const input = document.querySelector<HTMLInputElement>('.input')!;
    input.value = '';
    expect(isValidPromoCode()).toBe(false);
  });
});
