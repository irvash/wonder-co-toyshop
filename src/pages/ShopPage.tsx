import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import { getAllProducts, filterProducts } from '../lib/products';
import { categories } from '../data/categories';
import { FilterState } from '../types';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ProductGrid } from '../components/product/ProductGrid';
import { CustomSelect } from '../components/ui/CustomSelect';
import styles from './ShopPage.module.scss';

export const ShopPage: React.FC = () => {
  const { category: categoryParam } = useParams<{ category?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Derive filter state from URL query parameters & params
  const currentCategory = categoryParam || searchParams.get('category') || 'all';
  const currentAge = searchParams.get('ageRange') || 'all';
  const currentPrice = searchParams.get('priceRange') || 'all';
  const currentAvailability = searchParams.get('inStock') === 'true';
  const currentSort = (searchParams.get('sort') as FilterState['sort']) || 'featured';
  const searchQuery = searchParams.get('q') || '';

  const activeFilters: FilterState = useMemo(() => ({
    category: currentCategory,
    ageRange: currentAge,
    priceRange: currentPrice,
    availability: currentAvailability,
    minRating: 0,
    sort: currentSort,
    searchQuery
  }), [currentCategory, currentAge, currentPrice, currentAvailability, currentSort, searchQuery]);

  const allProducts = getAllProducts();
  const filtered = useMemo(() => filterProducts(allProducts, activeFilters), [allProducts, activeFilters]);

  const updateFilter = (key: string, value: string | boolean) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value === 'all' || value === false || value === '') {
      nextParams.delete(key);
    } else {
      nextParams.set(key, String(value));
    }
    setSearchParams(nextParams);
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  const selectedCatObj = categories.find(c => c.slug === currentCategory);
  const pageTitle = selectedCatObj ? selectedCatObj.name : 'All Toys & Play Sets';
  const pageDesc = selectedCatObj ? selectedCatObj.description : 'Explore our full range of wooden blocks, puzzles, art supplies, and open-ended play sets.';

  return (
    <div className={styles.shopContainer}>
      <Breadcrumbs items={[{ label: 'Shop', href: '/shop' }, ...(selectedCatObj ? [{ label: selectedCatObj.name }] : [])]} />

      {/* Page Header */}
      <div className={styles.shopHeader}>
        <h1 className="text-h1" style={{ marginBottom: '8px' }}>{pageTitle}</h1>
        <p className="text-body" style={{ color: 'var(--color-soft-ink)', maxWidth: '640px' }}>{pageDesc}</p>
      </div>

      {/* Control Bar */}
      <div className={styles.controlBar}>
        <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--color-soft-ink)' }}>
          Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? 'toy' : 'toys'}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Mobile Filter Drawer Trigger */}
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className={`btn btn-secondary btn-sm ${styles.mobileFilterTrigger}`}
            style={{ alignItems: 'center', gap: '6px' }}
          >
            <SlidersHorizontal size={16} /> Filters
          </button>

          {/* Sort Select */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem' }}>
            <label htmlFor="sort-select" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>Sort by:</label>
            <CustomSelect
              id="sort-select"
              value={currentSort}
              onChange={val => updateFilter('sort', val)}
              options={[
                { value: 'featured', label: 'Featured' },
                { value: 'price-low', label: 'Price: Low to High' },
                { value: 'price-high', label: 'Price: High to Low' },
                { value: 'rating', label: 'Highest Rated' },
                { value: 'newest', label: 'New Arrivals' }
              ]}
              alignRight
              style={{ minWidth: '180px' }}
            />
          </div>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className={styles.layoutGrid}>
        {/* Desktop Sidebar Filters */}
        <aside className={styles.desktopSidebar} aria-label="Catalog filters">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Filters</h3>
            {(currentCategory !== 'all' || currentAge !== 'all' || currentPrice !== 'all' || currentAvailability) && (
              <button
                type="button"
                onClick={clearAllFilters}
                style={{ background: 'none', border: 'none', color: 'var(--color-coral)', fontSize: '0.8125rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <RotateCcw size={12} /> Clear all
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-muted)' }}>
              Category
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9375rem' }}>
              <button
                type="button"
                onClick={() => updateFilter('category', 'all')}
                style={{
                  background: 'none',
                  border: 'none',
                  textAlign: 'left',
                  fontWeight: currentCategory === 'all' ? 700 : 500,
                  color: currentCategory === 'all' ? 'var(--color-coral)' : 'var(--color-soft-ink)',
                  cursor: 'pointer'
                }}
              >
                All Categories
              </button>
              {categories.map(cat => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => updateFilter('category', cat.slug)}
                  style={{
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    fontWeight: currentCategory === cat.slug ? 700 : 500,
                    color: currentCategory === cat.slug ? 'var(--color-coral)' : 'var(--color-soft-ink)',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{cat.name}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>({cat.itemCount})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Age Filter */}
          <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '16px' }}>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-muted)' }}>
              Age Group
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9375rem' }}>
              {['all', '2–3 years', '4–5 years', '6–8 years', '9–12 years'].map(age => (
                <label key={age} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--color-soft-ink)' }}>
                  <input
                    type="radio"
                    name="age-filter"
                    checked={currentAge === age}
                    onChange={() => updateFilter('ageRange', age)}
                  />
                  <span>{age === 'all' ? 'All Ages' : age}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '16px' }}>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-muted)' }}>
              Price
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9375rem' }}>
              {[
                { label: 'All Prices', val: 'all' },
                { label: 'Under £25', val: 'under-25' },
                { label: '£25 – £50', val: '25-50' },
                { label: 'Over £50', val: 'over-50' }
              ].map(pr => (
                <label key={pr.val} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--color-soft-ink)' }}>
                  <input
                    type="radio"
                    name="price-filter"
                    checked={currentPrice === pr.val}
                    onChange={() => updateFilter('priceRange', pr.val)}
                  />
                  <span>{pr.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '16px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9375rem', fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={currentAvailability}
                onChange={e => updateFilter('inStock', e.target.checked)}
              />
              In Stock Only
            </label>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div>
          <ProductGrid products={filtered} columns={3} />
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      <div
        className={`${styles.modalOverlay} ${isMobileFilterOpen ? styles.open : ''}`}
        onClick={() => setIsMobileFilterOpen(false)}
        aria-hidden="true"
      />
      <div
        className={`${styles.modalDrawer} ${isMobileFilterOpen ? styles.open : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Filter Options"
      >
        <div className={styles.drawerHeader}>
          <h3>Filter Toys</h3>
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
            aria-label="Close filters"
          >
            <X size={20} />
          </button>
        </div>

        <div className={styles.drawerBody}>
          {/* Category Filter */}
          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-muted)' }}>
              Category
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                onClick={() => updateFilter('category', 'all')}
                style={{
                  background: 'none',
                  border: 'none',
                  textAlign: 'left',
                  fontWeight: currentCategory === 'all' ? 700 : 500,
                  color: currentCategory === 'all' ? 'var(--color-coral)' : 'var(--color-soft-ink)',
                  cursor: 'pointer'
                }}
              >
                All Categories
              </button>
              {categories.map(cat => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => updateFilter('category', cat.slug)}
                  style={{
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    fontWeight: currentCategory === cat.slug ? 700 : 500,
                    color: currentCategory === cat.slug ? 'var(--color-coral)' : 'var(--color-soft-ink)',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{cat.name}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>({cat.itemCount})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Age Filter */}
          <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '16px' }}>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-muted)' }}>
              Age Group
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['all', '2–3 years', '4–5 years', '6–8 years', '9–12 years'].map(age => (
                <label key={age} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="mobile-age-filter"
                    checked={currentAge === age}
                    onChange={() => updateFilter('ageRange', age)}
                  />
                  <span>{age === 'all' ? 'All Ages' : age}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '16px' }}>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-muted)' }}>
              Price
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { label: 'All Prices', val: 'all' },
                { label: 'Under £25', val: 'under-25' },
                { label: '£25 – £50', val: '25-50' },
                { label: 'Over £50', val: 'over-50' }
              ].map(pr => (
                <label key={pr.val} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="mobile-price-filter"
                    checked={currentPrice === pr.val}
                    onChange={() => updateFilter('priceRange', pr.val)}
                  />
                  <span>{pr.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '16px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={currentAvailability}
                onChange={e => updateFilter('inStock', e.target.checked)}
              />
              In Stock Only
            </label>
          </div>
        </div>

        <div className={styles.drawerFooter}>
          <button
            type="button"
            onClick={clearAllFilters}
            className="btn btn-outline btn-full"
          >
            Clear Filters
          </button>
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(false)}
            className="btn btn-coral btn-full"
          >
            Apply ({filtered.length})
          </button>
        </div>
      </div>
    </div>
  );
};
