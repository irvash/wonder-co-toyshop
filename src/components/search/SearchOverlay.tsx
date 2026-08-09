import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { searchProducts } from '../../lib/products';
import { Product } from '../../types';
import { Price } from '../ui/Price';
import styles from './SearchOverlay.module.scss';

const popularTags = [
  'Building Tiles',
  'Wooden Toys',
  'STEM Kits',
  'Gifts Under £25',
  '2–3 years',
  'Outdoor Gear',
  'Puzzles'
];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useShop();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (query.trim().length >= 2) {
      setResults(searchProducts(query).slice(0, 5));
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleTagClick = (tag: string) => {
    setIsSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(tag)}`);
  };

  if (!isSearchOpen) return null;

  return (
    <div
      className={`${styles.overlay} ${isSearchOpen ? styles.open : ''}`}
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        className={styles.modal}
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Search Catalog"
      >
        <form onSubmit={handleSubmit} className={styles.searchHeader}>
          <Search size={22} style={{ color: 'var(--color-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            className={styles.input}
            placeholder="Search toys by name, age, skill or category..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            className={styles.closeBtn}
            aria-label="Close search"
          >
            <X size={20} />
          </button>
        </form>

        <div className={styles.body}>
          {query.trim().length < 2 ? (
            <div>
              <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-muted)', marginBottom: '12px' }}>
                POPULAR SEARCHES
              </p>
              <div className={styles.quickTags}>
                {popularTags.map(tag => (
                  <button
                    key={tag}
                    type="button"
                    className={styles.tagBtn}
                    onClick={() => handleTagClick(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-muted)' }}>
                  MATCHING TOYS ({results.length})
                </p>
                <button
                  type="button"
                  onClick={handleSubmit}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    color: 'var(--color-coral)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  View all results <ArrowRight size={14} />
                </button>
              </div>

              <div className={styles.resultsList}>
                {results.map(product => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    className={styles.resultItem}
                    onClick={() => setIsSearchOpen(false)}
                  >
                    <img src={product.images[0]} alt={product.name} className={styles.resultImg} />
                    <div className={styles.resultInfo}>
                      <h4>{product.name}</h4>
                      <p>{product.ageRange} · {product.category}</p>
                    </div>
                    <Price price={product.price} size="sm" />
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '32px 16px', color: 'var(--color-muted)' }}>
              <p>No toys found matching "<strong>{query}</strong>"</p>
              <p style={{ fontSize: '0.8125rem', marginTop: '4px' }}>Try searching for 'building', 'wood', or 'puzzle'</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
