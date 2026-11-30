import { createNewElement } from '../../utils/createNewElement';
import { createWrapper } from '../wrapper/wrapper';
import { createForm } from '../form/form';
import { createProduct } from '../product/product';
import { calculateOrderTotal } from '../../core/cart/cartLogic';
import { getCart } from '../../core/store/store';
import './cart.css';

export function createCart(): HTMLElement {
  const section = createNewElement('section', 'section', 'section-cart');
  const cartWrapper = createWrapper('wrapper-cart');
  const cartDescriptionWrapper = createWrapper('wrapper-items');
  const cartDescription = createNewElement('p', ['text', 'text-cart', 'cart-count']);
  const cartItemsWrapper = createWrapper('wrapper-cart-items');
  const saleWrapper = createWrapper('wrapper-sale');
  const form = createForm();
  const subtotalWrapper = createWrapper('wrapper-subtotal');
  const subtotal = createNewElement('p', ['text', 'text-cart']);
  subtotal.textContent = 'Total';
  const sum = createNewElement('p', ['text', 'text-cart', 'cart-total']);

  subtotalWrapper.append(subtotal, sum);
  saleWrapper.append(form, subtotalWrapper);
  cartDescriptionWrapper.append(cartDescription);
  cartWrapper.append(cartDescriptionWrapper, cartItemsWrapper, saleWrapper);
  section.append(cartWrapper);

  updateCart(section);
  return section;
}

export function updateCart(root: ParentNode = document): void {
  const cartItemsWrapper = root.querySelector('.wrapper-cart-items');
  const productCount = root.querySelector('.cart-count');
  const totalSum = root.querySelector('.cart-total');

  if (!cartItemsWrapper || !productCount || !totalSum) return;

  const products = getCart();
  const count = products.reduce((acc, product) => acc + product.quantity, 0);
  const { total } = calculateOrderTotal(products);
  productCount.textContent = `${count} products in cart`;
  totalSum.textContent = `${total} €`;
  cartItemsWrapper.replaceChildren();

  if (products.length === 0) {
    const emptyCart = createNewElement('p', ['text-cart']);
    emptyCart.textContent = 'The cart is empty.';
    cartItemsWrapper.append(emptyCart);
  } else {
    const cartCards = products.map((product) => createProduct(product));
    cartItemsWrapper.append(...cartCards);
  }
}
