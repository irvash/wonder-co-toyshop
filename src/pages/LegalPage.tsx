import React from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export const LegalPage: React.FC = () => {
  const { pathname } = useLocation();

  const isPrivacy = pathname.includes('privacy');
  const isTerms = pathname.includes('terms');

  const title = isPrivacy
    ? 'Privacy Policy'
    : isTerms
    ? 'Terms & Conditions'
    : 'Accessibility Commitment';

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 var(--container-padding) 80px' }}>
      <Breadcrumbs items={[{ label: title }]} />

      <div style={{ margin: '24px 0 32px' }}>
        <h1 className="text-h1">{title}</h1>
        <p style={{ color: 'var(--color-muted)', fontSize: '0.875rem', marginTop: '4px' }}>
          Last updated: August 2026
        </p>
      </div>

      <div
        style={{
          backgroundColor: '#ffffff',
          padding: '32px',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border-light)',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          lineHeight: 1.7,
          color: 'var(--color-soft-ink)'
        }}
      >
        {isPrivacy && (
          <>
            <h2 className="text-h3" style={{ color: 'var(--color-ink)' }}>1. Information We Collect</h2>
            <p>
              When navigating this website, local state (such as items added to your shopping cart or saved to your wishlist) is retained solely within your local browser storage (`localStorage` and `sessionStorage`).
            </p>

            <h2 className="text-h3" style={{ color: 'var(--color-ink)' }}>2. Cookies & Local Storage</h2>
            <p>
              We use essential client-side local storage keys to remember your preferences between sessions (such as cart contents, saved wishlist items, and recently viewed toys). You can clear this data at any time by clearing your browser cache.
            </p>
          </>
        )}

        {isTerms && (
          <>
            <h2 className="text-h3" style={{ color: 'var(--color-ink)' }}>1. Use of the Site</h2>
            <p>
              All product listings, reviews, prices, and articles are provided for illustrative shop browsing purposes.
            </p>

            <h2 className="text-h3" style={{ color: 'var(--color-ink)' }}>2. Intellectual Property</h2>
            <p>
              Design layouts, typography pairings, branding tokens, and code architecture belong to Wonder & Co. Sample photography is sourced under license from Unsplash.
            </p>
          </>
        )}

        {!isPrivacy && !isTerms && (
          <>
            <h2 className="text-h3" style={{ color: 'var(--color-ink)' }}>Accessibility Statement</h2>
            <p>
              Wonder & Co. is committed to digital accessibility. We strive to conform to WCAG 2.1 Level AA standards, ensuring high typographic contrast, full keyboard navigation, screen-reader friendly ARIA labels, and responsive layout behavior across all screen sizes.
            </p>
          </>
        )}
      </div>
    </div>
  );
};
