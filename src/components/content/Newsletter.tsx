import React, { useState } from 'react';
import { Check, Mail } from 'lucide-react';
import styles from './Newsletter.module.scss';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className={styles.section} aria-labelledby="newsletter-heading">
      <div className={styles.container}>
        <span className="text-eyebrow">Stay Inspired</span>
        <h2 id="newsletter-heading" className={styles.title}>
          A little wonder, delivered.
        </h2>
        <p className={styles.copy}>
          New finds, gift ideas and playful inspiration. No spam or inbox clutter.
        </p>

        {submitted ? (
          <div className={styles.successBox}>
            <Check size={20} />
            <span>Thank you for joining! Check your inbox soon for a welcome gift code.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <input
                type="email"
                className={styles.input}
                placeholder="Enter your email address..."
                value={email}
                onChange={e => setEmail(e.target.value)}
                aria-label="Email address for newsletter"
              />
              <button type="submit" className="btn btn-coral btn-lg">
                Sign me up
              </button>
            </div>
            {error && <span style={{ color: 'var(--color-error)', fontSize: '0.8125rem', textAlign: 'left' }}>{error}</span>}
            <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)', marginTop: '4px' }}>
              By subscribing, you agree to receive Wonder & Co. emails. Unsubscribe anytime.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
