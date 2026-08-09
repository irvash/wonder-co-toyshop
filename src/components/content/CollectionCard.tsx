import React from 'react';
import { Link } from 'react-router-dom';
import { Collection } from '../../types';
import { ArrowRight } from 'lucide-react';

interface CollectionCardProps {
  collection: Collection;
}

export const CollectionCard: React.FC<CollectionCardProps> = ({ collection }) => {
  return (
    <Link
      to={`/collections/${collection.slug}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        backgroundColor: collection.bgAccent || 'var(--color-warm-white)',
        border: '1px solid var(--color-border-light)',
        textDecoration: 'none',
        color: 'var(--color-ink)',
        transition: 'transform var(--transition-normal), box-shadow var(--transition-normal)'
      }}
    >
      <div style={{ height: '200px', overflow: 'hidden' }}>
        <img
          src={collection.heroImage}
          alt={collection.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-coral)' }}>
          {collection.tagline}
        </span>
        <h3 style={{ fontSize: '1.375rem', fontWeight: 700, margin: 0 }}>{collection.name}</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-soft-ink)', margin: 0, lineHeight: 1.5 }}>
          {collection.description}
        </p>
        <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-ink)', display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '12px' }}>
          Explore Collection <ArrowRight size={16} />
        </span>
      </div>
    </Link>
  );
};
