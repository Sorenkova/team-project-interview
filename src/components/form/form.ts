import { createInput } from '../input/input';
import { createButton } from '../button/button';
import { createNewElement } from '../../utils/createNewElement';
import { isValidPromoCode, promoCode } from '../../core/discount/discount';
import { updateCart } from '../cart/cart';

export function createForm(): HTMLFormElement {
  const form = document.createElement('form');
  form.classList.add('form', 'form-sale');
  const label = document.createElement('label');
  label.classList.add('label');
  const labelText = createNewElement('span', ['text', 'text-label']);
  labelText.textContent = `Get 10% off your order with code ${promoCode}`;
  const input = createInput('promo', 'Discount code');
  const button = createButton('submit', 'btn-submit', 'Apply');

  const validateValue = (): boolean => {
    const isValid = isValidPromoCode();
    label.classList.toggle('invalid', !isValid);
    return isValid;
  };

  input.addEventListener('input', () => {
    const isValid = isValidPromoCode();
    if (isValid) label.classList.remove('invalid');
  });

  input.addEventListener('blur', validateValue);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateValue()) {
      updateCart();
    }
  });

  label.append(labelText, input);
  form.append(label, button);
  return form;
}
