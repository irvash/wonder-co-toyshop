import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductGrid } from '../components/product/ProductGrid';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export const WishlistPage: React.FC = () => {
  const { wishlist, wishlistCount, toggleWishlist, addToCart } = useShop();

  if (wishlistCount === 0) {
    return (
      <div style={{ maxWidth: '600px', margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-coral-light)',
            color: 'var(--color-coral)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px'
          }}
        >
          <Heart size={36} />
        </div>
        <h1 className="text-h2" style={{ marginBottom: '12px' }}>Your Saved Wishlist is Empty</h1>
        <p style={{ color: 'var(--color-muted)', marginBottom: '24px' }}>
          Keep the good ideas for later. Click the heart icon on any toy to save it to your wishlist.
        </p>
        <Link to="/shop" className="btn btn-primary btn-lg">
          Explore Toys & Play Sets
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-padding) 80px', width: '100%' }}>
      <Breadcrumbs items={[{ label: 'Saved Wishlist' }]} />

      <div style={{ margin: '16px 0 32px' }}>
        <h1 className="text-h1">Your Saved Wishlist ({wishlistCount})</h1>
        <p style={{ color: 'var(--color-soft-ink)', marginTop: '4px' }}>
          Your saved favorite toys for future birthdays, holidays, and celebrations.
        </p>
      </div>

      <ProductGrid products={wishlist} columns={4} />
    </div>
  );
};
