import React from 'react';
import { Star } from 'lucide-react';

interface RatingProps {
  rating: number;
  reviewCount?: number;
  showCount?: boolean;
  size?: number;
}

export const Rating: React.FC<RatingProps> = ({ rating, reviewCount, showCount = true, size = 16 }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.8125rem' }}>
      <div style={{ display: 'flex', color: 'var(--color-sun)' }}>
        {[...Array(5)].map((_, i) => {
          const filled = i < fullStars || (i === fullStars && hasHalfStar);
          return (
            <Star
              key={i}
              size={size}
              fill={filled ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth={1.5}
            />
          );
        })}
      </div>
      {showCount && (
        <span style={{ color: 'var(--color-soft-ink)', fontWeight: 600, marginLeft: '2px' }}>
          {rating.toFixed(1)} {reviewCount !== undefined && <span style={{ color: 'var(--color-muted)', fontWeight: 400 }}>({reviewCount})</span>}
        </span>
      )}
    </div>
  );
};
