import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { QuantitySelector } from '../ui/QuantitySelector';
import styles from './CartDrawer.module.scss';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    cartCount,
    freeDeliveryThreshold,
    freeDeliveryRemaining
  } = useShop();

  const navigate = useNavigate();

  const progressPercent = Math.min(100, (cartSubtotal / freeDeliveryThreshold) * 100);

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const handleViewCartClick = () => {
    setIsCartOpen(false);
    navigate('/cart');
  };

  return (
    <>
      <div
        className={`${styles.overlay} ${isCartOpen ? styles.open : ''}`}
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />
      <div
        className={`${styles.drawer} ${isCartOpen ? styles.open : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Basket"
      >
        <div className={styles.header}>
          <h2>Shopping Basket ({cartCount})</h2>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className={styles.closeBtn}
            aria-label="Close basket"
          >
            <X size={20} />
          </button>
        </div>

        <div className={styles.shippingProgress}>
          {freeDeliveryRemaining > 0 ? (
            <span>Add <strong>£{freeDeliveryRemaining.toFixed(0)}</strong> more for <strong>Free Standard Delivery</strong></span>
          ) : (
            <span style={{ color: 'var(--color-success)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={16} /> You qualify for <strong>Free Standard Delivery</strong>!
            </span>
          )}
          <div className={styles.progressBarBg}>
            <div className={styles.progressBarFill} style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        {cart.length === 0 ? (
          <div className={styles.emptyState}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-warm-white)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-muted)'
              }}
            >
              <ShoppingBag size={28} />
            </div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Your basket is empty</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', maxWidth: '260px' }}>
              Browse our collection of wooden toys, games, and creative sets.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                navigate('/shop');
              }}
              className="btn btn-primary btn-sm"
              style={{ marginTop: '8px' }}
            >
              Explore Toys
            </button>
          </div>
        ) : (
          <>
            <div className={styles.itemList}>
              {cart.map(item => (
                <div key={item.product.id} className={styles.item}>
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className={styles.itemImage}
                  />
                  <div className={styles.itemDetails}>
                    <h4>
                      <Link
                        to={`/product/${item.product.slug}`}
                        onClick={() => setIsCartOpen(false)}
                      >
                        {item.product.name}
                      </Link>
                    </h4>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--color-muted)' }}>
                      Age: {item.product.ageRange}
                    </span>
                    <span style={{ fontWeight: 700, marginTop: '2px', fontSize: '0.9375rem' }}>
                      £{(item.product.price * item.quantity).toFixed(0)}
                    </span>
                    
                    <div className={styles.itemMeta}>
                      <QuantitySelector
                        quantity={item.quantity}
                        onIncrease={() => updateQuantity(item.product.id, item.quantity + 1)}
                        onDecrease={() => updateQuantity(item.product.id, item.quantity - 1)}
                        size="sm"
                      />
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className={styles.removeBtn}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.footer}>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>£{cartSubtotal.toFixed(0)}</span>
              </div>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-muted)' }}>
                Taxes & shipping calculated at checkout.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                <button
                  type="button"
                  onClick={handleCheckoutClick}
                  className="btn btn-coral btn-lg btn-full"
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                >
                  Checkout Now <ArrowRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleViewCartClick}
                  className="btn btn-outline btn-full"
                >
                  View Full Basket
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};
