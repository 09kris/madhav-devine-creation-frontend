import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="cart-page">
      <h1>Shopping Cart 🛒</h1>

      <div *ngIf="cartService.cartItems().length; else emptyCart">
        <div class="cart-layout">
          <div class="cart-items">
            <div *ngFor="let item of cartService.cartItems()" class="cart-item">
              <img [src]="item.product.images[0] || 'assets/placeholder.jpg'" [alt]="item.product.name">
              <div class="cart-item-info">
                <h3><a [routerLink]="['/product', item.product.slug]">{{item.product.name}}</a></h3>
                <p class="cart-item-price">₹{{item.product.discountPrice || item.product.price}}</p>
              </div>
              <div class="qty-controls">
                <button (click)="cartService.updateQuantity(item.product._id, item.quantity - 1)">−</button>
                <span>{{item.quantity}}</span>
                <button (click)="cartService.updateQuantity(item.product._id, item.quantity + 1)">+</button>
              </div>
              <p class="cart-item-total">₹{{(item.product.discountPrice || item.product.price) * item.quantity}}</p>
              <button class="btn-remove" (click)="cartService.removeFromCart(item.product._id)">✕</button>
            </div>
          </div>

          <div class="cart-summary">
            <h3>Order Summary</h3>
            <div class="summary-row"><span>Items ({{cartService.cartCount()}})</span><span>₹{{cartService.cartTotal()}}</span></div>
            <div class="summary-row"><span>Delivery</span><span>{{cartService.cartTotal() >= 499 ? 'FREE' : '₹50'}}</span></div>
            <div class="summary-row total"><span>Total</span><span>₹{{cartService.cartTotal() + (cartService.cartTotal() >= 499 ? 0 : 50)}}</span></div>
            <a routerLink="/checkout" class="btn-primary btn-full">Proceed to Checkout →</a>
            <a routerLink="/shop" class="btn-outline btn-full">Continue Shopping</a>
          </div>
        </div>
      </div>

      <ng-template #emptyCart>
        <div class="empty-cart">
          <p>🛒 Your cart is empty</p>
          <a routerLink="/shop" class="btn-primary">Start Shopping</a>
        </div>
      </ng-template>
    </div>
  `
})
export class CartComponent {
  constructor(public cartService: CartService) {}
}
