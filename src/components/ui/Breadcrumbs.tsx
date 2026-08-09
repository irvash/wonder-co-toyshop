import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" style={{ padding: '16px 0', fontSize: '0.84375rem', color: 'var(--color-muted)' }}>
      <ol style={{ display: 'flex', alignItems: 'center', gap: '8px', listStyle: 'none', flexWrap: 'wrap' }}>
        <li>
          <Link to="/" style={{ color: 'var(--color-soft-ink)', fontWeight: 500 }}>
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <ChevronRight size={14} style={{ color: 'var(--color-muted-light)' }} />
              {isLast || !item.href ? (
                <span style={{ color: 'var(--color-ink)', fontWeight: 600 }} aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link to={item.href} style={{ color: 'var(--color-soft-ink)', fontWeight: 500 }}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
