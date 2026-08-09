import React from 'react';
import { collections } from '../data/collections';
import { CollectionCard } from '../components/content/CollectionCard';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export const CollectionsPage: React.FC = () => {
  return (
    <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding) 80px', width: '100%' }}>
      <Breadcrumbs items={[{ label: 'Curated Collections' }]} />

      <div style={{ margin: '16px 0 40px' }}>
        <span className="text-eyebrow">Curated Play Themes</span>
        <h1 className="text-h1" style={{ marginTop: '4px' }}>Curated Play Collections</h1>
        <p style={{ color: 'var(--color-soft-ink)', maxWidth: '600px', marginTop: '8px' }}>
          Explore our thematic edits designed to inspire specific play modes, from quiet bedtime puzzles to outdoor backyard expeditions.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: '32px' }}>
        {collections.map(col => (
          <CollectionCard key={col.id} collection={col} />
        ))}
      </div>
    </div>
  );
};
