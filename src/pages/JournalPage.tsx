import React from 'react';
import { journalArticles } from '../data/journal';
import { JournalCard } from '../components/content/JournalCard';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export const JournalPage: React.FC = () => {
  return (
    <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding) 80px', width: '100%' }}>
      <Breadcrumbs items={[{ label: 'Play Journal' }]} />

      <div style={{ margin: '16px 0 40px' }}>
        <span className="text-eyebrow">Play & Parenting Inspiration</span>
        <h1 className="text-h1" style={{ marginTop: '4px' }}>The Wonder & Co. Play Journal</h1>
        <p style={{ color: 'var(--color-soft-ink)', maxWidth: '600px', marginTop: '8px' }}>
          Guides, activity ideas, developmental insights, and advice for choosing toys that nurture lifelong imagination.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: '32px' }}>
        {journalArticles.map(article => (
          <JournalCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
};
