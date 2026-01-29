// my-chemist-app/components/ProductModal.js
"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.7, y: 50 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", damping: 20, stiffness: 300 } },
    exit: { opacity: 0, scale: 0.7, y: 50, transition: { duration: 0.2 } },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  return (
    <AnimatePresence>
      <motion.div
        className="product-modal-overlay"
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose} // Close modal when clicking overlay
      >
        <motion.div
          className="product-modal-content"
          variants={modalVariants}
          onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
        >
          <button className="close-button" onClick={onClose}>
            &times;
          </button>
          <div className="modal-image-wrap">
            <Image
              src={product.image}
              alt={product.name}
              width={200}
              height={200}
              quality={85}
            />
          </div>
          <h3>{product.name}</h3>
          <p className="modal-description">{product.description}</p>
          <p className="modal-price">₹{product.price}</p>
          <button className="modal-add-to-cart">Add to Cart</button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}