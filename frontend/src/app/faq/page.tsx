'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What is SPF and why is it important?',
      answer: 'SPF stands for Sun Protection Factor. It measures how well sunscreen protects your skin from UVB rays. SPF 30 blocks 97% of UVB rays, while SPF 50 blocks 98%. The higher the number, the more protection.',
    },
    {
      question: 'How often should I apply sunscreen?',
      answer: 'Apply sunscreen at least 15 minutes before sun exposure. Reapply every 2 hours, or immediately after swimming. For daily use indoors, apply once in the morning.',
    },
    {
      question: 'Are HelioLabs products suitable for sensitive skin?',
      answer: 'Yes! Most of our products are formulated to be gentle on sensitive skin. However, we recommend doing a patch test first. If you have extremely sensitive or reactive skin, consult a dermatologist.',
    },
    {
      question: 'How long does shipping take?',
      answer: 'We offer free shipping on orders above ₹500. Standard delivery takes 3-5 business days. Express delivery (₹99) takes 1-2 business days.',
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day money-back guarantee. If you\'re not satisfied with any product, return it for a full refund within 30 days of purchase.',
    },
    {
      question: 'Can I use multiple HelioLabs products together?',
      answer: 'Absolutely! All our products are designed to work together. For best results, follow this order: cleanser → toner (if any) → serum → moisturizer → sunscreen.',
    },
    {
      question: 'Are all products cruelty-free?',
      answer: 'Yes! All HelioLabs products are cruelty-free and made with ethically sourced ingredients. We never test on animals.',
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'Currently, we ship within India only. International shipping is coming soon. Subscribe to our newsletter for updates.',
    },
  ];

  return (
    <div className="min-h-screen bg-light-gray">
      {/* Header */}
      <section className="py-20 bg-black text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-300">Find answers to common questions about HelioLabs products</p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20">
        <div className="container max-w-3xl">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-lg border border-gray-neutral overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-light-gray transition-colors"
                >
                  <h3 className="text-lg font-bold text-text-primary text-left">{faq.question}</h3>
                  {openIndex === index ? (
                    <FiChevronUp className="text-primary" size={20} />
                  ) : (
                    <FiChevronDown className="text-text-light" size={20} />
                  )}
                </button>

                {openIndex === index && (
                  <motion.div
                    className="px-6 py-4 bg-light-gray border-t border-gray-neutral"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-text-secondary leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-20 bg-primary text-white">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">Didn't find your answer?</h2>
            <p className="text-white/90 text-lg mb-8">
              Get in touch with our customer support team
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-bold hover:bg-light-gray transition-colors"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
