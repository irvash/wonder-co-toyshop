import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart } from 'lucide-react';
import { footerData } from '../../data/navigation';
import styles from './Footer.module.scss';

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topGrid}>
          {/* Brand Col */}
          <div className={styles.brandCol}>
            <h3>
              Wonder <span>&</span> Co.
            </h3>
            <p>
              Toys built for real play. Crafted from solid wood, organic textiles, and non-toxic finishes for children aged 2–12.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8125rem', opacity: 0.8 }}>
              <Sparkles size={16} style={{ color: 'var(--color-sun)' }} />
              Independent toy retailer based in London
            </div>
          </div>

          {/* Shop Links */}
          <div className={styles.navCol}>
            <h4>Shop</h4>
            <ul>
              {footerData.shop.map(link => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div className={styles.navCol}>
            <h4>Help & Info</h4>
            <ul>
              {footerData.help.map(link => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Links */}
          <div className={styles.navCol}>
            <h4>About Us</h4>
            <ul>
              {footerData.about.map(link => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className={styles.navCol}>
            <h4>Legal</h4>
            <ul>
              {footerData.legal.map(link => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottomRow}>
          <div>
            © {new Date().getFullYear()} Wonder & Co. Toyshop. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/accessibility">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
