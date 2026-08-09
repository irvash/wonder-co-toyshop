export type AgeRange = '2–3 years' | '4–5 years' | '6–8 years' | '9–12 years';

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  categories: string[];
  ageRange: AgeRange;
  rating: number;
  reviewCount: number;
  images: string[];
  badge?: 'Best Seller' | 'New Arrival' | 'Award Winner' | 'Eco-friendly' | 'Staff Pick';
  tags: string[];
  materials: string;
  dimensions: string;
  pieces?: number;
  inStock: boolean;
  featured?: boolean;
  collectionIds: string[];
  whatsIncluded?: string[];
  ageAndSafety?: string;
  careInstructions?: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  itemCount: number;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  bgAccent?: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  snippet: string;
  content: string[];
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  heroImage: string;
  tags: string[];
}

export interface Review {
  id: string;
  reviewerName: string;
  date: string;
  rating: number;
  title: string;
  body: string;
  verifiedPurchase: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FilterState {
  category: string;
  ageRange: string;
  priceRange: string;
  availability: boolean;
  minRating: number;
  sort: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest';
  searchQuery: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Orders' | 'Delivery' | 'Returns' | 'Products' | 'Safety' | 'Account';
}

export interface OrderDetails {
  orderNumber: string;
  date: string;
  customer: {
    email: string;
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    postcode: string;
    country: string;
    deliveryMethod: string;
  };
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}
