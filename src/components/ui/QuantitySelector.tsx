import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  max = 99,
  size = 'md'
}) => {
  const isSm = size === 'sm';
  const padding = isSm ? '4px 8px' : '8px 12px';
  const btnSize = isSm ? 14 : 16;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        backgroundColor: '#ffffff',
        overflow: 'hidden'
      }}
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        style={{
          border: 'none',
          background: 'none',
          padding,
          cursor: quantity <= min ? 'not-allowed' : 'pointer',
          opacity: quantity <= min ? 0.4 : 1,
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0
        }}
      >
        <Minus size={btnSize} />
      </button>

      <span
        style={{
          display: 'inline-block',
          padding: '0 8px',
          fontWeight: 600,
          fontSize: isSm ? '0.8125rem' : '0.9375rem',
          minWidth: isSm ? '32px' : '36px',
          textAlign: 'center',
          fontVariantNumeric: 'tabular-nums',
          userSelect: 'none'
        }}
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={onIncrease}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        style={{
          border: 'none',
          background: 'none',
          padding,
          cursor: quantity >= max ? 'not-allowed' : 'pointer',
          opacity: quantity >= max ? 0.4 : 1,
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0
        }}
      >
        <Plus size={btnSize} />
      </button>
    </div>
  );
};
