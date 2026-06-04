export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  location: string;
  images: string[];
  createdAt: string;
  seller: {
    name: string;
    phone: string;
  };
}

export interface ProductsResponse {
  products: Product[];
  total: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
