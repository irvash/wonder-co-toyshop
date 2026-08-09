import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { collections } from '../data/collections';
import { getProductsByCollection } from '../lib/products';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ProductGrid } from '../components/product/ProductGrid';

export const CollectionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const collection = collections.find(c => c.slug === slug);

  if (!collection) {
    return (
      <div style={{ maxWidth: '600px', margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
        <h1 className="text-h2" style={{ marginBottom: '16px' }}>Collection Not Found</h1>
        <Link to="/collections" className="btn btn-primary btn-lg">Back to Collections</Link>
      </div>
    );
  }

  const products = getProductsByCollection(collection.id);

  return (
    <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding) 80px', width: '100%' }}>
      <Breadcrumbs items={[{ label: 'Collections', href: '/collections' }, { label: collection.name }]} />

      {/* Collection Hero */}
      <div
        style={{
          backgroundColor: collection.bgAccent || 'var(--color-warm-white)',
          borderRadius: 'var(--radius-xl)',
          padding: '48px',
          margin: '24px 0 48px',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '40px',
          alignItems: 'center',
          border: '1px solid var(--color-border-light)'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <span className="text-eyebrow">{collection.tagline}</span>
          <h1 className="text-display" style={{ fontSize: '2.5rem' }}>{collection.name}</h1>
          <p className="text-body-lg" style={{ color: 'var(--color-soft-ink)' }}>{collection.description}</p>
        </div>

        <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '260px' }}>
          <img src={collection.heroImage} alt={collection.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <h2 className="text-h2">Toys in this Collection ({products.length})</h2>
      </div>

      <ProductGrid products={products} columns={4} />
    </div>
  );
};
