// my-chemist-app/components/CategoryShowcase.js
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import categories from "../data/categories"; // Import new categories data

export default function CategoryShowcase() {
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id || null);

  const displayedProducts = activeCategory
    ? categories.find(cat => cat.id === activeCategory)?.products || []
    : categories[0]?.products || [];

  return (
    <section className="category-showcase-section">
      <div className="category-showcase-header">
        <h2>Shop Body Care Routine</h2>
        <button className="view-all-button">View All</button>
      </div>

      <div className="category-tabs">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-tab-button ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      <motion.div
        className="products-grid"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.08,
            },
          },
        }}
      >
        {displayedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>
    </section>
  );
}