import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Check, ShieldCheck, Truck, RotateCcw, Sparkles } from 'lucide-react';
import { getProductBySlug, getProductsByCategory, getAllProducts } from '../lib/products';
import { addRecentlyViewed, getRecentlyViewed } from '../lib/recentlyViewed';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Badge } from '../components/ui/Badge';
import { Price } from '../components/ui/Price';
import { Rating } from '../components/ui/Rating';
import { QuantitySelector } from '../components/ui/QuantitySelector';
import { ProductGallery } from '../components/product/ProductGallery';
import { ProductAccordion } from '../components/product/ProductAccordion';
import { ReviewList } from '../components/product/ReviewList';
import { ProductGrid } from '../components/product/ProductGrid';
import styles from './ProductDetailPage.module.scss';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
      setRecentlyViewed(getRecentlyViewed().filter(p => p.id !== product.id));
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return (
      <div style={{ maxWidth: '600px', margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
        <h1 className="text-h2" style={{ marginBottom: '16px' }}>Toy Not Found</h1>
        <p style={{ color: 'var(--color-muted)', marginBottom: '24px' }}>
          Looks like this toy went on an adventure and isn't on our shelves right now.
        </p>
        <Link to="/shop" className="btn btn-primary btn-lg">
          Back to Shop Catalog
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const relatedProducts = getProductsByCategory(product.category)
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className={styles.pdpContainer}>
      <Breadcrumbs
        items={[
          { label: 'Shop', href: '/shop' },
          { label: product.category, href: `/shop/${product.category}` },
          { label: product.name }
        ]}
      />

      {/* Main PDP Grid */}
      <div className={styles.pdpGrid}>
        {/* Left Gallery */}
        <ProductGallery images={product.images} productName={product.name} />

        {/* Right Info Box */}
        <div className={styles.pdpInfo}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {product.badge && <Badge label={product.badge} variant={product.badge} />}
            <span
              style={{
                fontSize: '0.8125rem',
                fontWeight: 700,
                color: 'var(--color-soft-ink)',
                backgroundColor: 'var(--color-warm-white)',
                padding: '4px 10px',
                borderRadius: 'var(--radius-pill)'
              }}
            >
              Age {product.ageRange}
            </span>
          </div>

          <h1 className="text-h1" style={{ color: 'var(--color-ink)', lineHeight: 1.2 }}>
            {product.name}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Rating rating={product.rating} reviewCount={product.reviewCount} size={16} />
            <span style={{ color: 'var(--color-border)', fontWeight: 300 }}>|</span>
            <span style={{ fontSize: '0.875rem', color: product.inStock ? 'var(--color-success)' : 'var(--color-error)', fontWeight: 700 }}>
              {product.inStock ? '✓ In Stock' : 'Currently Unavailable'}
            </span>
          </div>

          <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />

          <p className="text-body" style={{ color: 'var(--color-soft-ink)', lineHeight: 1.6 }}>
            {product.description}
          </p>

          {/* Quick Specs Highlight */}
          <div
            style={{
              padding: '16px',
              backgroundColor: 'var(--color-warm-white)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              gap: '24px',
              fontSize: '0.84375rem',
              border: '1px solid var(--color-border-light)'
            }}
          >
            <div>
              <strong style={{ display: 'block', color: 'var(--color-muted)' }}>Materials</strong>
              <span style={{ fontWeight: 600 }}>{product.materials.split(',')[0]}</span>
            </div>
            {product.pieces && (
              <div>
                <strong style={{ display: 'block', color: 'var(--color-muted)' }}>Pieces</strong>
                <span style={{ fontWeight: 600 }}>{product.pieces} set parts</span>
              </div>
            )}
          </div>

          {/* Purchase Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <QuantitySelector
                quantity={quantity}
                onIncrease={() => setQuantity(q => q + 1)}
                onDecrease={() => setQuantity(q => Math.max(1, q - 1))}
              />

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="btn btn-coral btn-lg"
                style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              >
                {added ? <Check size={20} /> : <ShoppingBag size={20} />}
                {added ? 'Added to Basket!' : 'Add to Basket'}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className="btn btn-outline btn-lg"
                style={{ padding: '16px', color: isWishlisted ? 'var(--color-coral)' : 'inherit' }}
              >
                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <p style={{ fontSize: '0.8125rem', color: 'var(--color-muted)' }}>
              🚚 Free UK delivery on orders over £60. Express shipping options available at checkout.
            </p>
          </div>

          {/* Accordion Info */}
          <ProductAccordion product={product} />
        </div>
      </div>

      {/* Customer Reviews */}
      <ReviewList rating={product.rating} reviewCount={product.reviewCount} productName={product.name} />

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section style={{ marginTop: '80px' }}>
          <h2 className="text-h2" style={{ marginBottom: '24px' }}>You might also like</h2>
          <ProductGrid products={relatedProducts} columns={4} />
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section style={{ marginTop: '64px', paddingTop: '48px', borderTop: '1px solid var(--color-border-light)' }}>
          <h3 className="text-h3" style={{ marginBottom: '24px', color: 'var(--color-soft-ink)' }}>Recently Explored</h3>
          <ProductGrid products={recentlyViewed.slice(0, 4)} columns={4} />
        </section>
      )}
    </div>
  );
};
