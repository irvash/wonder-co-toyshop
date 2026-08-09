import React from 'react';

interface BadgeProps {
  label: string;
  variant?: 'Best Seller' | 'New Arrival' | 'Award Winner' | 'Eco-friendly' | 'Staff Pick' | 'dark' | 'coral' | 'sky';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ label, variant, className = '' }) => {
  let badgeClass = 'badge-dark';
  if (variant === 'Best Seller' || variant === 'coral') badgeClass = 'badge-coral';
  else if (variant === 'New Arrival' || variant === 'sky') badgeClass = 'badge-sky';
  else if (variant === 'Award Winner') badgeClass = 'badge-sun';
  else if (variant === 'Eco-friendly') badgeClass = 'badge-leaf';
  else if (variant === 'Staff Pick') badgeClass = 'badge-lavender';

  return <span className={`badge ${badgeClass} ${className}`}>{label}</span>;
};
