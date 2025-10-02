export interface User {
  id: number;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  stockQuantity: number;
  isActive: boolean;
  category?: Category;
  images: ProductImage[];
}

export interface ProductImage {
  id: number;
  filename: string;
  path: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
  price: number;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}