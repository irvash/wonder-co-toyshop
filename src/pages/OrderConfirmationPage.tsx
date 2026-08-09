import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Sparkles, ArrowRight, PackageCheck } from 'lucide-react';
import { OrderDetails } from '../types';

export const OrderConfirmationPage: React.FC = () => {
  const [order, setOrder] = useState<OrderDetails | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('wonder_co_latest_order');
      if (raw) {
        setOrder(JSON.parse(raw));
      }
    } catch {
      // ignore
    }
  }, []);

  return (
    <div style={{ maxWidth: '800px', margin: '48px auto 80px', padding: '0 var(--container-padding)' }}>
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border-light)',
          padding: '48px 32px',
          boxShadow: 'var(--shadow-md)',
          textAlign: 'center'
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-leaf-light)',
            color: 'var(--color-success)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px'
          }}
        >
          <CheckCircle2 size={36} />
        </div>

        <span className="text-eyebrow" style={{ color: 'var(--color-success)' }}>Order Confirmed</span>
        <h1 className="text-display" style={{ fontSize: '2.25rem', margin: '12px 0', color: 'var(--color-ink)' }}>
          Your order is on its way to becoming a good memory.
        </h1>
        <p style={{ fontSize: '1.0625rem', color: 'var(--color-soft-ink)', maxWidth: '540px', margin: '0 auto 32px' }}>
          Thank you for choosing Wonder & Co. We’ve received your order and are carefully preparing your package.
        </p>

        {order && (
          <div
            style={{
              backgroundColor: 'var(--color-warm-white)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              textAlign: 'left',
              marginBottom: '32px',
              border: '1px solid var(--color-border-light)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-light)', paddingBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <strong style={{ fontSize: '0.8125rem', color: 'var(--color-muted)', display: 'block' }}>Order Reference</strong>
                <span style={{ fontSize: '1.125rem', fontWeight: 800 }}>{order.orderNumber}</span>
              </div>
              <div>
                <strong style={{ fontSize: '0.8125rem', color: 'var(--color-muted)', display: 'block' }}>Confirmation Sent To</strong>
                <span style={{ fontSize: '0.9375rem', fontWeight: 600 }}>{order.customer.email}</span>
              </div>
            </div>

            <div>
              <strong style={{ fontSize: '0.875rem', display: 'block', marginBottom: '8px' }}>Delivery Address</strong>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-soft-ink)', margin: 0 }}>
                {order.customer.firstName} {order.customer.lastName}<br />
                {order.customer.address}, {order.customer.city}, {order.customer.postcode}
              </p>
            </div>

            <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: '16px' }}>
              <strong style={{ fontSize: '0.875rem', display: 'block', marginBottom: '12px' }}>Itemized Order Summary</strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {order.items.map(item => (
                  <div key={item.product.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span>{item.quantity}x {item.product.name}</span>
                    <strong>£{(item.product.price * item.quantity).toFixed(0)}</strong>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid var(--color-border)', marginTop: '12px', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1rem' }}>
                <span>Total Paid</span>
                <span>£{order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <Link to="/shop" className="btn btn-coral btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            Continue Shopping <ArrowRight size={18} />
          </Link>
          <Link to="/journal" className="btn btn-outline btn-lg">
            Explore Play Journal
          </Link>
        </div>
      </div>
    </div>
  );
};
