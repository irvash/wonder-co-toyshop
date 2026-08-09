import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronDown, ChevronUp } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { megaMenuData, mainNavLinks } from '../../data/navigation';
import styles from './MobileMenu.module.scss';

export const MobileMenu: React.FC = () => {
  const { isMobileMenuOpen, setIsMobileMenuOpen } = useShop();
  const [openSection, setOpenSection] = useState<'categories' | 'ages' | null>('categories');

  if (!isMobileMenuOpen) return null;

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <div
        className={`${styles.overlay} ${isMobileMenuOpen ? styles.open : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />
      <div
        className={`${styles.drawer} ${isMobileMenuOpen ? styles.open : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
      >
        <div className={styles.header}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700 }}>
            Wonder & Co.
          </span>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              minWidth: '36px',
              minHeight: '36px',
              borderRadius: 'var(--radius-sm)'
            }}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.accordionItem}>
            <button
              type="button"
              className={styles.accordionHeader}
              onClick={() => setOpenSection(prev => prev === 'categories' ? null : 'categories')}
            >
              Shop by Category
              <span style={{ display: 'inline-flex', flexShrink: 0 }}>
                {openSection === 'categories' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </span>
            </button>
            {openSection === 'categories' && (
              <div className={styles.accordionContent}>
                <Link to="/shop" onClick={handleLinkClick} style={{ fontWeight: 700, color: 'var(--color-coral)' }}>
                  All Toys Catalog →
                </Link>
                {megaMenuData.shopByType.map(item => (
                  <Link key={item.label} to={item.href} onClick={handleLinkClick}>
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className={styles.accordionItem}>
            <button
              type="button"
              className={styles.accordionHeader}
              onClick={() => setOpenSection(prev => prev === 'ages' ? null : 'ages')}
            >
              Shop by Age
              <span style={{ display: 'inline-flex', flexShrink: 0 }}>
                {openSection === 'ages' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </span>
            </button>
            {openSection === 'ages' && (
              <div className={styles.accordionContent}>
                {megaMenuData.shopByAge.map(item => (
                  <Link key={item.label} to={item.href} onClick={handleLinkClick}>
                    Ages {item.label} ({item.desc})
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className={styles.navGroup}>
            <Link to="/collections" onClick={handleLinkClick}>
              Curated Collections
            </Link>
            <Link to="/about" onClick={handleLinkClick}>
              About Wonder & Co.
            </Link>
            <Link to="/journal" onClick={handleLinkClick}>
              Play Journal
            </Link>
            <Link to="/faq" onClick={handleLinkClick}>
              Help & FAQ
            </Link>
            <Link to="/contact" onClick={handleLinkClick}>
              Contact Us
            </Link>
            <Link to="/wishlist" onClick={handleLinkClick} style={{ color: 'var(--color-coral)' }}>
              Saved Wishlist
            </Link>
          </div>
        </div>

        <div className={styles.footer}>
          <p>Free UK delivery on orders over £60</p>
          <p style={{ marginTop: '4px' }}>Toys made for real play.</p>
        </div>
      </div>
    </>
  );
};
