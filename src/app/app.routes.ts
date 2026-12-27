import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) },
  { path: 'shop', loadComponent: () => import('./features/shop/shop.component').then(m => m.ShopComponent) },
  { path: 'category/:slug', loadComponent: () => import('./features/shop/shop.component').then(m => m.ShopComponent) },
  { path: 'subcategory/:slug', loadComponent: () => import('./features/shop/shop.component').then(m => m.ShopComponent) },
  { path: 'product/:slug', loadComponent: () => import('./features/product/product-detail.component').then(m => m.ProductDetailComponent) },
  { path: 'cart', loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent) },
  { path: 'checkout', loadComponent: () => import('./features/cart/checkout.component').then(m => m.CheckoutComponent) },
  { path: 'admin', loadComponent: () => import('./features/admin/admin-login.component').then(m => m.AdminLoginComponent) },
  { path: 'admin/dashboard', loadComponent: () => import('./features/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent) },
  { path: '**', redirectTo: '' }
];
