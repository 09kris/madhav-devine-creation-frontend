import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { SeoService } from '../../core/services/seo.service';
import { CartService } from '../../core/services/cart.service';
import { Category, Product } from '../../core/models/models';
import { RevealDirective } from '../../shared/components/reveal.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  template: `
    <!-- Hero Banner -->
    <section class="hero">
      <div class="hero-content">
        <p class="hero-subtitle">&#128591; Jai Shri Krishna</p>
        <h1>Madhav Devine Creation</h1>
        <p class="hero-desc">Premium Pooja Items, LadduGopal Poshak &amp; Spiritual Accessories</p>
        <div class="hero-btns">
          <a routerLink="/shop" class="btn-primary">Shop Now</a>
          <a routerLink="/category/laddugopal-poshak" class="btn-outline">LadduGopal Poshak</a>
        </div>
      </div>
      <div class="hero-overlay"></div>
    </section>

    <!-- Features Strip -->
    <section class="features-strip">
      <div class="feature"><span>&#128666;</span><div><strong>Free Delivery</strong><small>Orders above &#8377;499</small></div></div>
      <div class="feature"><span>&#10003;</span><div><strong>100% Authentic</strong><small>Genuine Products</small></div></div>
      <div class="feature"><span>&#8635;</span><div><strong>Easy Returns</strong><small>7 Day Return Policy</small></div></div>
      <div class="feature"><span>&#128591;</span><div><strong>Devotion First</strong><small>Made with Love</small></div></div>
    </section>

    <!-- Categories -->
    <section class="section">
      <div class="section-header" reveal>
        <h2>Shop by Category</h2>
        <a routerLink="/shop">View All &#8594;</a>
      </div>
      <div class="categories-grid">
        <a *ngFor="let cat of categories; let i = index"
           [routerLink]="['/category', cat.slug]"
           class="category-card"
           reveal [revealDelay]="i * 80">
          <div class="cat-img">
            <img [src]="cat.image || 'assets/placeholder.jpg'" [alt]="cat.name" loading="lazy">
          </div>
          <h3>{{cat.name}}</h3>
        </a>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section bg-light">
      <div class="section-header" reveal>
        <h2>Featured Products</h2>
        <a routerLink="/shop">View All &#8594;</a>
      </div>
      <div class="products-grid">
        <div *ngFor="let product of featuredProducts; let i = index"
             class="product-card"
             reveal [revealDelay]="i * 60">
          <a [routerLink]="['/product', product.slug]">
            <div class="product-img">
              <img [src]="product.images[0] || 'assets/placeholder.jpg'" [alt]="product.name" loading="lazy">
              <span *ngIf="product.discountPrice" class="badge-sale">
                {{getDiscount(product)}}% OFF
              </span>
            </div>
            <div class="product-info">
              <p class="product-category">{{product.category?.name}}</p>
              <h3>{{product.name}}</h3>
              <div class="product-price">
                <span class="price">&#8377;{{product.discountPrice || product.price}}</span>
                <span *ngIf="product.discountPrice" class="price-original">&#8377;{{product.price}}</span>
              </div>
            </div>
          </a>
          <button class="btn-add-cart" (click)="addToCart(product)">Add to Cart &#128722;</button>
        </div>
      </div>
    </section>

    <!-- Banner CTA -->
    <section class="cta-banner">
      <div class="cta-content">
        <h2 reveal>LadduGopal Poshak Collection</h2>
        <p reveal [revealDelay]="150">Beautiful handcrafted dresses for your beloved Thakurji</p>
        <a routerLink="/category/laddugopal-poshak" class="btn-primary" reveal [revealDelay]="300">Explore Collection</a>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="section">
      <h2 class="text-center" reveal>Why Choose MadhavDevineCreation?</h2>
      <div class="why-grid">
        <div class="why-card" reveal [revealDelay]="0">
          <span class="why-icon">&#127994;</span>
          <h3>Authentic Products</h3>
          <p>All our pooja items are sourced from trusted artisans and manufacturers</p>
        </div>
        <div class="why-card" reveal [revealDelay]="100">
          <span class="why-icon">&#128157;</span>
          <h3>Made with Devotion</h3>
          <p>Every product is crafted with love and devotion for Lord Krishna</p>
        </div>
        <div class="why-card" reveal [revealDelay]="200">
          <span class="why-icon">&#128230;</span>
          <h3>Safe Packaging</h3>
          <p>Products are carefully packed to ensure they reach you in perfect condition</p>
        </div>
        <div class="why-card" reveal [revealDelay]="300">
          <span class="why-icon">&#128172;</span>
          <h3>Dedicated Support</h3>
          <p>Our team is always ready to help you with your orders and queries</p>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent implements OnInit {
  categories: Category[] = [];
  featuredProducts: Product[] = [];

  constructor(private api: ApiService, private seo: SeoService, public cartService: CartService) {}

  ngOnInit() {
    this.seo.setDefault();
    this.api.getCategories().subscribe(cats => this.categories = cats);
    this.api.getProducts({ featured: true, limit: 8 }).subscribe(res => this.featuredProducts = res.products);
  }

  getDiscount(product: Product): number {
    return Math.round(((product.price - product.discountPrice!) / product.price) * 100);
  }

  addToCart(product: Product) { this.cartService.addToCart(product); }
}
