import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../../types';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/shop/${category.slug}`}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        minHeight: '220px',
        padding: '24px',
        color: '#ffffff',
        textDecoration: 'none',
        boxShadow: 'var(--shadow-sm)',
        transition: 'transform var(--transition-normal), box-shadow var(--transition-normal)'
      }}
      className="group"
    >
      <img
        src={category.image}
        alt={category.name}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
          transition: 'transform var(--transition-smooth)'
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(23, 33, 43, 0.82) 0%, rgba(23, 33, 43, 0.2) 60%, rgba(23, 33, 43, 0) 100%)',
          zIndex: 2
        }}
      />
      <div style={{ position: 'relative', zIndex: 3, display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-sun)' }}>
          {category.itemCount} Toys
        </span>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {category.name}
          <ArrowRight size={18} />
        </h3>
        <p style={{ fontSize: '0.8125rem', opacity: 0.85, margin: 0, lineClamp: 2 }}>
          {category.description}
        </p>
      </div>
    </Link>
  );
};
