import { Injectable, signal, computed } from '@angular/core';
import { CartItem, Product } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>(this.loadCart());

  cartItems = this.items.asReadonly();
  cartCount = computed(() => this.items().reduce((sum, i) => sum + i.quantity, 0));
  cartTotal = computed(() => this.items().reduce((sum, i) => sum + i.product.price * i.quantity, 0));

  addToCart(product: Product, quantity = 1) {
    this.items.update(items => {
      const existing = items.find(i => i.product._id === product._id);
      if (existing) return items.map(i => i.product._id === product._id ? { ...i, quantity: i.quantity + quantity } : i);
      return [...items, { product, quantity }];
    });
    this.saveCart();
  }

  updateQuantity(productId: string, quantity: number) {
    if (quantity <= 0) return this.removeFromCart(productId);
    this.items.update(items => items.map(i => i.product._id === productId ? { ...i, quantity } : i));
    this.saveCart();
  }

  removeFromCart(productId: string) {
    this.items.update(items => items.filter(i => i.product._id !== productId));
    this.saveCart();
  }

  clearCart() {
    this.items.set([]);
    localStorage.removeItem('mdc_cart');
  }

  private saveCart() {
    localStorage.setItem('mdc_cart', JSON.stringify(this.items()));
  }

  private loadCart(): CartItem[] {
    try { return JSON.parse(localStorage.getItem('mdc_cart') || '[]'); } catch { return []; }
  }
}
