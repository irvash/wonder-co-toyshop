import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, Sparkles, ChevronDown } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { AnnouncementBar } from './AnnouncementBar';
import { megaMenuData } from '../../data/navigation';
import styles from './Header.module.scss';

export const Header: React.FC = () => {
  const {
    cartCount,
    wishlistCount,
    setIsCartOpen,
    setIsSearchOpen,
    setIsMobileMenuOpen
  } = useShop();

  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const location = useLocation();

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsMegaMenuOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 180);
  };

  const handleFocus = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsMegaMenuOpen(true);
  };

  const handleBlur = (e: React.FocusEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsMegaMenuOpen(false);
    }
  };

  return (
    <header className={styles.headerWrapper}>
      <AnnouncementBar />
      <div className={styles.headerContainer}>
        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(true)}
          className={styles.mobileMenuBtn}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>

        {/* Brand Logo */}
        <Link to="/" className={styles.brandLogo} aria-label="Wonder & Co. Homepage">
          <Sparkles size={20} className="text-coral" style={{ color: 'var(--color-coral)' }} />
          Wonder <span className={styles.accent}>&</span> Co.
        </Link>

        {/* Desktop Navigation Links */}
        <nav className={styles.desktopNav} aria-label="Main Navigation">
          <div
            className={styles.shopNavWrapper}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={e => {
              if (e.key === 'Escape') setIsMegaMenuOpen(false);
            }}
          >
            <Link
              to="/shop"
              className={`${styles.navLink} ${location.pathname.startsWith('/shop') ? styles.active : ''}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              Shop <ChevronDown size={14} />
            </Link>

            {/* Desktop Mega Menu Dropdown */}
            {isMegaMenuOpen && (
              <div className={styles.megaMenu}>
                <div className={styles.megaMenuInner}>
                  <div className={styles.megaCol}>
                    <h4>Shop by Age</h4>
                    <ul>
                      {megaMenuData.shopByAge.map(item => (
                        <li key={item.label}>
                          <Link to={item.href} onClick={() => setIsMegaMenuOpen(false)}>
                            <strong>Ages {item.label}</strong>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.megaCol}>
                    <h4>Shop by Type</h4>
                    <ul>
                      {megaMenuData.shopByType.map(item => (
                        <li key={item.label}>
                          <Link to={item.href} onClick={() => setIsMegaMenuOpen(false)}>
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.megaCol}>
                    <h4>Occasion & Gifts</h4>
                    <ul>
                      {megaMenuData.shopByOccasion.map(item => (
                        <li key={item.label}>
                          <Link to={item.href} onClick={() => setIsMegaMenuOpen(false)}>
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.megaCol}>
                    <Link
                      to={megaMenuData.featuredCard.href}
                      className={styles.megaFeaturedCard}
                      onClick={() => setIsMegaMenuOpen(false)}
                    >
                      <img src={megaMenuData.featuredCard.image} alt={megaMenuData.featuredCard.title} />
                      <div className={styles.cardBody}>
                        <h5>{megaMenuData.featuredCard.title}</h5>
                        <p>{megaMenuData.featuredCard.subtitle}</p>
                        <span>{megaMenuData.featuredCard.ctaText} →</span>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/collections"
            className={`${styles.navLink} ${location.pathname.startsWith('/collections') ? styles.active : ''}`}
          >
            Collections
          </Link>
          <Link
            to="/about"
            className={`${styles.navLink} ${location.pathname === '/about' ? styles.active : ''}`}
          >
            About
          </Link>
          <Link
            to="/journal"
            className={`${styles.navLink} ${location.pathname.startsWith('/journal') ? styles.active : ''}`}
          >
            Journal
          </Link>
          <Link
            to="/faq"
            className={`${styles.navLink} ${location.pathname === '/faq' ? styles.active : ''}`}
          >
            FAQ
          </Link>
          <Link
            to="/contact"
            className={`${styles.navLink} ${location.pathname === '/contact' ? styles.active : ''}`}
          >
            Contact
          </Link>
        </nav>

        {/* Right Action Icons */}
        <div className={styles.actionRow}>
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className={styles.iconBtn}
            aria-label="Search catalog"
          >
            <Search size={22} />
          </button>

          <Link to="/wishlist" className={styles.iconBtn} aria-label={`View Wishlist (${wishlistCount} items)`}>
            <Heart size={22} />
            {wishlistCount > 0 && <span className={styles.counterBadge}>{wishlistCount}</span>}
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className={styles.iconBtn}
            aria-label={`Open Basket (${cartCount} items)`}
          >
            <ShoppingBag size={22} />
            {cartCount > 0 && <span className={styles.counterBadge}>{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};
