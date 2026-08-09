import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../../types';
import { Badge } from '../ui/Badge';
import { Price } from '../ui/Price';
import { Rating } from '../ui/Rating';
import { useShop } from '../../context/ShopContext';
import styles from './ProductCard.module.scss';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const [added, setAdded] = useState(false);
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const primaryImg = product.images[0] || 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80';
  const hoverImg = product.images[1] || primaryImg;

  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <Link to={`/product/${product.slug}`} className={styles.imageLink} aria-label={`View ${product.name}`}>
          <img src={primaryImg} alt={product.name} className={styles.primaryImage} loading="lazy" />
          <img src={hoverImg} alt={`${product.name} secondary view`} className={styles.hoverImage} loading="lazy" />
        </Link>
        
        {product.badge && (
          <div className={styles.badgePosition}>
            <Badge label={product.badge} variant={product.badge} />
          </div>
        )}

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`${styles.wishlistBtn} ${isWishlisted ? styles.active : ''}`}
        >
          <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        <div className={styles.quickAddBar}>
          <button
            type="button"
            onClick={handleAddToCart}
            className="btn btn-primary btn-sm btn-full"
            style={{ borderRadius: 'var(--radius-pill)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            {added ? <Check size={16} /> : <ShoppingBag size={16} />}
            {added ? 'Added!' : 'Quick Add'}
          </button>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.metaRow}>
          <span className={styles.agePill}>{product.ageRange}</span>
          <Rating rating={product.rating} reviewCount={product.reviewCount} showCount={true} size={13} />
        </div>

        <h3 className={styles.title}>
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>

        <p className={styles.shortDesc}>{product.shortDescription}</p>

        <div className={styles.footerRow}>
          <Price price={product.price} compareAtPrice={product.compareAtPrice} />
        </div>

        <div className={styles.mobileQuickAdd}>
          <button
            type="button"
            onClick={handleAddToCart}
            className="btn btn-secondary btn-sm btn-full"
          >
            {added ? 'Added to Cart' : '+ Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
};
