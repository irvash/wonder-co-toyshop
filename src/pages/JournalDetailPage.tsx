import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { journalArticles } from '../data/journal';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Clock, ArrowLeft } from 'lucide-react';
import { Newsletter } from '../components/content/Newsletter';

export const JournalDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = journalArticles.find(a => a.slug === slug);

  if (!article) {
    return (
      <div style={{ maxWidth: '600px', margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
        <h1 className="text-h2" style={{ marginBottom: '16px' }}>Article Not Found</h1>
        <Link to="/journal" className="btn btn-primary btn-lg">Back to Journal</Link>
      </div>
    );
  }

  return (
    <div>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 var(--container-padding) 64px' }}>
        <Breadcrumbs items={[{ label: 'Play Journal', href: '/journal' }, { label: article.title }]} />

        {/* Header */}
        <div style={{ margin: '24px 0 32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.84375rem', marginBottom: '12px' }}>
            <span style={{ fontWeight: 700, color: 'var(--color-coral)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {article.category}
            </span>
            <span style={{ color: 'var(--color-muted)' }}>·</span>
            <span style={{ color: 'var(--color-muted)' }}>{article.date}</span>
            <span style={{ color: 'var(--color-muted)' }}>·</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--color-muted)' }}>
              <Clock size={14} /> {article.readTime}
            </span>
          </div>

          <h1 className="text-display" style={{ fontSize: '2.5rem', lineHeight: 1.25, color: 'var(--color-ink)', marginBottom: '20px' }}>
            {article.title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 0', borderTop: '1px solid var(--color-border-light)', borderBottom: '1px solid var(--color-border-light)' }}>
            <img src={article.author.avatar} alt={article.author.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
            <div>
              <strong style={{ fontSize: '0.9375rem', display: 'block', color: 'var(--color-ink)' }}>{article.author.name}</strong>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-muted)' }}>{article.author.role}</span>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', height: '400px', marginBottom: '40px', boxShadow: 'var(--shadow-md)' }}>
          <img src={article.heroImage} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        {/* Content Paragraphs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '1.125rem', lineHeight: 1.7, color: 'var(--color-soft-ink)' }}>
          {article.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div style={{ marginTop: '48px', paddingTop: '24px', borderTop: '1px solid var(--color-border)' }}>
          <Link to="/journal" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <ArrowLeft size={16} /> Back to Play Journal
          </Link>
        </div>
      </div>

      <Newsletter />
    </div>
  );
};
