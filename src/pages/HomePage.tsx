import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, HeartHandshake, Truck, RotateCcw, Sparkles } from 'lucide-react';
import { getFeaturedProducts } from '../lib/products';
import { categories } from '../data/categories';
import { collections } from '../data/collections';
import { journalArticles } from '../data/journal';
import { ProductGrid } from '../components/product/ProductGrid';
import { CategoryCard } from '../components/content/CategoryCard';
import { CollectionCard } from '../components/content/CollectionCard';
import { JournalCard } from '../components/content/JournalCard';
import { Newsletter } from '../components/content/Newsletter';
import styles from './HomePage.module.scss';
import heroWoodenBlocksImage from '../assets/images/hero_wooden_blocks_1786267291005.jpg';

export const HomePage: React.FC = () => {
  const featuredProducts = getFeaturedProducts().slice(0, 8);

  return (
    <div className={styles.homeWrapper}>
      {/* 1. Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <span className="text-eyebrow">Curated Toys for Children Aged 2–12</span>
            <h1 className="text-display" style={{ color: 'var(--color-ink)' }}>
              Big ideas start small.
            </h1>
            <p className="text-body-lg" style={{ color: 'var(--color-soft-ink)', maxWidth: '520px' }}>
              Wooden building sets, creative crafts, and open-ended toys. Crafted from FSC-certified wood, organic cotton, and safe finishes.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '8px' }}>
              <Link to="/shop" className="btn btn-coral btn-lg">
                Shop Toys <ArrowRight size={18} />
              </Link>
              <Link to="/collections" className="btn btn-outline btn-lg">
                Explore Collections
              </Link>
            </div>
          </div>

          <div className={styles.heroImageWrapper}>
            <div className={styles.heroImageCard}>
              <img
                src={heroWoodenBlocksImage}
                alt="Handcrafted wooden building block set for kids"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Highlight Card */}
            <div className={styles.floatingCard}>
              <Sparkles size={24} style={{ color: 'var(--color-sun)' }} />
              <div>
                <p style={{ fontSize: '0.875rem', fontWeight: 700, margin: 0 }}>Award-Winning Selection</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)', margin: 0 }}>100% Non-Toxic & Safety Verified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Reassurance Strip */}
      <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding)', width: '100%' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            backgroundColor: '#ffffff',
            padding: '32px',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-border-light)',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-sun-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8c630d' }}>
              <HeartHandshake size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, margin: 0 }}>Carefully Vetted</h4>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-muted)', margin: 0 }}>Curated for play longevity</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-leaf-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-success)' }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, margin: 0 }}>Child-Friendly Materials</h4>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-muted)', margin: 0 }}>UKCA & EN71 certified</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-sky)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-sky-dark)' }}>
              <RotateCcw size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, margin: 0 }}>Easy 30-Day Returns</h4>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-muted)', margin: 0 }}>Stress-free exchanges</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-coral-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-coral)' }}>
              <Truck size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, margin: 0 }}>Fast Delivery</h4>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-muted)', margin: 0 }}>Free shipping over £60</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Shop by Age */}
      <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding)', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
          <div>
            <span className="text-eyebrow">Age-Appropriate Play</span>
            <h2 className="text-h2">Shop toys by age</h2>
          </div>
          <Link to="/shop" style={{ fontWeight: 700, color: 'var(--color-coral)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
            View All Catalog <ArrowRight size={16} />
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          {[
            { age: '2–3 years', desc: 'Tactile blocks & sensory exploration', img: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80', href: '/shop?ageRange=2%E2%80%933+years' },
            { age: '4–5 years', desc: 'Pretend play & imaginative building', img: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=600&q=80', href: '/shop?ageRange=4%E2%80%935+years' },
            { age: '6–8 years', desc: 'Crafts, puzzles & outdoor gear', img: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=600&q=80', href: '/shop?ageRange=6%E2%80%938+years' },
            { age: '9–12 years', desc: 'Robotics, architecture & science', img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80', href: '/shop?ageRange=9%E2%80%9312+years' }
          ].map(card => (
            <Link
              key={card.age}
              to={card.href}
              style={{
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                backgroundColor: 'var(--color-warm-white)',
                border: '1px solid var(--color-border-light)',
                textDecoration: 'none',
                color: 'var(--color-ink)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform var(--transition-normal)'
              }}
            >
              <div style={{ height: '180px', overflow: 'hidden' }}>
                <img src={card.img} alt={card.age} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>{card.age}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-soft-ink)', margin: 0 }}>{card.desc}</p>
                <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-coral)', marginTop: '8px' }}>
                  Explore Toys →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Featured Products */}
      <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding)', width: '100%' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px' }}>
          <span className="text-eyebrow">Most Loved</span>
          <h2 className="text-h2">The ones everyone’s talking about</h2>
        </div>
        <ProductGrid products={featuredProducts} columns={4} />
      </section>

      {/* 5. Editorial Collection Feature */}
      <section className={styles.editorialSection}>
        <div className={styles.editorialGrid}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <span className="text-eyebrow" style={{ color: 'var(--color-sky-dark)' }}>Editorial Story</span>
            <h2 className="text-display" style={{ fontSize: '2.75rem', color: 'var(--color-ink)' }}>
              Make room for imagination.
            </h2>
            <p className="text-body-lg" style={{ color: 'var(--color-soft-ink)' }}>
              Open-ended toys give children more than something to do. They give them somewhere to go. From soaring towers to quiet storytelling shadow theatres, discover toys that evolve with every age.
            </p>
            <div>
              <Link to="/collections/little-builders" className="btn btn-primary btn-lg">
                Explore Imaginative Play <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div
            style={{
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              maxHeight: '420px'
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=80"
              alt="Imaginative wooden market play"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* 6. Shop by Category Grid */}
      <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding)', width: '100%' }}>
        <div style={{ marginBottom: '32px' }}>
          <span className="text-eyebrow">Explore Collections</span>
          <h2 className="text-h2">Shop by category</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '20px' }}>
          {categories.map(cat => (
            <CategoryCard key={cat.slug} category={cat} />
          ))}
        </div>
      </section>

      {/* 7. Curated Collections Showcase */}
      <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding)', width: '100%' }}>
        <div style={{ marginBottom: '32px' }}>
          <span className="text-eyebrow">Thoughtful Edits</span>
          <h2 className="text-h2">Curated for every occasion</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {collections.slice(0, 3).map(col => (
            <CollectionCard key={col.id} collection={col} />
          ))}
        </div>
      </section>

      {/* 8. Brand Story */}
      <section className={styles.philosophyBanner}>
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            padding: '0 24px'
          }}
        >
          <span className="text-eyebrow" style={{ color: 'var(--color-sun)' }}>The Wonder & Co. Philosophy</span>
          <h2 className="text-display" style={{ color: 'var(--color-paper)' }}>
            Less noise. More wonder.
          </h2>
          <p className="text-body-lg" style={{ opacity: 0.85, lineHeight: 1.6 }}>
            We carefully choose toys that encourage problem solving, independent play, and shared family moments. No cheap flashing plastic, no battery dependence. Just beautiful design and endless possibilities.
          </p>
          <div style={{ marginTop: '12px' }}>
            <Link to="/about" className="btn btn-coral btn-lg">
              Why Wonder & Co.
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Play Journal Preview */}
      <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding)', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
          <div>
            <span className="text-eyebrow">Play & Parenting</span>
            <h2 className="text-h2">From our Journal</h2>
          </div>
          <Link to="/journal" style={{ fontWeight: 700, color: 'var(--color-coral)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
            Read All Articles <ArrowRight size={16} />
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {journalArticles.map(art => (
            <JournalCard key={art.id} article={art} />
          ))}
        </div>
      </section>

      {/* 10. Newsletter */}
      <Newsletter />
    </div>
  );
};
