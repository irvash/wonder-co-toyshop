import React from 'react';
import { Product } from '../../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  columns?: 3 | 4;
  emptyMessage?: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  columns = 4,
  emptyMessage = 'No toys found matching your criteria.'
}) => {
  if (products.length === 0) {
    return (
      <div
        style={{
          padding: '64px 24px',
          textAlign: 'center',
          backgroundColor: 'var(--color-warm-white)',
          borderRadius: 'var(--radius-lg)',
          border: '1px dashed var(--color-border)'
        }}
      >
        <p style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-ink)', marginBottom: '8px' }}>
          {emptyMessage}
        </p>
        <p style={{ color: 'var(--color-muted)', fontSize: '0.9375rem' }}>
          Try adjusting your filters or search terms.
        </p>
      </div>
    );
  }

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gap: '24px',
    gridTemplateColumns: columns === 4 
      ? 'repeat(auto-fill, minmax(260px, 1fr))' 
      : 'repeat(auto-fill, minmax(300px, 1fr))'
  };

  return (
    <div style={gridStyle}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
