// my-chemist-app/components/Header.js
"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      className="main-header"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 1.5, ease: "easeOut" }}
    >
      <Link href="/" className="logo">
        Chemist At Play
      </Link>
      <nav>
        <ul>
          <li>
            <Link href="#products">Products</Link>
          </li>
          <li>
            <Link href="#about">About</Link>
          </li>
          <li>
            <Link href="#faq">FAQ</Link>
          </li>
        </ul>
      </nav>
    </motion.header>
  );
}