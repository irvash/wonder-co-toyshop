import React, { useState } from 'react';
import { faqItems } from '../data/faq';
import { FAQItem } from '../types';
import { ChevronDown, ChevronUp, Search, HelpCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Link } from 'react-router-dom';

export const FAQPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [openId, setOpenId] = useState<string | null>('f1');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Orders', 'Delivery', 'Returns', 'Products', 'Safety', 'Account'];

  const filteredFaqs = faqItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesQuery = !searchQuery.trim() || 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 var(--container-padding) 80px' }}>
      <Breadcrumbs items={[{ label: 'Help & FAQ' }]} />

      <div style={{ textAlign: 'center', margin: '24px 0 40px' }}>
        <span className="text-eyebrow">Customer Support</span>
        <h1 className="text-h1" style={{ margin: '8px 0' }}>Frequently Asked Questions</h1>
        <p style={{ color: 'var(--color-soft-ink)', fontSize: '1.0625rem' }}>
          Have a question about delivery, returns, or toy safety? We’re here to help.
        </p>

        {/* Search Bar */}
        <div style={{ position: 'relative', maxWidth: '480px', margin: '24px auto 0' }}>
          <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
          <input
            type="text"
            className="form-input"
            placeholder="Search help topics..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{ paddingLeft: '48px', fontSize: '1rem', borderRadius: 'var(--radius-pill)' }}
          />
        </div>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '32px' }}>
        {categories.map(cat => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
            style={{ borderRadius: 'var(--radius-pill)' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredFaqs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--color-muted)' }}>
            <p>No questions found matching "<strong>{searchQuery}</strong>"</p>
          </div>
        ) : (
          filteredFaqs.map(faq => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--color-border-light)',
                  overflow: 'hidden'
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  style={{
                    width: '100%',
                    padding: '20px',
                    background: 'none',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    textAlign: 'left',
                    fontWeight: 700,
                    fontSize: '1.0625rem',
                    color: 'var(--color-ink)',
                    cursor: 'pointer'
                  }}
                >
                  <span>{faq.question}</span>
                  <span style={{ display: 'inline-flex', flexShrink: 0 }}>
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </span>
                </button>
                {isOpen && (
                  <div
                    style={{
                      padding: '0 20px 20px',
                      color: 'var(--color-soft-ink)',
                      fontSize: '0.9375rem',
                      lineHeight: 1.6,
                      borderTop: '1px solid var(--color-border-light)',
                      paddingTop: '16px'
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Contact Shortcut */}
      <div
        style={{
          marginTop: '64px',
          padding: '32px',
          backgroundColor: 'var(--color-warm-white)',
          borderRadius: 'var(--radius-xl)',
          textAlign: 'center',
          border: '1px solid var(--color-border-light)'
        }}
      >
        <HelpCircle size={32} style={{ color: 'var(--color-coral)', marginBottom: '12px' }} />
        <h3 className="text-h3" style={{ marginBottom: '8px' }}>Still have questions?</h3>
        <p style={{ color: 'var(--color-soft-ink)', marginBottom: '20px' }}>
          Our London customer care team is available Monday to Friday, 9am–5pm.
        </p>
        <Link to="/contact" className="btn btn-coral">
          Get in Touch With Us
        </Link>
      </div>
    </div>
  );
};
