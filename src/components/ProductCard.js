// my-chemist-app/components/ProductCard.js
"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ProductCard({ product }) {
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <>
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`}>⭐</span>
        ))}
        {hasHalfStar && <span key="half">⭐</span> /* Or use a half-star emoji */}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className="opacity-30">⭐</span>
        ))}
      </>
    );
  };

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {product.badge && (
        <div className={`badge ${product.badge.toLowerCase().replace(' ', '-')}`}>
          {product.badge}
        </div>
      )}
      <div className="product-image-wrap">
        <Image
          src={product.image}
          alt={product.name}
          width={200}
          height={200}
          quality={85}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="product-details">
        <h3>{product.name}</h3>
        {product.rating && (
          <div className="rating-reviews">
            <span className="stars">{renderStars(product.rating)}</span>
            <span>{product.rating}</span>
            {product.reviews && <span className="reviews-count">({product.reviews} Reviews)</span>}
          </div>
        )}
        <p className="price">₹{product.price}</p>
        <button>Add to Cart</button>
      </div>
    </motion.div>
  );
}