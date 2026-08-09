import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, RotateCcw } from 'lucide-react';
import { searchProducts } from '../lib/products';
import { ProductGrid } from '../components/product/ProductGrid';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [inputVal, setInputVal] = useState(query);

  const results = query.trim() ? searchProducts(query) : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      setSearchParams({ q: inputVal.trim() });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding) 80px', width: '100%' }}>
      <Breadcrumbs items={[{ label: 'Search Results' }]} />

      <div style={{ maxWidth: '640px', margin: '24px auto 40px', textAlign: 'center' }}>
        <h1 className="text-h1" style={{ marginBottom: '16px' }}>Catalog Search</h1>

        <form onSubmit={handleSearchSubmit} style={{ position: 'relative' }}>
          <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
          <input
            type="text"
            className="form-input"
            placeholder="Search toys by name, age, or material (e.g. 'wooden', 'building', 'blocks')..."
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            style={{ paddingLeft: '48px', fontSize: '1rem', borderRadius: 'var(--radius-pill)' }}
          />
        </form>
      </div>

      {query ? (
        <div>
          <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontSize: '1rem', color: 'var(--color-soft-ink)' }}>
              Found <strong>{results.length}</strong> {results.length === 1 ? 'toy' : 'toys'} for "<strong>{query}</strong>"
            </p>
          </div>

          {results.length > 0 ? (
            <ProductGrid products={results} columns={4} />
          ) : (
            <div style={{ textAlign: 'center', padding: '64px 20px', backgroundColor: 'var(--color-warm-white)', borderRadius: 'var(--radius-xl)' }}>
              <p style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-ink)', marginBottom: '8px' }}>
                No toys found matching "{query}"
              </p>
              <p style={{ color: 'var(--color-muted)', marginBottom: '24px' }}>
                Try checking for typos or searching for broader terms like "blocks", "wooden", "crafts", or "puzzles".
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/shop" className="btn btn-primary">Browse All Toys</Link>
                <Link to="/shop/building-sets" className="btn btn-secondary">Building Sets</Link>
                <Link to="/shop/pretend-play" className="btn btn-secondary">Pretend Play</Link>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--color-muted)' }}>
          Type a search term above to find toys across our entire catalog.
        </div>
      )}
    </div>
  );
};
