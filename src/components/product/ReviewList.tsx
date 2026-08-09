import React, { useState } from 'react';
import { Rating } from '../ui/Rating';
import { CheckCircle2, ThumbsUp } from 'lucide-react';
import { Review } from '../../types';

interface ReviewListProps {
  rating: number;
  reviewCount: number;
  productName: string;
}

const mockReviews: Review[] = [
  {
    id: 'r1',
    reviewerName: 'Charlotte M.',
    date: 'July 24, 2026',
    rating: 5,
    title: 'Instant favorite in our home!',
    body: 'The quality of the craftsmanship is wonderful. Our 5-year-old hasn’t stopped building with it since it arrived. Magnetic pull is strong and safe.',
    verifiedPurchase: true
  },
  {
    id: 'r2',
    reviewerName: 'David K.',
    date: 'June 12, 2026',
    rating: 5,
    title: 'Beautiful design & durable materials',
    body: 'So glad we chose Wonder & Co. It’s hard to find toys that look great in the living room while keeping kids genuinely engaged for hours.',
    verifiedPurchase: true
  },
  {
    id: 'r3',
    reviewerName: 'Sophie B.',
    date: 'May 28, 2026',
    rating: 4,
    title: 'Great birthday present',
    body: 'Bought this for my nephew’s 6th birthday. Packaging was gorgeous and the toy itself is well crafted. High quality.',
    verifiedPurchase: true
  }
];

export const ReviewList: React.FC<ReviewListProps> = ({ rating, reviewCount, productName }) => {
  const [sort, setSort] = useState<'recent' | 'highest' | 'lowest'>('recent');

  return (
    <section style={{ marginTop: '64px', paddingTop: '48px', borderTop: '1px solid var(--color-border)' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '24px' }}>
        Customer Reviews for {productName}
      </h2>

      {/* Overview Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'auto 1fr',
          gap: '32px',
          padding: '24px',
          backgroundColor: 'var(--color-warm-white)',
          borderRadius: 'var(--radius-xl)',
          marginBottom: '32px',
          alignItems: 'center'
        }}
      >
        <div style={{ textAlign: 'center', paddingRight: '24px', borderRight: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1, color: 'var(--color-ink)' }}>
            {rating.toFixed(1)}
          </div>
          <Rating rating={rating} showCount={false} size={20} />
          <p style={{ fontSize: '0.8125rem', color: 'var(--color-muted)', marginTop: '4px' }}>
            Based on {reviewCount} reviews
          </p>
        </div>

        {/* Rating Bar Distribution */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '360px' }}>
          {[5, 4, 3, 2, 1].map(stars => {
            const pct = stars === 5 ? 85 : stars === 4 ? 12 : stars === 3 ? 3 : 0;
            return (
              <div key={stars} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.8125rem' }}>
                <span style={{ width: '40px', fontWeight: 600 }}>{stars}★</span>
                <div style={{ flex: 1, height: '8px', backgroundColor: 'var(--color-border)', borderRadius: 'var(--radius-pill)', overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', backgroundColor: 'var(--color-sun)' }} />
                </div>
                <span style={{ width: '32px', color: 'var(--color-muted)', textAlign: 'right' }}>{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reviews List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {mockReviews.map(rev => (
          <div
            key={rev.id}
            style={{
              padding: '20px',
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border-light)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.9375rem' }}>{rev.reviewerName}</span>
                  {rev.verifiedPurchase && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-success)', display: 'inline-flex', alignItems: 'center', gap: '2px', fontWeight: 600 }}>
                      <CheckCircle2 size={12} /> Verified Buyer
                    </span>
                  )}
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>{rev.date}</span>
              </div>
              <Rating rating={rev.rating} showCount={false} size={14} />
            </div>

            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '6px' }}>{rev.title}</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-soft-ink)', lineHeight: 1.5 }}>{rev.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
