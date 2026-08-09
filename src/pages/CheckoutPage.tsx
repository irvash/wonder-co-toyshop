import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, CheckCircle } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import styles from './CheckoutPage.module.scss';

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, clearCart } = useShop();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postcode: '',
    country: 'United Kingdom',
    deliverySpeed: 'standard',
    paymentMethod: 'card',
    cardNumber: '4242 •••• •••• 4242',
    cardExp: '12/28',
    cardCvc: '123'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const shippingCost = cartSubtotal >= 60 ? (formData.deliverySpeed === 'express' ? 3.00 : 0) : (formData.deliverySpeed === 'express' ? 6.95 : 3.95);
  const total = cartSubtotal + shippingCost;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.email || !formData.email.includes('@')) errs.email = 'Valid email address is required';
    if (!formData.firstName.trim()) errs.firstName = 'First name is required';
    if (!formData.lastName.trim()) errs.lastName = 'Last name is required';
    if (!formData.address.trim()) errs.address = 'Street address is required';
    if (!formData.city.trim()) errs.city = 'Town / City is required';
    if (!formData.postcode.trim()) errs.postcode = 'Postcode is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Generate random order number
    const orderNumber = `WC-${Math.floor(10000 + Math.random() * 90000)}`;

    const orderDetails = {
      orderNumber,
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
      customer: formData,
      items: cart,
      subtotal: cartSubtotal,
      shipping: shippingCost,
      total
    };

    // Store order details in sessionStorage for confirmation page
    sessionStorage.setItem('wonder_co_latest_order', JSON.stringify(orderDetails));
    clearCart();
    navigate('/checkout/confirmation');
  };

  if (cart.length === 0) {
    return (
      <div style={{ maxWidth: '600px', margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
        <h1 className="text-h2" style={{ marginBottom: '16px' }}>No Items in Basket</h1>
        <p style={{ color: 'var(--color-muted)', marginBottom: '24px' }}>
          Please add toys to your basket before proceeding to checkout.
        </p>
        <button type="button" onClick={() => navigate('/shop')} className="btn btn-primary btn-lg">
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding) 80px', width: '100%' }}>
      <Breadcrumbs items={[{ label: 'Basket', href: '/cart' }, { label: 'Checkout' }]} />

      <div className={styles.checkoutGrid} style={{ marginTop: '24px' }}>
        {/* Checkout Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* Step 1: Contact */}
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--color-ink)', color: '#ffffff', fontSize: '0.875rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>1</span>
              Contact Information
            </h2>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address *</label>
              <input
                id="email"
                type="email"
                name="email"
                className={`form-input ${errors.email ? 'has-error' : ''}`}
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
              <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>We’ll send your order confirmation and dispatch notice here.</span>
            </div>
          </div>

          {/* Step 2: Delivery Address */}
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--color-ink)', color: '#ffffff', fontSize: '0.875rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>2</span>
              Delivery Address
            </h2>

            <div className={styles.formRow}>
              <div className="form-group">
                <label htmlFor="firstName" className="form-label">First Name *</label>
                <input
                  id="firstName"
                  type="text"
                  name="firstName"
                  className={`form-input ${errors.firstName ? 'has-error' : ''}`}
                  value={formData.firstName}
                  onChange={handleChange}
                />
                {errors.firstName && <span className="form-error">{errors.firstName}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="lastName" className="form-label">Last Name *</label>
                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  className={`form-input ${errors.lastName ? 'has-error' : ''}`}
                  value={formData.lastName}
                  onChange={handleChange}
                />
                {errors.lastName && <span className="form-error">{errors.lastName}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address" className="form-label">Street Address *</label>
              <input
                id="address"
                type="text"
                name="address"
                className={`form-input ${errors.address ? 'has-error' : ''}`}
                placeholder="House number & street name"
                value={formData.address}
                onChange={handleChange}
              />
              {errors.address && <span className="form-error">{errors.address}</span>}
            </div>

            <div className={styles.formRow}>
              <div className="form-group">
                <label htmlFor="city" className="form-label">Town / City *</label>
                <input
                  id="city"
                  type="text"
                  name="city"
                  className={`form-input ${errors.city ? 'has-error' : ''}`}
                  value={formData.city}
                  onChange={handleChange}
                />
                {errors.city && <span className="form-error">{errors.city}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="postcode" className="form-label">Postcode *</label>
                <input
                  id="postcode"
                  type="text"
                  name="postcode"
                  className={`form-input ${errors.postcode ? 'has-error' : ''}`}
                  placeholder="e.g. SW1A 1AA"
                  value={formData.postcode}
                  onChange={handleChange}
                />
                {errors.postcode && <span className="form-error">{errors.postcode}</span>}
              </div>
            </div>
          </div>

          {/* Step 3: Payment */}
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--color-ink)', color: '#ffffff', fontSize: '0.875rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>3</span>
              Payment Details
            </h2>

            <div style={{ padding: '20px', backgroundColor: 'var(--color-warm-white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontWeight: 600, fontSize: '0.9375rem' }}>
                <Lock size={16} /> 256-Bit Encrypted Secure Payment
              </div>
              <div className="form-group">
                <label className="form-label">Card Number</label>
                <input type="text" className="form-input" value={formData.cardNumber} readOnly style={{ backgroundColor: '#ffffff' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Expiry</label>
                  <input type="text" className="form-input" value={formData.cardExp} readOnly style={{ backgroundColor: '#ffffff' }} />
                </div>
                <div className="form-group">
                  <label className="form-label">CVC</label>
                  <input type="text" className="form-input" value={formData.cardCvc} readOnly style={{ backgroundColor: '#ffffff' }} />
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-coral btn-lg btn-full" style={{ padding: '18px' }}>
            Complete Order (£{total.toFixed(2)})
          </button>
        </form>

        {/* Sidebar Summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              padding: '24px',
              backgroundColor: 'var(--color-warm-white)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--color-border-light)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}
          >
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, borderBottom: '1px solid var(--color-border-light)', paddingBottom: '12px' }}>
              Items in Order ({cart.length})
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '280px', overflowY: 'auto' }}>
              {cart.map(item => (
                <div key={item.product.id} style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '0.875rem' }}>
                  <img src={item.product.images[0]} alt="" style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 700, margin: 0 }}>{item.product.name}</p>
                    <p style={{ color: 'var(--color-muted)', margin: 0, fontSize: '0.75rem' }}>Qty: {item.quantity}</p>
                  </div>
                  <strong style={{ fontSize: '0.9375rem' }}>£{(item.product.price * item.quantity).toFixed(0)}</strong>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <strong>£{cartSubtotal.toFixed(0)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Shipping</span>
                <strong>{shippingCost === 0 ? 'FREE' : `£${shippingCost.toFixed(2)}`}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '12px', fontSize: '1.125rem' }}>
                <strong>Total</strong>
                <strong style={{ color: 'var(--color-ink)' }}>£{total.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
