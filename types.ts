export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  rating: number;
  reviewsCount: number;
  description: string;
  image: string;
  images: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  specs: string[];
  inStock?: boolean;
  stockCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  brand: string;
  price: number;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Order {
  id: string; // LX-123456
  userEmail: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  shippingAddress: {
    type: 'Home' | 'Office';
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Returned';
  estimatedDelivery: string;
}

export interface CheckoutDetails {
  shippingAddress: {
    type: 'Home' | 'Office';
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  card: {
    number: string;
    expiry: string;
    cvv: string;
    name: string;
  };
}

export function formatPrice(amount: number): string {
  // 1 USD = 83 INR for premium boutique catalog prices
  const inrValue = Math.round(amount * 83);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(inrValue);
}
