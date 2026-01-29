// my-chemist-app/components/ProductCarousel.js
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import products from "../data/products";
import ProductModal from "./ProductModal"; // Import the new modal component

export default function ProductCarousel() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const carouselVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  const carouselProducts = products.slice(0, 7);

  return (
    <>
      <motion.div
        className="product-carousel-container mt-16"
        variants={carouselVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="product-carousel-wrapper">
          {carouselProducts.map((product) => (
            <motion.div
              key={product.id}
              className="carousel-item"
              variants={itemVariants}
              onClick={() => openModal(product)} // Add click handler
            >
              <div className="image-wrapper">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={150}
                  height={150}
                  quality={85}
                  priority
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {isModalOpen && selectedProduct && (
        <ProductModal product={selectedProduct} onClose={closeModal} />
      )}
    </>
  );
}