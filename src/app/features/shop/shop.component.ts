import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { SeoService } from '../../core/services/seo.service';
import { CartService } from '../../core/services/cart.service';
import { Category, Subcategory, Product } from '../../core/models/models';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="shop-page">
      <!-- Breadcrumb -->
      <div class="breadcrumb">
        <a routerLink="/">Home</a> / <span>{{pageTitle}}</span>
      </div>

      <div class="shop-layout">
        <!-- Sidebar Filters -->
        <aside class="sidebar">
          <h3>Categories</h3>
          <ul class="filter-list">
            <li [class.active]="!activeCategory">
              <a routerLink="/shop">All Products</a>
            </li>
            <li *ngFor="let cat of categories" [class.active]="activeCategory === cat._id">
              <a [routerLink]="['/category', cat.slug]">{{cat.name}}</a>
              <ul *ngIf="activeCategory === cat._id && subcategories.length">
                <li *ngFor="let sub of subcategories" [class.active]="activeSubcategory === sub._id">
                  <a [routerLink]="['/subcategory', sub.slug]">{{sub.name}}</a>
                </li>
              </ul>
            </li>
          </ul>

          <h3>Price Range</h3>
          <div class="price-filter">
            <input type="number" [(ngModel)]="minPrice" placeholder="Min ₹" (change)="applyFilters()">
            <input type="number" [(ngModel)]="maxPrice" placeholder="Max ₹" (change)="applyFilters()">
          </div>
        </aside>

        <!-- Products Area -->
        <div class="products-area">
          <div class="shop-toolbar">
            <h1>{{pageTitle}}</h1>
            <div class="toolbar-right">
              <span>{{total}} products</span>
              <select [(ngModel)]="sortBy" (change)="applyFilters()">
                <option value="">Sort By</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>

          <div class="products-grid" *ngIf="products.length; else noProducts">
            <div *ngFor="let product of products" class="product-card">
              <a [routerLink]="['/product', product.slug]">
                <div class="product-img">
                  <img [src]="product.images[0] || 'assets/placeholder.jpg'" [alt]="product.name" loading="lazy">
                  <span *ngIf="product.discountPrice" class="badge-sale">{{getDiscount(product)}}% OFF</span>
                  <span *ngIf="product.stock === 0" class="badge-out">Out of Stock</span>
                </div>
                <div class="product-info">
                  <p class="product-category">{{product.category?.name}}</p>
                  <h3>{{product.name}}</h3>
                  <div class="product-price">
                    <span class="price">₹{{product.discountPrice || product.price}}</span>
                    <span *ngIf="product.discountPrice" class="price-original">₹{{product.price}}</span>
                  </div>
                </div>
              </a>
              <button class="btn-add-cart" [disabled]="product.stock === 0" (click)="addToCart(product)">
                {{product.stock === 0 ? 'Out of Stock' : 'Add to Cart 🛒'}}
              </button>
            </div>
          </div>

          <ng-template #noProducts>
            <div class="empty-state">
              <p>🙏 No products found. Please check back later.</p>
            </div>
          </ng-template>

          <!-- Pagination -->
          <div class="pagination" *ngIf="pages > 1">
            <button (click)="changePage(page - 1)" [disabled]="page === 1">← Prev</button>
            <button *ngFor="let p of getPagesArray()" (click)="changePage(p)" [class.active]="p === page">{{p}}</button>
            <button (click)="changePage(page + 1)" [disabled]="page === pages">Next →</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ShopComponent implements OnInit {
  categories: Category[] = [];
  subcategories: Subcategory[] = [];
  products: Product[] = [];
  total = 0; page = 1; pages = 1;
  activeCategory = ''; activeSubcategory = '';
  pageTitle = 'All Products';
  minPrice?: number; maxPrice?: number; sortBy = '';

  constructor(
    private api: ApiService, private seo: SeoService,
    public cartService: CartService, private route: ActivatedRoute, private router: Router
  ) {}

  ngOnInit() {
    this.api.getCategories().subscribe(cats => this.categories = cats);
    this.route.params.subscribe(() => this.loadFromRoute());
    this.route.queryParams.subscribe(() => this.loadFromRoute());
  }

  loadFromRoute() {
    const catSlug = this.route.snapshot.paramMap.get('slug');
    const subSlug = this.route.snapshot.paramMap.get('slug');
    const path = this.route.snapshot.url[0]?.path;

    if (path === 'category' && catSlug) {
      this.api.getCategoryBySlug(catSlug).subscribe(cat => {
        this.activeCategory = cat._id;
        this.pageTitle = cat.name;
        this.seo.set(cat.metaTitle || cat.name, cat.metaDescription || '', '', cat.image);
        this.api.getSubcategories(cat._id).subscribe(subs => this.subcategories = subs);
        this.loadProducts({ category: cat._id });
      });
    } else if (path === 'subcategory' && subSlug) {
      this.api.getSubcategoryBySlug(subSlug).subscribe(sub => {
        this.activeSubcategory = sub._id;
        this.pageTitle = sub.name;
        this.seo.set(sub.metaTitle || sub.name, sub.metaDescription || '');
        this.loadProducts({ subcategory: sub._id });
      });
    } else {
      this.pageTitle = 'All Products';
      this.seo.set('Shop All Pooja Items | MadhavDevineCreation', 'Browse our complete collection of Hindu Pooja items, LadduGopal Poshak and accessories.');
      const q = this.route.snapshot.queryParams;
      this.loadProducts({ featured: q['featured'], search: q['search'] });
    }
  }

  loadProducts(extra: any = {}) {
    this.api.getProducts({ ...extra, page: this.page, limit: 12 }).subscribe(res => {
      this.products = res.products;
      this.total = res.total;
      this.pages = res.pages;
    });
  }

  applyFilters() { this.page = 1; this.loadFromRoute(); }
  changePage(p: number) { this.page = p; this.loadFromRoute(); }
  getPagesArray() { return Array.from({ length: this.pages }, (_, i) => i + 1); }
  getDiscount(p: Product) { return Math.round(((p.price - p.discountPrice!) / p.price) * 100); }
  addToCart(product: Product) { this.cartService.addToCart(product); }
}
