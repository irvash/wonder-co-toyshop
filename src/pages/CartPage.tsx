import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Trash2, ShieldCheck, RotateCcw, Truck, CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { QuantitySelector } from '../components/ui/QuantitySelector';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import styles from './CartPage.module.scss';

export const CartPage: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    freeDeliveryThreshold,
    freeDeliveryRemaining
  } = useShop();

  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const navigate = useNavigate();

  const shippingCost = cartSubtotal >= freeDeliveryThreshold 
    ? (shippingMethod === 'express' ? 3.00 : 0)
    : (shippingMethod === 'express' ? 6.95 : 3.95);

  const discount = promoApplied ? cartSubtotal * 0.1 : 0;
  const grandTotal = Math.max(0, cartSubtotal - discount + shippingCost);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'WONDER10') {
      setPromoApplied(true);
    } else {
      alert('Invalid promo code. Try WONDER10 for 10% off!');
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ maxWidth: '600px', margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-warm-white)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-muted)',
            marginBottom: '16px'
          }}
        >
          <ShoppingBag size={36} />
        </div>
        <h1 className="text-h2" style={{ marginBottom: '12px' }}>Your Shopping Basket is Empty</h1>
        <p style={{ color: 'var(--color-muted)', marginBottom: '24px' }}>
          Explore our range of curated toys to spark wonder and creative play.
        </p>
        <Link to="/shop" className="btn btn-primary btn-lg">
          Explore Toys & Play Sets
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding) 80px', width: '100%' }}>
      <Breadcrumbs items={[{ label: 'Shopping Basket' }]} />

      <h1 className="text-h1" style={{ margin: '16px 0 32px' }}>Your Shopping Basket</h1>

      {/* Free Delivery Bar */}
      <div
        style={{
          padding: '16px 24px',
          backgroundColor: 'var(--color-warm-white)',
          borderRadius: 'var(--radius-lg)',
          marginBottom: '32px',
          border: '1px solid var(--color-border-light)',
          fontWeight: 600,
          fontSize: '0.9375rem'
        }}
      >
        {freeDeliveryRemaining > 0 ? (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <Truck size={18} style={{ color: 'var(--color-coral)' }} />
            <span>Add <strong>£{freeDeliveryRemaining.toFixed(0)}</strong> more to unlock <strong>Free UK Delivery</strong></span>
          </span>
        ) : (
          <span style={{ color: 'var(--color-success)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} />
            <span>You qualify for <strong>Free Standard Delivery</strong>!</span>
          </span>
        )}
      </div>

      <div className={styles.cartGrid}>
        {/* Items List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {cart.map(item => (
            <div
              key={item.product.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr auto',
                gap: '20px',
                padding: '20px',
                backgroundColor: '#ffffff',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border-light)',
                alignItems: 'center'
              }}
            >
              <img
                src={item.product.images[0]}
                alt={item.product.name}
                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-warm-white)' }}
              />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <h3 style={{ fontSize: '1.0625rem', fontWeight: 700 }}>
                  <Link to={`/product/${item.product.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                    {item.product.name}
                  </Link>
                </h3>
                <span style={{ fontSize: '0.8125rem', color: 'var(--color-muted)' }}>
                  Age {item.product.ageRange} · £{item.product.price} each
                </span>

                <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <QuantitySelector
                    quantity={item.quantity}
                    onIncrease={() => updateQuantity(item.product.id, item.quantity + 1)}
                    onDecrease={() => updateQuantity(item.product.id, item.quantity - 1)}
                    size="sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.product.id)}
                    style={{ background: 'none', border: 'none', color: 'var(--color-muted)', cursor: 'pointer', fontSize: '0.8125rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>

              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-ink)', textAlign: 'right' }}>
                £{(item.product.price * item.quantity).toFixed(0)}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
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
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, borderBottom: '1px solid var(--color-border-light)', paddingBottom: '12px' }}>
              Order Summary
            </h2>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9375rem' }}>
              <span style={{ color: 'var(--color-soft-ink)' }}>Basket Subtotal</span>
              <span style={{ fontWeight: 700 }}>£{cartSubtotal.toFixed(0)}</span>
            </div>

            {/* Shipping selection */}
            <div>
              <label style={{ fontSize: '0.84375rem', fontWeight: 700, display: 'block', marginBottom: '8px' }}>
                Shipping Speed
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.875rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <input type="radio" name="ship" checked={shippingMethod === 'standard'} onChange={() => setShippingMethod('standard')} /> Standard (2–4 days)
                  </span>
                  <strong>{cartSubtotal >= freeDeliveryThreshold ? 'FREE' : '£3.95'}</strong>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <input type="radio" name="ship" checked={shippingMethod === 'express'} onChange={() => setShippingMethod('express')} /> Express Next-Day
                  </span>
                  <strong>{cartSubtotal >= freeDeliveryThreshold ? '£3.00' : '£6.95'}</strong>
                </label>
              </div>
            </div>

            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '16px' }}>
              <label style={{ fontSize: '0.8125rem', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                Promo Code
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  placeholder="e.g. WONDER10"
                  className="form-input"
                  value={promoCode}
                  onChange={e => setPromoCode(e.target.value)}
                  style={{ padding: '8px 12px', fontSize: '0.875rem' }}
                />
                <button type="submit" className="btn btn-secondary btn-sm">Apply</button>
              </div>
              {promoApplied && (
                <p style={{ fontSize: '0.75rem', color: 'var(--color-success)', marginTop: '4px', fontWeight: 600 }}>
                  ✓ 10% discount applied!
                </p>
              )}
            </form>

            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '1.125rem', fontWeight: 700 }}>Total</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-ink)' }}>
                £{grandTotal.toFixed(2)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="btn btn-coral btn-lg btn-full"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '8px' }}
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: '16px', fontSize: '0.8125rem', color: 'var(--color-muted)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={16} /> Secure Checkout
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <RotateCcw size={16} /> 30-Day Returns
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
