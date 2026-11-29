import type { Product, ICartProduct } from '../../types';
import { addToCart, removeFromCart, changeQuantity } from '../cart/cartLogic';

const STORAGE_KEY = 'Cart';
export let cart: ICartProduct[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

function saveCurrentCart(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

export const getCart = (): ICartProduct[] => cart;

export function addCurrentProduct(product: Product): void {
  cart = addToCart(cart, product, 1);
  saveCurrentCart();
}

export function setQuantity(id: string, amount: number): void {
  cart = changeQuantity(cart, id, amount);
  saveCurrentCart();
}

export function removeCurrentProduct(id: string): void {
  cart = removeFromCart(cart, id);
  saveCurrentCart();
}
