// my-chemist-app/components/About.js
"use client"; // This component uses motion, so it must be a client component
import { motion } from "framer-motion";

export default function About() {
  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.5,
      },
    },
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.section
      id="about"
      className="about-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="about-content">
        <h2>Why Chemist At Play?</h2>

        <p>
          We believe skincare should be backed by science — not trends.
          Chemist At Play formulates with clinically proven actives,
          barrier-friendly ingredients, and zero unnecessary fillers.
        </p>

        <motion.ul variants={listVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.li variants={listItemVariants}>Dermatologist tested</motion.li>
          <motion.li variants={listItemVariants}>Clean & transparent formulations</motion.li>
          <motion.li variants={listItemVariants}>Powered by ceramides & actives</motion.li>
        </motion.ul>
      </div>
    </motion.section>
  );
}