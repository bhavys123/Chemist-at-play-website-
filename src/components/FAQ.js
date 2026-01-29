// components/FAQ.js
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqData = [
  {
    question: "What makes Chemist At Play products unique?",
    answer:
      "Our products are formulated with clinically proven active ingredients, focusing on barrier health and efficacy, without unnecessary fillers or harmful chemicals. We prioritize transparency and science-backed results.",
  },
  {
    question: "Are your products suitable for sensitive skin?",
    answer:
      "Yes, many of our formulations are designed with sensitive skin in mind, free from common irritants. However, we always recommend checking the ingredient list and performing a patch test, especially if you have known sensitivities.",
  },
  {
    question: "Do you test on animals?",
    answer:
      "No, Chemist At Play is proud to be a cruelty-free brand. We do not test our products or ingredients on animals.",
  },
  {
    question: "Where can I find the full ingredient list for your products?",
    answer:
      "The complete ingredient list for each product is available on its respective product page on our website. We believe in full transparency.",
  },
  {
    question: "How do I choose the right products for my skin type?",
    answer:
      "We recommend exploring our product descriptions, which detail key ingredients and benefits for different skin concerns. You can also consult with a dermatologist for personalized recommendations.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <h2 className="faq-section-title">Frequently Asked Questions</h2>
      <div className="faq-container">
        {faqData.map((item, index) => (
          <motion.div
            key={index}
            className="faq-item"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <button
              className={`faq-question ${openIndex === index ? "active" : ""}`}
              onClick={() => toggleFAQ(index)}
            >
              {item.question}
              <span>{openIndex === index ? "▲" : "▼"}</span>
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  className="faq-answer open"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <p>{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}