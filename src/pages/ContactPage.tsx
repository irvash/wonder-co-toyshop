import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Clock } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { CustomSelect } from '../components/ui/CustomSelect';
import { Link } from 'react-router-dom';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Order Query',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email || !formData.email.includes('@')) errs.email = 'Valid email is required';
    if (!formData.message.trim()) errs.message = 'Message cannot be empty';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding) 80px', width: '100%' }}>
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <div style={{ margin: '16px 0 40px' }}>
        <span className="text-eyebrow">Customer Care</span>
        <h1 className="text-h1" style={{ marginTop: '4px' }}>We’re Here to Help</h1>
        <p style={{ color: 'var(--color-soft-ink)', maxWidth: '580px', marginTop: '8px' }}>
          Have a question about a toy order, gift wrapping, or advice on age recommendations? Send us a message and our team will get back to you within 24 hours.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '48px' }}>
        {/* Form Area */}
        <div style={{ backgroundColor: '#ffffff', padding: '32px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border-light)' }}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '48px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <CheckCircle size={48} style={{ color: 'var(--color-success)' }} />
              <h2 className="text-h2">Message Received!</h2>
              <p style={{ color: 'var(--color-soft-ink)', maxWidth: '400px' }}>
                Thank you for reaching out, {formData.name}. A member of our team will review your inquiry and respond to <strong>{formData.email}</strong> shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn btn-outline"
                style={{ marginTop: '16px' }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="form-group">
                <label htmlFor="name" className="form-label">Your Name *</label>
                <input
                  id="name"
                  type="text"
                  className={`form-input ${errors.name ? 'has-error' : ''}`}
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address *</label>
                <input
                  id="email"
                  type="email"
                  className={`form-input ${errors.email ? 'has-error' : ''}`}
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Inquiry Subject</label>
                <CustomSelect
                  id="subject"
                  value={formData.subject}
                  onChange={val => setFormData({ ...formData, subject: val })}
                  options={[
                    { value: 'Order Query', label: 'Order Status or Query' },
                    { value: 'Toy Recommendation', label: 'Toy & Age Recommendation' },
                    { value: 'Returns & Exchange', label: 'Returns or Exchange Request' },
                    { value: 'Press or General', label: 'Press & Partnership' }
                  ]}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">How can we help? *</label>
                <textarea
                  id="message"
                  rows={5}
                  className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                  placeholder="Tell us about your order or question..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-coral btn-lg btn-full">
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Sidebar Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ padding: '24px', backgroundColor: 'var(--color-warm-white)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border-light)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 className="text-h3">Contact Details</h3>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <Mail size={20} style={{ color: 'var(--color-coral)', marginTop: '2px' }} />
              <div>
                <strong style={{ fontSize: '0.875rem', display: 'block' }}>Email Support</strong>
                <a href="mailto:hello@wonderandco-toys.com" style={{ color: 'var(--color-soft-ink)', fontSize: '0.875rem', textDecoration: 'underline' }}>
                  hello@wonderandco-toys.com
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <Clock size={20} style={{ color: 'var(--color-coral)', marginTop: '2px' }} />
              <div>
                <strong style={{ fontSize: '0.875rem', display: 'block' }}>Opening Hours</strong>
                <p style={{ color: 'var(--color-soft-ink)', fontSize: '0.875rem', margin: 0 }}>
                  Monday – Friday: 9am – 5pm GMT<br />
                  Saturday: 10am – 2pm GMT
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <MapPin size={20} style={{ color: 'var(--color-coral)', marginTop: '2px' }} />
              <div>
                <strong style={{ fontSize: '0.875rem', display: 'block' }}>London Studio</strong>
                <p style={{ color: 'var(--color-soft-ink)', fontSize: '0.875rem', margin: 0 }}>
                  Wonder & Co. Toyshop<br />
                  14 Mulberry Lane, Kensington<br />
                  London W8 4ZA
                </p>
              </div>
            </div>
          </div>

          <div style={{ padding: '20px', backgroundColor: 'var(--color-sky)', borderRadius: 'var(--radius-lg)' }}>
            <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, marginBottom: '6px' }}>Need quick answers?</h4>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-soft-ink)', marginBottom: '12px' }}>
              Check our Help Center for instant answers regarding delivery speeds and returns.
            </p>
            <Link to="/faq" style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-ink)' }}>
              Visit FAQ Center →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
