import type { Product, ICartProduct } from '../../types';
import { isValidPromoCode } from '../discount/discount';
import type { ITotalPrice } from '../../utils/types';

const PROMO_DISCOUNT: number = 0.1;

export function addToCart(cart: ICartProduct[], product: Product, amount = 1): ICartProduct[] {
  if (amount < 1) return cart;
  const existingItem = cart.find((item) => item.id === product.id);

  if (!existingItem) {
    return [...cart, { ...product, quantity: amount }];
  }
  return cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + amount } : item));
}

export function removeFromCart(products: ICartProduct[], id: string): ICartProduct[] {
  const cart = products.filter((product) => product.id !== id);
  return cart;
}

export function changeQuantity(products: ICartProduct[], id: string, amount: number): ICartProduct[] {
  if (amount < 1) {
    return removeFromCart(products, id);
  }
  return products.map((item) => (item.id === id ? { ...item, quantity: amount } : item));
}

export function calculateCartSubtotal(products: ICartProduct[]): number {
  let subtotal = 0;
  if (products.length < 1) return 0;
  products.forEach((item) => (subtotal += item.price * item.quantity));
  return subtotal;
}

export function calculateOrderTotal(products: ICartProduct[]): ITotalPrice {
  const subtotal = calculateCartSubtotal(products);
  const discount = isValidPromoCode() ? subtotal * PROMO_DISCOUNT : 0;

  const totalPrice = {
    subtotal,
    discount,
    total: subtotal - discount,
  };

  return totalPrice;
}
