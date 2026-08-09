import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Truck, RotateCcw } from 'lucide-react';
import { Product } from '../../types';

interface ProductAccordionProps {
  product: Product;
}

export const ProductAccordion: React.FC<ProductAccordionProps> = ({ product }) => {
  const [openSection, setOpenSection] = useState<string | null>('details');

  const toggleSection = (section: string) => {
    setOpenSection(prev => prev === section ? null : section);
  };

  const sections = [
    {
      id: 'details',
      title: 'Details & Materials',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9375rem', color: 'var(--color-soft-ink)' }}>
          <p>{product.description}</p>
          <div style={{ marginTop: '8px', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '8px 16px' }}>
            <strong>Materials:</strong> <span>{product.materials}</span>
            <strong>Dimensions:</strong> <span>{product.dimensions}</span>
            {product.pieces && <><strong>Pieces:</strong> <span>{product.pieces} pieces</span></>}
          </div>
        </div>
      )
    },
    {
      id: 'included',
      title: "What's Included",
      content: product.whatsIncluded && product.whatsIncluded.length > 0 ? (
        <ul style={{ paddingLeft: '20px', color: 'var(--color-soft-ink)', fontSize: '0.9375rem', lineHeight: '1.6' }}>
          {product.whatsIncluded.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      ) : (
        <p style={{ color: 'var(--color-soft-ink)', fontSize: '0.9375rem' }}>Full product set with storage packaging.</p>
      )
    },
    {
      id: 'safety',
      title: 'Age & Safety Standards',
      content: (
        <p style={{ color: 'var(--color-soft-ink)', fontSize: '0.9375rem', lineHeight: '1.6' }}>
          {product.ageAndSafety || 'Tested and verified compliant with UKCA, EN71, and ASTM international safety standards. Non-toxic, lead-free finish.'}
        </p>
      )
    },
    {
      id: 'delivery',
      title: 'Delivery & Returns',
      content: (
        <div style={{ color: 'var(--color-soft-ink)', fontSize: '0.9375rem', lineHeight: '1.6' }}>
          <p style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Truck size={16} style={{ color: 'var(--color-coral)', flexShrink: 0 }} />
            <span><strong>Free UK Standard Delivery</strong> on orders over £60 (2–4 working days).</span>
          </p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <RotateCcw size={16} style={{ color: 'var(--color-coral)', flexShrink: 0 }} />
            <span><strong>Hassle-Free 30-Day Returns</strong>: Return unused items in original packaging.</span>
          </p>
        </div>
      )
    },
    {
      id: 'care',
      title: 'Care Instructions',
      content: (
        <p style={{ color: 'var(--color-soft-ink)', fontSize: '0.9375rem' }}>
          {product.careInstructions || 'Wipe clean with a damp cloth and mild soap. Avoid soaking or abrasive sponges.'}
        </p>
      )
    }
  ];

  return (
    <div style={{ borderTop: '1px solid var(--color-border)', marginTop: '32px' }}>
      {sections.map(sec => {
        const isOpen = openSection === sec.id;
        return (
          <div key={sec.id} style={{ borderBottom: '1px solid var(--color-border-light)' }}>
            <button
              type="button"
              onClick={() => toggleSection(sec.id)}
              style={{
                width: '100%',
                padding: '16px 0',
                background: 'none',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '1rem',
                fontWeight: 700,
                color: 'var(--color-ink)'
              }}
            >
              {sec.title}
              <span style={{ display: 'inline-flex', flexShrink: 0 }}>
                {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </span>
            </button>
            {isOpen && (
              <div style={{ paddingBottom: '20px' }}>
                {sec.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
