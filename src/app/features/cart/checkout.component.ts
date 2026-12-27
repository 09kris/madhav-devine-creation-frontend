import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="checkout-page">
      <h1>Checkout</h1>
      <div class="checkout-layout">
        <form class="checkout-form" (ngSubmit)="placeOrder()" #orderForm="ngForm">
          <h3>Delivery Details</h3>
          <div class="form-group">
            <label>Full Name *</label>
            <input type="text" [(ngModel)]="form.name" name="name" required placeholder="Your full name">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Email *</label>
              <input type="email" [(ngModel)]="form.email" name="email" required placeholder="your@email.com">
            </div>
            <div class="form-group">
              <label>Phone *</label>
              <input type="tel" [(ngModel)]="form.phone" name="phone" required placeholder="+91 XXXXX XXXXX">
            </div>
          </div>
          <div class="form-group">
            <label>Street Address *</label>
            <input type="text" [(ngModel)]="form.street" name="street" required placeholder="House no, Street, Area">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>City *</label>
              <input type="text" [(ngModel)]="form.city" name="city" required>
            </div>
            <div class="form-group">
              <label>State *</label>
              <input type="text" [(ngModel)]="form.state" name="state" required>
            </div>
            <div class="form-group">
              <label>Pincode *</label>
              <input type="text" [(ngModel)]="form.pincode" name="pincode" required>
            </div>
          </div>
          <div class="form-group">
            <label>Special Instructions</label>
            <textarea [(ngModel)]="form.notes" name="notes" rows="3" placeholder="Any special instructions..."></textarea>
          </div>
          <h3>Payment Method</h3>
          <div class="payment-options">
            <label class="payment-option">
              <input type="radio" [(ngModel)]="form.paymentMethod" name="payment" value="cod"> Cash on Delivery
            </label>
          </div>
          <button type="submit" class="btn-primary btn-full btn-large" [disabled]="!orderForm.valid || loading">
            {{loading ? 'Placing Order...' : 'Place Order 🙏'}}
          </button>
        </form>

        <div class="order-summary">
          <h3>Order Summary</h3>
          <div *ngFor="let item of cartService.cartItems()" class="summary-item">
            <img [src]="item.product.images[0] || 'assets/placeholder.jpg'" [alt]="item.product.name">
            <div>
              <p>{{item.product.name}}</p>
              <small>Qty: {{item.quantity}}</small>
            </div>
            <span>₹{{(item.product.discountPrice || item.product.price) * item.quantity}}</span>
          </div>
          <div class="summary-row"><span>Subtotal</span><span>₹{{cartService.cartTotal()}}</span></div>
          <div class="summary-row"><span>Delivery</span><span>{{cartService.cartTotal() >= 499 ? 'FREE' : '₹50'}}</span></div>
          <div class="summary-row total"><span>Total</span><span>₹{{cartService.cartTotal() + (cartService.cartTotal() >= 499 ? 0 : 50)}}</span></div>
        </div>
      </div>

      <div *ngIf="orderSuccess" class="order-success">
        <h2>🙏 Order Placed Successfully!</h2>
        <p>Order #{{orderNumber}} confirmed. We'll contact you soon.</p>
        <a routerLink="/" class="btn-primary">Continue Shopping</a>
      </div>
    </div>
  `
})
export class CheckoutComponent {
  form = { name: '', email: '', phone: '', street: '', city: '', state: '', pincode: '', notes: '', paymentMethod: 'cod' };
  loading = false; orderSuccess = false; orderNumber = '';

  constructor(public cartService: CartService, private api: ApiService, private router: Router) {}

  placeOrder() {
    this.loading = true;
    const delivery = this.cartService.cartTotal() >= 499 ? 0 : 50;
    const order = {
      customer: { name: this.form.name, email: this.form.email, phone: this.form.phone, address: { street: this.form.street, city: this.form.city, state: this.form.state, pincode: this.form.pincode } },
      items: this.cartService.cartItems().map(i => ({ product: i.product._id, name: i.product.name, price: i.product.discountPrice || i.product.price, quantity: i.quantity, image: i.product.images[0] || '' })),
      totalAmount: this.cartService.cartTotal() + delivery,
      paymentMethod: this.form.paymentMethod,
      notes: this.form.notes
    };
    this.api.placeOrder(order).subscribe({
      next: (res) => { this.orderNumber = res.orderNumber; this.orderSuccess = true; this.cartService.clearCart(); this.loading = false; },
      error: () => { this.loading = false; alert('Failed to place order. Please try again.'); }
    });
  }
}
