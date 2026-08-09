import { products } from '../data/products';
import { Product, FilterState } from '../types';

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(p => p.category === categorySlug || p.categories.includes(categorySlug));
}

export function getProductsByCollection(collectionId: string): Product[] {
  return products.filter(p => p.collectionIds.includes(collectionId));
}

export function searchProducts(query: string): Product[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase().trim();
  return products.filter(p => 
    p.name.toLowerCase().includes(q) ||
    p.shortDescription.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q))
  );
}

export function filterProducts(items: Product[], filters: FilterState): Product[] {
  let result = [...items];

  // Category filter
  if (filters.category && filters.category !== 'all') {
    result = result.filter(p => p.category === filters.category || p.categories.includes(filters.category));
  }

  // Age range filter
  if (filters.ageRange && filters.ageRange !== 'all') {
    result = result.filter(p => p.ageRange === filters.ageRange);
  }

  // Price range filter
  if (filters.priceRange && filters.priceRange !== 'all') {
    if (filters.priceRange === 'under-25') {
      result = result.filter(p => p.price <= 25);
    } else if (filters.priceRange === '25-50') {
      result = result.filter(p => p.price > 25 && p.price <= 50);
    } else if (filters.priceRange === 'over-50') {
      result = result.filter(p => p.price > 50);
    }
  }

  // Availability
  if (filters.availability) {
    result = result.filter(p => p.inStock);
  }

  // Rating
  if (filters.minRating > 0) {
    result = result.filter(p => p.rating >= filters.minRating);
  }

  // Search query in listing
  if (filters.searchQuery) {
    const q = filters.searchQuery.toLowerCase();
    result = result.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  // Sorting
  if (filters.sort === 'price-low') {
    result.sort((a, b) => a.price - b.price);
  } else if (filters.sort === 'price-high') {
    result.sort((a, b) => b.price - a.price);
  } else if (filters.sort === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  } else if (filters.sort === 'newest') {
    result.sort((a, b) => (b.badge === 'New Arrival' ? 1 : 0) - (a.badge === 'New Arrival' ? 1 : 0));
  }

  return result;
}
