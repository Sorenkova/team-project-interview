import { createNewElement } from '../../utils/createNewElement';
import { createWrapper } from '../wrapper/wrapper';
import { createButton } from '../button/button';
import crossIcon from '../../assets/icons/cross.svg?raw';
import plusIcon from '../../assets/icons/plus.svg?raw';
import minusIcon from '../../assets/icons/minus.svg?raw';
import { setQuantity, removeCurrentProduct } from '../../core/store/store';
import { updateCart } from '../cart/cart';
import type { ICartProduct } from '../../types';

export function createProduct(product: ICartProduct): HTMLElement {
  const wrapperProduct = createWrapper('wrapper-items');
  wrapperProduct.dataset.productId = product.id;

  const wrapperInfo = createWrapper('wrapper-info');
  const wrapperImg = createWrapper('wrapper-img');
  const productImage = document.createElement('img');
  productImage.classList.add('product-img');
  productImage.src = `${product.imageUrl}`;
  wrapperImg.append(productImage);

  const wrapperDescription = createWrapper('wrapper-description');
  const productName = createNewElement('p', ['text', 'text-cart']);
  productName.textContent = product.name;
  const productCategory = createNewElement('p', ['text', 'text-cart']);
  productCategory.textContent = `Category: ${product.category}`;
  const wrapperButtons = createWrapper('wrapper-buttons');

  const buttonMinus = createButton('button', 'btn-icon');
  buttonMinus.innerHTML = minusIcon;
  buttonMinus.addEventListener('click', () => {
    setQuantity(product.id, product.quantity - 1);
    updateCart();
  });

  const buttonPlus = createButton('button', 'btn-icon');
  buttonPlus.innerHTML = plusIcon;
  buttonPlus.addEventListener('click', () => {
    setQuantity(product.id, product.quantity + 1);
    updateCart();
  });

  const quantity = createNewElement('p', ['text', 'text-cart']);
  quantity.textContent = `${product.quantity}`;

  wrapperButtons.append(buttonMinus, quantity, buttonPlus);
  wrapperDescription.append(productName, productCategory, wrapperButtons);
  wrapperInfo.append(wrapperImg, wrapperDescription);

  const wrapperPrice = createWrapper('wrapper-price');
  const productPrice = createNewElement('p', ['text', 'text-cart', 'cart-subtotal']);
  productPrice.textContent = `${Number(product.price * product.quantity)} €`;

  const buttonRemove = createButton('button', 'btn-icon');
  buttonRemove.innerHTML = crossIcon;
  buttonRemove.addEventListener('click', () => {
    removeCurrentProduct(product.id);
    updateCart();
  });

  wrapperPrice.append(productPrice, buttonRemove);
  wrapperProduct.append(wrapperInfo, wrapperPrice);
  return wrapperProduct;
}
