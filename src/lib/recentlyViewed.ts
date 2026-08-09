import { Product } from '../types';
import { getProductById } from './products';

const STORAGE_KEY = 'wonder_co_recently_viewed';

export function getRecentlyViewed(): Product[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const ids: string[] = JSON.parse(raw);
    return ids.map(id => getProductById(id)).filter((p): p is Product => p !== undefined);
  } catch (e) {
    return [];
  }
}

export function addRecentlyViewed(productId: string) {
  try {
    const current = getRecentlyViewed().map(p => p.id);
    const updated = [productId, ...current.filter(id => id !== productId)].slice(0, 8);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    // Ignore storage errors
  }
}
