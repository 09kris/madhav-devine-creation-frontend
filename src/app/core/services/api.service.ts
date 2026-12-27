import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category, Subcategory, Product, ProductResponse, Order } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly base = 'https://madhav-devine-creation-backend.madhav1.workers.dev/api';

  constructor(private http: HttpClient) {}

  private authHeader(): HttpHeaders {
    const token = localStorage.getItem('admin_token') || '';
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  // Categories
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.base}/categories`);
  }
  getCategoryBySlug(slug: string): Observable<Category> {
    return this.http.get<Category>(`${this.base}/categories/${slug}`);
  }
  createCategory(data: FormData): Observable<Category> {
    return this.http.post<Category>(`${this.base}/categories`, data, { headers: this.authHeader() });
  }
  updateCategory(id: string, data: FormData): Observable<Category> {
    return this.http.put<Category>(`${this.base}/categories/${id}`, data, { headers: this.authHeader() });
  }
  deleteCategory(id: string): Observable<any> {
    return this.http.delete(`${this.base}/categories/${id}`, { headers: this.authHeader() });
  }

  // Subcategories
  getSubcategories(categoryId?: string): Observable<Subcategory[]> {
    let params = new HttpParams();
    if (categoryId) params = params.set('category', categoryId);
    return this.http.get<Subcategory[]>(`${this.base}/subcategories`, { params });
  }
  getSubcategoryBySlug(slug: string): Observable<Subcategory> {
    return this.http.get<Subcategory>(`${this.base}/subcategories/${slug}`);
  }
  createSubcategory(data: FormData): Observable<Subcategory> {
    return this.http.post<Subcategory>(`${this.base}/subcategories`, data, { headers: this.authHeader() });
  }
  updateSubcategory(id: string, data: FormData): Observable<Subcategory> {
    return this.http.put<Subcategory>(`${this.base}/subcategories/${id}`, data, { headers: this.authHeader() });
  }
  deleteSubcategory(id: string): Observable<any> {
    return this.http.delete(`${this.base}/subcategories/${id}`, { headers: this.authHeader() });
  }

  // Products
  getProducts(filters: any = {}): Observable<ProductResponse> {
    let params = new HttpParams();
    Object.keys(filters).forEach(k => { if (filters[k] !== undefined && filters[k] !== '') params = params.set(k, filters[k]); });
    return this.http.get<ProductResponse>(`${this.base}/products`, { params });
  }
  getProductBySlug(slug: string): Observable<Product> {
    return this.http.get<Product>(`${this.base}/products/${slug}`);
  }
  createProduct(data: FormData): Observable<Product> {
    return this.http.post<Product>(`${this.base}/products`, data, { headers: this.authHeader() });
  }
  updateProduct(id: string, data: FormData): Observable<Product> {
    return this.http.put<Product>(`${this.base}/products/${id}`, data, { headers: this.authHeader() });
  }
  deleteProduct(id: string): Observable<any> {
    return this.http.delete(`${this.base}/products/${id}`, { headers: this.authHeader() });
  }

  // Orders
  placeOrder(order: Order): Observable<any> {
    return this.http.post(`${this.base}/orders`, order);
  }
  getOrders(params?: any): Observable<any> {
    return this.http.get(`${this.base}/orders`, { headers: this.authHeader(), params });
  }
  updateOrderStatus(id: string, status: string): Observable<any> {
    return this.http.put(`${this.base}/orders/${id}/status`, { status }, { headers: this.authHeader() });
  }

  // Auth
  login(email: string, password: string): Observable<any> {
    const body = new HttpParams()
      .set('email', email)
      .set('password', password);
    return this.http.post(`${this.base}/auth/login`, body, {
      headers: new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' })
    });
  }
}
