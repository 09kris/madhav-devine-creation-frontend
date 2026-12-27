import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { SeoService } from '../../core/services/seo.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/models';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="product-detail" *ngIf="product; else loading">
      <div class="breadcrumb">
        <a routerLink="/">Home</a> /
        <a [routerLink]="['/category', product.category.slug]">{{product.category.name}}</a> /
        <span>{{product.name}}</span>
      </div>

      <div class="product-detail-layout">
        <div class="product-images">
          <div class="main-image">
            <img [src]="selectedImage || 'assets/placeholder.jpg'" [alt]="product.name">
          </div>
          <div class="image-thumbs" *ngIf="product.images.length > 1">
            <img *ngFor="let img of product.images" [src]="img" [alt]="product.name"
              [class.active]="selectedImage === img" (click)="selectedImage = img" loading="lazy">
          </div>
        </div>

        <div class="product-info-detail">
          <p class="product-category-tag">
            <a [routerLink]="['/category', product.category.slug]">{{product.category.name}}</a>
            <span *ngIf="product.subcategory"> / <a [routerLink]="['/subcategory', product.subcategory.slug]">{{product.subcategory.name}}</a></span>
          </p>
          <h1>{{product.name}}</h1>

          <div class="product-price-detail">
            <span class="price-big">&#8377;{{product.discountPrice || product.price}}</span>
            <span *ngIf="product.discountPrice" class="price-original-big">&#8377;{{product.price}}</span>
            <span *ngIf="product.discountPrice" class="discount-badge">{{getDiscount()}}% OFF</span>
          </div>

          <div class="stock-status" [class.in-stock]="product.stock > 0" [class.out-stock]="product.stock === 0">
            {{product.stock > 0 ? '&#10003; In Stock (' + product.stock + ' available)' : '&#10007; Out of Stock'}}
          </div>

          <p class="product-short-desc">{{product.shortDescription || product.description}}</p>

          <div class="quantity-selector" *ngIf="product.stock > 0">
            <label>Quantity:</label>
            <div class="qty-controls">
              <button (click)="decQty()">&#8722;</button>
              <input type="number" [(ngModel)]="qty" min="1" [max]="product.stock">
              <button (click)="incQty()">&#43;</button>
            </div>
          </div>

          <div class="product-actions">
            <button class="btn-primary btn-large" [disabled]="product.stock === 0" (click)="addToCart()">
              Add to Cart
            </button>
            <a routerLink="/cart" class="btn-outline btn-large" *ngIf="addedToCart">View Cart &#8594;</a>
          </div>

          <div class="product-tags" *ngIf="product.tags && product.tags.length">
            <strong>Tags:</strong>
            <span *ngFor="let tag of product.tags" class="tag">{{tag}}</span>
          </div>
        </div>
      </div>

      <div class="product-description">
        <h2>Product Description</h2>
        <p>{{product.description}}</p>
      </div>

      <div class="related-products" *ngIf="relatedProducts.length">
        <h2>Related Products</h2>
        <div class="products-grid">
          <div *ngFor="let p of relatedProducts" class="product-card">
            <a [routerLink]="['/product', p.slug]">
              <div class="product-img">
                <img [src]="p.images[0] || 'assets/placeholder.jpg'" [alt]="p.name" loading="lazy">
              </div>
              <div class="product-info">
                <h3>{{p.name}}</h3>
                <div class="product-price">
                  <span class="price">&#8377;{{p.discountPrice || p.price}}</span>
                  <span *ngIf="p.discountPrice" class="price-original">&#8377;{{p.price}}</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>

    <ng-template #loading>
      <div class="loading-state">Loading product...</div>
    </ng-template>
  `
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  relatedProducts: Product[] = [];
  selectedImage = '';
  qty = 1;
  addedToCart = false;

  constructor(
    private api: ApiService, private seo: SeoService,
    public cartService: CartService, private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.api.getProductBySlug(params['slug']).subscribe(p => {
        this.product = p;
        this.selectedImage = p.images[0] || '';
        this.seo.setProduct(p);
        this.api.getProducts({ category: p.category._id, limit: 4 }).subscribe(res => {
          this.relatedProducts = res.products.filter(rp => rp._id !== p._id).slice(0, 4);
        });
      });
    });
  }

  decQty() { if (this.qty > 1) this.qty--; }
  incQty() { if (this.product && this.qty < this.product.stock) this.qty++; }

  getDiscount(): number {
    if (!this.product?.discountPrice) return 0;
    return Math.round(((this.product.price - this.product.discountPrice) / this.product.price) * 100);
  }

  addToCart() {
    if (this.product) {
      this.cartService.addToCart(this.product, this.qty);
      this.addedToCart = true;
    }
  }
}
