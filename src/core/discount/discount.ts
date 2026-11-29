export const promoCode: string = 'SALE10';

export function isValidPromoCode(): boolean {
  const input = document.querySelector('#promo');
  if (input instanceof HTMLInputElement) {
    const currentValue = input.value.toLocaleLowerCase().trim();
    return currentValue === promoCode.toLowerCase();
  }

  return false;
}
