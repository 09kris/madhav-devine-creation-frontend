export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  metaTitle?: string;
  metaDescription?: string;
  sortOrder: number;
}

export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: Category | string;
  description?: string;
  image?: string;
  metaTitle?: string;
  metaDescription?: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  discountPrice?: number;
  images: string[];
  category: Category;
  subcategory?: Subcategory;
  stock: number;
  tags?: string[];
  isFeatured: boolean;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  ratings: { average: number; count: number };
}

export interface ProductResponse {
  products: Product[];
  total: number;
  page: number;
  pages: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  customer: {
    name: string;
    email: string;
    phone: string;
    address: { street: string; city: string; state: string; pincode: string };
  };
  items: { product: string; name: string; price: number; quantity: number; image: string }[];
  totalAmount: number;
  paymentMethod: string;
  notes?: string;
}
