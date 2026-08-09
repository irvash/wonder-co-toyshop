import React from 'react';
import { Link } from 'react-router-dom';
import { JournalArticle } from '../../types';
import { ArrowRight, Clock } from 'lucide-react';

interface JournalCardProps {
  article: JournalArticle;
}

export const JournalCard: React.FC<JournalCardProps> = ({ article }) => {
  return (
    <article
      style={{
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border-light)',
        overflow: 'hidden',
        transition: 'transform var(--transition-normal), box-shadow var(--transition-normal)'
      }}
    >
      <Link to={`/journal/${article.slug}`} style={{ height: '220px', overflow: 'hidden' }}>
        <img
          src={article.heroImage}
          alt={article.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Link>
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--color-muted)' }}>
          <span style={{ fontWeight: 700, color: 'var(--color-coral)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {article.category}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} /> {article.readTime}
          </span>
        </div>

        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.3, margin: 0 }}>
          <Link to={`/journal/${article.slug}`} style={{ color: 'var(--color-ink)', textDecoration: 'none' }}>
            {article.title}
          </Link>
        </h3>

        <p style={{ fontSize: '0.875rem', color: 'var(--color-soft-ink)', lineHeight: 1.5, margin: 0 }}>
          {article.snippet}
        </p>

        <div style={{ marginTop: 'auto', paddingTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--color-border-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img
              src={article.author.avatar}
              alt={article.author.name}
              style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-ink)' }}>
              {article.author.name}
            </span>
          </div>

          <Link
            to={`/journal/${article.slug}`}
            style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-coral)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
          >
            Read <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
};
