// my-chemist-app/components/RotatingLogo.js
"use client";
import { motion } from "framer-motion";

export default function RotatingLogo() {
  return (
    <motion.div
      className="rotating-logo-container"
      animate={{ rotate: 360 }}
      transition={{ duration: 30, ease: "linear", repeat: Infinity }}
    >
      <span className="inner-text">Chemist At Play</span>
    </motion.div>
  );
}