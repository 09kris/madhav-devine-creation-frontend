import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from './core/services/cart.service';
import { SeoService } from './core/services/seo.service';
import { ApiService } from './core/services/api.service';
import { Category } from './core/models/models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  template: `
    <header class="header">
      <div class="top-bar">
        <span>🙏 Jai Shri Krishna | Free Delivery on orders above ₹499</span>
      </div>
      <nav class="navbar">
        <a routerLink="/" class="brand">
          <img src="assets/logo.png" alt="MadhavDevineCreation" onerror="this.style.display='none'">
          <div class="brand-text">
            <span class="brand-name">Madhav Devine Creation</span>
            <span class="brand-tagline">Pooja Items & LadduGopal Poshak</span>
          </div>
        </a>
        <div class="nav-links">
          <a routerLink="/">Home</a>
          <div class="dropdown">
            <a routerLink="/shop">Shop</a>
            <div class="dropdown-menu">
              <a *ngFor="let cat of categories" [routerLink]="['/category', cat.slug]">{{cat.name}}</a>
            </div>
          </div>
          <a routerLink="/shop?featured=true">Featured</a>
        </div>
        <div class="nav-actions">
          <div class="search-box">
            <input type="text" placeholder="Search pooja items..." (keyup.enter)="search($event)">
            <span class="search-icon">🔍</span>
          </div>
          <a routerLink="/cart" class="cart-btn">
            🛒 <span class="cart-badge" *ngIf="cartService.cartCount() > 0">{{cartService.cartCount()}}</span>
          </a>
        </div>
        <button class="menu-toggle" (click)="menuOpen = !menuOpen">☰</button>
      </nav>
      <div class="mobile-menu" [class.open]="menuOpen">
        <a routerLink="/" (click)="menuOpen=false">Home</a>
        <a routerLink="/shop" (click)="menuOpen=false">Shop</a>
        <a *ngFor="let cat of categories" [routerLink]="['/category', cat.slug]" (click)="menuOpen=false">— {{cat.name}}</a>
        <a routerLink="/cart" (click)="menuOpen=false">Cart ({{cartService.cartCount()}})</a>
      </div>
    </header>

    <main>
      <router-outlet></router-outlet>
    </main>

    <footer class="footer">
      <div class="footer-grid">
        <div class="footer-brand">
          <h3>Madhav Devine Creation</h3>
          <p>Your trusted source for authentic Hindu Pooja items, LadduGopal Poshak, and spiritual accessories.</p>
          <p>🙏 Serving devotees with love and devotion</p>
        </div>
        <div class="footer-links">
          <h4>Quick Links</h4>
          <a routerLink="/">Home</a>
          <a routerLink="/shop">All Products</a>
          <a *ngFor="let cat of categories" [routerLink]="['/category', cat.slug]">{{cat.name}}</a>
        </div>
        <div class="footer-contact">
          <h4>Contact Us</h4>
          <p>📞 +91 XXXXX XXXXX</p>
          <p>📧 info&#64;madhavdevinecreation.com</p>
          <p>📍 India</p>
        </div>
        <div class="footer-info">
          <h4>Information</h4>
          <a href="#">About Us</a>
          <a href="#">Shipping Policy</a>
          <a href="#">Return Policy</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 MadhavDevineCreation. All rights reserved. | Made with 🙏 for devotees</p>
      </div>
    </footer>
  `
})
export class AppComponent implements OnInit {
  categories: Category[] = [];
  menuOpen = false;

  constructor(public cartService: CartService, private seo: SeoService, private api: ApiService) {}

  ngOnInit() {
    this.seo.addOrganizationSchema();
    this.api.getCategories().subscribe(cats => this.categories = cats);
  }

  search(event: any) {
    const q = event.target.value;
    if (q) window.location.href = `/shop?search=${q}`;
  }
}
