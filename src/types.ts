export interface Product {
  id: string;
  name: string;
  code: string;
  price: number;
  salePrice: number | null;
  description: string;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  category: 'Men' | 'Women';
  tags: ('new-arrivals' | 'best-sellers' | 'essentials' | 'summer' | 'streetwear' | 'formal')[];
  details: string[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
  quantity: number;
}

export type Page = 
  | 'home' 
  | 'shop' 
  | 'men' 
  | 'women' 
  | 'new-arrivals' 
  | 'best-sellers' 
  | 'about' 
  | 'contact' 
  | 'cart' 
  | 'wishlist' 
  | 'product-details' 
  | 'privacy' 
  | 'terms';
