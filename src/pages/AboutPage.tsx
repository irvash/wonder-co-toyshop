import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, HeartHandshake, Leaf, Sparkles, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export const AboutPage: React.FC = () => {
  return (
    <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding) 80px', width: '100%' }}>
      <Breadcrumbs items={[{ label: 'About Wonder & Co.' }]} />

      {/* Hero */}
      <section style={{ textAlign: 'center', maxWidth: '760px', margin: '32px auto 64px' }}>
        <span className="text-eyebrow">Our Story & Play Philosophy</span>
        <h1 className="text-display" style={{ margin: '16px 0', fontSize: '3rem' }}>
          We believe toys should inspire, not overstimulate.
        </h1>
        <p className="text-body-lg" style={{ color: 'var(--color-soft-ink)', lineHeight: 1.6 }}>
          Wonder & Co. was founded in London with a simple mission: to create a curated haven for parents and gifters seeking beautifully crafted, open-ended toys that encourage long-term curiosity and imagination.
        </p>
      </section>

      {/* Image & Narrative Grid */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '48px',
          alignItems: 'center',
          marginBottom: '80px'
        }}
      >
        <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', height: '420px', boxShadow: 'var(--shadow-md)' }}>
          <img
            src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=80"
            alt="Handcrafted wooden toys"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 className="text-h2">The Problem With Modern Toy Aisles</h2>
          <p className="text-body" style={{ color: 'var(--color-soft-ink)', lineHeight: 1.6 }}>
            Walk into a standard big-box toy store and you’re greeted by towering walls of disposable plastic, harsh flashing LED lights, and loud synthesized noise. Most of these toys dictate a single linear action before running out of batteries or breaking.
          </p>
          <p className="text-body" style={{ color: 'var(--color-soft-ink)', lineHeight: 1.6 }}>
            At Wonder & Co., we champion the opposite: high-longevity, tactile objects made from natural materials like FSC European beechwood, organic cotton, and recyclable non-toxic resins that invite children to lead the play rather than follow a script.
          </p>
        </div>
      </section>

      {/* 3 Pillars */}
      <section style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 className="text-h2">Our Four Core Commitments</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          <div style={{ padding: '32px', backgroundColor: 'var(--color-warm-white)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border-light)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-sun-light)', color: '#8c630d', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <HeartHandshake size={24} />
            </div>
            <h3 className="text-h3" style={{ marginBottom: '8px' }}>Open-Ended Longevity</h3>
            <p style={{ color: 'var(--color-soft-ink)', fontSize: '0.9375rem', lineHeight: 1.5 }}>
              Every item in our collection is evaluated for its growth potential, serving as a tactile building block for toddlers and a complex architectural tool for older kids.
            </p>
          </div>

          <div id="safety" style={{ padding: '32px', backgroundColor: 'var(--color-warm-white)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border-light)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-leaf-light)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-h3" style={{ marginBottom: '8px' }}>Uncompromising Safety</h3>
            <p style={{ color: 'var(--color-soft-ink)', fontSize: '0.9375rem', lineHeight: 1.5 }}>
              All products undergo rigorous UKCA, EN71, and ASTM chemical and structural testing. Free from phthalates, BPA, heavy metals, and toxic chemical dyes.
            </p>
          </div>

          <div id="sustainability" style={{ padding: '32px', backgroundColor: 'var(--color-warm-white)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border-light)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-sky)', color: 'var(--color-sky-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <Leaf size={24} />
            </div>
            <h3 className="text-h3" style={{ marginBottom: '8px' }}>Sustainable Materials</h3>
            <p style={{ color: 'var(--color-soft-ink)', fontSize: '0.9375rem', lineHeight: 1.5 }}>
              We partner exclusively with certified artisan workshops utilizing FSC timber, GOTS organic textiles, and plastic-free recyclable kraft mailers.
            </p>
          </div>

          <div style={{ padding: '32px', backgroundColor: 'var(--color-warm-white)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border-light)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--color-coral-light)', color: 'var(--color-coral)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <Sparkles size={24} />
            </div>
            <h3 className="text-h3" style={{ marginBottom: '8px' }}>Giftable Elegance</h3>
            <p style={{ color: 'var(--color-soft-ink)', fontSize: '0.9375rem', lineHeight: 1.5 }}>
              Every order arrives hand-wrapped in plastic-free tissue paper, with optional handwritten gift cards for birthday notes and presents.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section
        style={{
          backgroundColor: 'var(--color-ink)',
          color: 'var(--color-paper)',
          padding: '64px 32px',
          borderRadius: 'var(--radius-xl)',
          textAlign: 'center'
        }}
      >
        <h2 className="text-display" style={{ color: 'var(--color-paper)', marginBottom: '16px' }}>
          Ready to discover play that lasts?
        </h2>
        <p style={{ fontSize: '1.125rem', opacity: 0.85, maxWidth: '500px', margin: '0 auto 24px' }}>
          Explore our complete catalog of carefully chosen toys, puzzles, and creative craft sets.
        </p>
        <Link to="/shop" className="btn btn-coral btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          Shop All Toys <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
};
