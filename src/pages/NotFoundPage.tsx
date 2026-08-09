import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div style={{ maxWidth: '600px', margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
      <div
        style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          backgroundColor: 'var(--color-sun-light)',
          color: '#8c630d',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '20px'
        }}
      >
        <Compass size={36} />
      </div>

      <span className="text-eyebrow">404 Error</span>
      <h1 className="text-display" style={{ margin: '12px 0 16px', fontSize: '2.5rem' }}>
        Looks like this page went exploring.
      </h1>
      <p style={{ color: 'var(--color-soft-ink)', fontSize: '1.0625rem', marginBottom: '32px' }}>
        The link you followed might be broken or the page may have been moved. Let’s guide you back to our shelves.
      </p>

      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/" className="btn btn-primary btn-lg">
          Back to Homepage
        </Link>
        <Link to="/shop" className="btn btn-coral btn-lg">
          Explore Toys <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
};
