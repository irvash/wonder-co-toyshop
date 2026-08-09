import React from 'react';

interface PriceProps {
  price: number;
  compareAtPrice?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Price: React.FC<PriceProps> = ({ price, compareAtPrice, size = 'md', className = '' }) => {
  const formattedPrice = `£${price.toFixed(0)}`;
  const formattedCompare = compareAtPrice ? `£${compareAtPrice.toFixed(0)}` : null;

  let sizeClass = 'text-price';
  if (size === 'sm') sizeClass = 'text-body-sm font-semibold';
  if (size === 'lg') sizeClass = 'text-h2 font-bold';

  return (
    <div className={`inline-flex items-baseline ${className}`}>
      <span className={sizeClass}>{formattedPrice}</span>
      {formattedCompare && (
        <span className="text-price-compare">{formattedCompare}</span>
      )}
    </div>
  );
};
