import React from 'react';
import styles from './AnnouncementBar.module.scss';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className={styles.bar}>
      <div className={styles.content}>
        <span>✨ <strong>Free delivery</strong> on UK orders over £60</span>
        <span className={styles.divider}>·</span>
        <span>Easy 30-day returns & gift wrapping available</span>
      </div>
    </div>
  );
};
