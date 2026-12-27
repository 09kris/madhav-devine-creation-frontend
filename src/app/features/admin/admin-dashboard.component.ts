import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { Category, Subcategory, Product } from '../../core/models/models';

type Tab = 'categories' | 'subcategories' | 'products' | 'orders';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-dashboard">
      <header class="admin-header">
        <h1>🙏 MadhavDevineCreation Admin</h1>
        <button class="btn-outline" (click)="logout()">Logout</button>
      </header>

      <nav class="admin-tabs">
        <button *ngFor="let t of tabs" [class.active]="activeTab === t.key" (click)="activeTab = t.key; loadTab()">
          {{t.label}}
        </button>
      </nav>

      <!-- CATEGORIES TAB -->
      <div *ngIf="activeTab === 'categories'" class="admin-section">
        <div class="section-toolbar">
          <h2>Categories</h2>
          <button class="btn-primary" (click)="showCatForm = !showCatForm">+ Add Category</button>
        </div>

        <form *ngIf="showCatForm" class="admin-form" (ngSubmit)="saveCategory()">
          <h3>{{editCatId ? 'Edit' : 'New'}} Category</h3>
          <div class="form-row">
            <div class="form-group"><label>Name *</label><input [(ngModel)]="catForm.name" name="catName" required></div>
            <div class="form-group"><label>Sort Order</label><input type="number" [(ngModel)]="catForm.sortOrder" name="catSort"></div>
          </div>
          <div class="form-group"><label>Description</label><textarea [(ngModel)]="catForm.description" name="catDesc" rows="2"></textarea></div>
          <div class="form-row">
            <div class="form-group"><label>Meta Title</label><input [(ngModel)]="catForm.metaTitle" name="catMeta"></div>
            <div class="form-group"><label>Meta Description</label><input [(ngModel)]="catForm.metaDesc" name="catMetaDesc"></div>
          </div>
          <div class="form-group"><label>Image</label><input type="file" (change)="onFileChange($event, 'cat')" accept="image/*"></div>
          <div class="form-actions">
            <button type="submit" class="btn-primary">{{editCatId ? 'Update' : 'Create'}}</button>
            <button type="button" class="btn-outline" (click)="resetCatForm()">Cancel</button>
          </div>
        </form>

        <table class="admin-table">
          <thead><tr><th>Image</th><th>Name</th><th>Slug</th><th>Order</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let cat of categories">
              <td><img [src]="cat.image || 'assets/placeholder.jpg'" width="50" height="50" style="object-fit:cover;border-radius:4px"></td>
              <td>{{cat.name}}</td>
              <td><code>{{cat.slug}}</code></td>
              <td>{{cat.sortOrder}}</td>
              <td>
                <button class="btn-sm" (click)="editCategory(cat)">Edit</button>
                <button class="btn-sm btn-danger" (click)="deleteCategory(cat._id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- SUBCATEGORIES TAB -->
      <div *ngIf="activeTab === 'subcategories'" class="admin-section">
        <div class="section-toolbar">
          <h2>Subcategories</h2>
          <button class="btn-primary" (click)="showSubForm = !showSubForm">+ Add Subcategory</button>
        </div>

        <form *ngIf="showSubForm" class="admin-form" (ngSubmit)="saveSubcategory()">
          <h3>{{editSubId ? 'Edit' : 'New'}} Subcategory</h3>
          <div class="form-row">
            <div class="form-group">
              <label>Parent Category *</label>
              <select [(ngModel)]="subForm.category" name="subCat" required>
                <option value="">Select Category</option>
                <option *ngFor="let cat of categories" [value]="cat._id">{{cat.name}}</option>
              </select>
            </div>
            <div class="form-group"><label>Name *</label><input [(ngModel)]="subForm.name" name="subName" required></div>
          </div>
          <div class="form-group"><label>Description</label><textarea [(ngModel)]="subForm.description" name="subDesc" rows="2"></textarea></div>
          <div class="form-row">
            <div class="form-group"><label>Meta Title</label><input [(ngModel)]="subForm.metaTitle" name="subMeta"></div>
            <div class="form-group"><label>Meta Description</label><input [(ngModel)]="subForm.metaDesc" name="subMetaDesc"></div>
          </div>
          <div class="form-group"><label>Image</label><input type="file" (change)="onFileChange($event, 'sub')" accept="image/*"></div>
          <div class="form-actions">
            <button type="submit" class="btn-primary">{{editSubId ? 'Update' : 'Create'}}</button>
            <button type="button" class="btn-outline" (click)="resetSubForm()">Cancel</button>
          </div>
        </form>

        <table class="admin-table">
          <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Slug</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let sub of subcategories">
              <td><img [src]="sub.image || 'assets/placeholder.jpg'" width="50" height="50" style="object-fit:cover;border-radius:4px"></td>
              <td>{{sub.name}}</td>
              <td>{{getCategoryName(sub.category)}}</td>
              <td><code>{{sub.slug}}</code></td>
              <td>
                <button class="btn-sm" (click)="editSubcategory(sub)">Edit</button>
                <button class="btn-sm btn-danger" (click)="deleteSubcategory(sub._id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- PRODUCTS TAB -->
      <div *ngIf="activeTab === 'products'" class="admin-section">
        <div class="section-toolbar">
          <h2>Products</h2>
          <button class="btn-primary" (click)="showProdForm = !showProdForm">+ Add Product</button>
        </div>

        <form *ngIf="showProdForm" class="admin-form" (ngSubmit)="saveProduct()">
          <h3>{{editProdId ? 'Edit' : 'New'}} Product</h3>
          <div class="form-row">
            <div class="form-group"><label>Name *</label><input [(ngModel)]="prodForm.name" name="pName" required></div>
            <div class="form-group"><label>SKU</label><input [(ngModel)]="prodForm.sku" name="pSku"></div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Category *</label>
              <select [(ngModel)]="prodForm.category" name="pCat" required (change)="loadSubsForProduct()">
                <option value="">Select Category</option>
                <option *ngFor="let cat of categories" [value]="cat._id">{{cat.name}}</option>
              </select>
            </div>
            <div class="form-group">
              <label>Subcategory</label>
              <select [(ngModel)]="prodForm.subcategory" name="pSub">
                <option value="">Select Subcategory</option>
                <option *ngFor="let sub of filteredSubs" [value]="sub._id">{{sub.name}}</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group"><label>Price (₹) *</label><input type="number" [(ngModel)]="prodForm.price" name="pPrice" required></div>
            <div class="form-group"><label>Discount Price (₹)</label><input type="number" [(ngModel)]="prodForm.discountPrice" name="pDisc"></div>
            <div class="form-group"><label>Stock *</label><input type="number" [(ngModel)]="prodForm.stock" name="pStock" required></div>
          </div>
          <div class="form-group"><label>Short Description</label><input [(ngModel)]="prodForm.shortDescription" name="pShortDesc"></div>
          <div class="form-group"><label>Description *</label><textarea [(ngModel)]="prodForm.description" name="pDesc" rows="4" required></textarea></div>
          <div class="form-group"><label>Tags (comma separated)</label><input [(ngModel)]="prodForm.tags" name="pTags" placeholder="pooja, krishna, poshak"></div>
          <div class="form-row">
            <div class="form-group"><label>Meta Title</label><input [(ngModel)]="prodForm.metaTitle" name="pMetaT"></div>
            <div class="form-group"><label>Meta Description</label><input [(ngModel)]="prodForm.metaDescription" name="pMetaD"></div>
          </div>
          <div class="form-group"><label>Meta Keywords</label><input [(ngModel)]="prodForm.metaKeywords" name="pMetaK"></div>
          <div class="form-row">
            <div class="form-group">
              <label><input type="checkbox" [(ngModel)]="prodForm.isFeatured" name="pFeat"> Featured Product</label>
            </div>
          </div>
          <div class="form-group"><label>Images (max 5)</label><input type="file" multiple (change)="onFileChange($event, 'prod')" accept="image/*"></div>
          <div class="form-actions">
            <button type="submit" class="btn-primary">{{editProdId ? 'Update' : 'Create'}}</button>
            <button type="button" class="btn-outline" (click)="resetProdForm()">Cancel</button>
          </div>
        </form>

        <table class="admin-table">
          <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Featured</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let prod of products">
              <td><img [src]="prod.images[0] || 'assets/placeholder.jpg'" width="50" height="50" style="object-fit:cover;border-radius:4px"></td>
              <td>{{prod.name}}</td>
              <td>{{prod.category?.name}}</td>
              <td>₹{{prod.discountPrice || prod.price}}<span *ngIf="prod.discountPrice" style="text-decoration:line-through;color:#999;font-size:12px;margin-left:4px">₹{{prod.price}}</span></td>
              <td>{{prod.stock}}</td>
              <td>{{prod.isFeatured ? '⭐' : '—'}}</td>
              <td>
                <button class="btn-sm" (click)="editProduct(prod)">Edit</button>
                <button class="btn-sm btn-danger" (click)="deleteProduct(prod._id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- ORDERS TAB -->
      <div *ngIf="activeTab === 'orders'" class="admin-section">
        <h2>Orders</h2>
        <table class="admin-table">
          <thead><tr><th>Order #</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let order of orders">
              <td><strong>{{order.orderNumber}}</strong></td>
              <td>{{order.customer.name}}<br><small>{{order.customer.phone}}</small></td>
              <td>₹{{order.totalAmount}}</td>
              <td>
                <select [value]="order.status" (change)="updateStatus(order._id, $event)">
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>
              <td>{{order.createdAt | date:'dd/MM/yyyy'}}</td>
              <td><button class="btn-sm" (click)="viewOrder(order)">View</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  activeTab: Tab = 'categories';
  tabs = [
    { key: 'categories' as Tab, label: '📁 Categories' },
    { key: 'subcategories' as Tab, label: '📂 Subcategories' },
    { key: 'products' as Tab, label: '🏺 Products' },
    { key: 'orders' as Tab, label: '📦 Orders' }
  ];

  categories: Category[] = [];
  subcategories: Subcategory[] = [];
  filteredSubs: Subcategory[] = [];
  products: Product[] = [];
  orders: any[] = [];

  showCatForm = false; showSubForm = false; showProdForm = false;
  editCatId = ''; editSubId = ''; editProdId = '';
  catFile?: File; subFile?: File; prodFiles: File[] = [];

  catForm = { name: '', description: '', sortOrder: 0, metaTitle: '', metaDesc: '' };
  subForm = { name: '', category: '', description: '', metaTitle: '', metaDesc: '' };
  prodForm: any = { name: '', sku: '', category: '', subcategory: '', price: 0, discountPrice: null, stock: 0, description: '', shortDescription: '', tags: '', isFeatured: false, metaTitle: '', metaDescription: '', metaKeywords: '' };

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit() {
    if (!localStorage.getItem('admin_token')) { this.router.navigate(['/admin']); return; }
    this.loadTab();
  }

  loadTab() {
    if (this.activeTab === 'categories' || this.activeTab === 'subcategories' || this.activeTab === 'products') {
      this.api.getCategories().subscribe(c => this.categories = c);
    }
    if (this.activeTab === 'subcategories') this.api.getSubcategories().subscribe(s => this.subcategories = s);
    if (this.activeTab === 'products') this.api.getProducts({ limit: 100 }).subscribe(r => this.products = r.products);
    if (this.activeTab === 'orders') this.api.getOrders().subscribe(r => this.orders = r.orders);
  }

  onFileChange(e: any, type: string) {
    if (type === 'cat') this.catFile = e.target.files[0];
    else if (type === 'sub') this.subFile = e.target.files[0];
    else this.prodFiles = Array.from(e.target.files);
  }

  saveCategory() {
    const fd = new FormData();
    Object.entries(this.catForm).forEach(([k, v]) => fd.append(k, String(v)));
    if (this.catFile) fd.append('image', this.catFile);
    const req = this.editCatId ? this.api.updateCategory(this.editCatId, fd) : this.api.createCategory(fd);
    req.subscribe(() => { this.loadTab(); this.resetCatForm(); });
  }
  editCategory(cat: Category) {
    this.editCatId = cat._id; this.showCatForm = true;
    this.catForm = { name: cat.name, description: cat.description || '', sortOrder: cat.sortOrder, metaTitle: cat.metaTitle || '', metaDesc: cat.metaDescription || '' };
  }
  deleteCategory(id: string) { if (confirm('Delete this category?')) this.api.deleteCategory(id).subscribe(() => this.loadTab()); }
  resetCatForm() { this.showCatForm = false; this.editCatId = ''; this.catForm = { name: '', description: '', sortOrder: 0, metaTitle: '', metaDesc: '' }; }

  saveSubcategory() {
    const fd = new FormData();
    Object.entries(this.subForm).forEach(([k, v]) => fd.append(k, String(v)));
    if (this.subFile) fd.append('image', this.subFile);
    const req = this.editSubId ? this.api.updateSubcategory(this.editSubId, fd) : this.api.createSubcategory(fd);
    req.subscribe(() => { this.loadTab(); this.resetSubForm(); });
  }
  editSubcategory(sub: Subcategory) {
    this.editSubId = sub._id; this.showSubForm = true;
    this.subForm = { name: sub.name, category: typeof sub.category === 'string' ? sub.category : sub.category._id, description: sub.description || '', metaTitle: sub.metaTitle || '', metaDesc: sub.metaDescription || '' };
  }
  deleteSubcategory(id: string) { if (confirm('Delete this subcategory?')) this.api.deleteSubcategory(id).subscribe(() => this.loadTab()); }
  resetSubForm() { this.showSubForm = false; this.editSubId = ''; this.subForm = { name: '', category: '', description: '', metaTitle: '', metaDesc: '' }; }

  loadSubsForProduct() { if (this.prodForm.category) this.api.getSubcategories(this.prodForm.category).subscribe(s => this.filteredSubs = s); }
  saveProduct() {
    const fd = new FormData();
    Object.entries(this.prodForm).forEach(([k, v]) => { if (v !== null && v !== '') fd.append(k, String(v)); });
    this.prodFiles.forEach(f => fd.append('images', f));
    const req = this.editProdId ? this.api.updateProduct(this.editProdId, fd) : this.api.createProduct(fd);
    req.subscribe(() => { this.loadTab(); this.resetProdForm(); });
  }
  editProduct(prod: Product) {
    this.editProdId = prod._id; this.showProdForm = true;
    this.prodForm = { name: prod.name, sku: (prod as any).sku || '', category: prod.category._id, subcategory: prod.subcategory?._id || '', price: prod.price, discountPrice: prod.discountPrice || null, stock: prod.stock, description: prod.description, shortDescription: prod.shortDescription || '', tags: prod.tags?.join(', ') || '', isFeatured: prod.isFeatured, metaTitle: prod.metaTitle || '', metaDescription: prod.metaDescription || '', metaKeywords: prod.metaKeywords || '' };
    this.loadSubsForProduct();
  }
  deleteProduct(id: string) { if (confirm('Delete this product?')) this.api.deleteProduct(id).subscribe(() => this.loadTab()); }
  resetProdForm() { this.showProdForm = false; this.editProdId = ''; this.prodForm = { name: '', sku: '', category: '', subcategory: '', price: 0, discountPrice: null, stock: 0, description: '', shortDescription: '', tags: '', isFeatured: false, metaTitle: '', metaDescription: '', metaKeywords: '' }; }

  updateStatus(id: string, e: any) { this.api.updateOrderStatus(id, e.target.value).subscribe(); }
  viewOrder(order: any) { alert(`Order: ${order.orderNumber}\nCustomer: ${order.customer.name}\nPhone: ${order.customer.phone}\nAddress: ${order.customer.address.street}, ${order.customer.address.city}\nItems: ${order.items?.length || 0}`); }

  getCategoryName(cat: any) { return typeof cat === 'string' ? cat : cat?.name; }
  logout() { localStorage.removeItem('admin_token'); this.router.navigate(['/admin']); }
}
