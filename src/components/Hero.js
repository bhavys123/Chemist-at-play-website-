// my-chemist-app/components/Hero.js
"use client";
import { motion } from "framer-motion";
import ProductCarousel from "./ProductCarousel";
import RotatingLogo from "./RotatingLogo"; // Import the new rotating logo component

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="hero">
      {/* Rotating Logo Element */}
      <RotatingLogo />

      <div className="hero-content">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Chemist At Play
        </motion.h1>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          transition={{ delayChildren: 1.2 }}
        >
          <motion.p variants={itemVariants}>
            Science-backed skincare, crafted for your unique glow.
          </motion.p>
          <motion.p variants={itemVariants}>
            Clinically proven actives, barrier-friendly formulas, zero fillers.
          </motion.p>
        </motion.div>

        {/* Product Carousel for "circular way" display */}
        <ProductCarousel />
      </div>
    </section>
  );
}