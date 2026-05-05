'use client';

import { motion } from 'framer-motion';
import { FiAward, FiTrendingUp, FiShield, FiHeart, FiUsers, FiTarget } from 'react-icons/fi';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero section */}
      <section className="py-20 bg-black text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold mb-6">
              About <span className="text-primary">HelioLabs</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl">
              We're committed to bringing science-backed, premium skincare solutions to everyone.
              Our mission is to protect and nurture your skin with the most advanced formulations
              in the industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values section */}
      <section className="py-20 bg-light-gray">
        <div className="container">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-black mb-4">Our Values</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <FiAward className="text-4xl" />,
                title: 'Science First',
                description: 'Every product is backed by clinical research and dermatologist approval',
              },
              {
                icon: <FiHeart className="text-4xl" />,
                title: 'Quality',
                description: 'We never compromise on ingredient quality or manufacturing standards',
              },
              {
                icon: <FiShield className="text-4xl" />,
                title: 'Trust',
                description: 'Transparency and honesty in every product and every interaction',
              },
            ].map((value, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-primary mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-bold text-black mb-2">{value.title}</h3>
                <p className="text-text-secondary">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats section */}
      <section className="py-20 bg-black text-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { stat: '10K+', label: 'Happy Customers' },
              { stat: '50+', label: 'Products' },
              { stat: '5', label: 'Product Categories' },
              { stat: '99%', label: 'Satisfaction Rate' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-5xl font-bold text-primary mb-2">{item.stat}</p>
                <p className="text-gray-300">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story section */}
      <section className="py-20">
        <div className="container max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-black mb-8">Our Story</h2>
            <div className="space-y-6 text-text-secondary leading-relaxed text-lg">
              <p>
                HelioLabs was founded with a simple yet powerful vision: to make premium, science-backed
                skincare accessible to everyone. Our founders, a team of dermatologists and skincare experts,
                noticed a gap in the market for honest, effective products at reasonable prices.
              </p>
              <p>
                We spent years researching and developing our formulations, ensuring that every product
                meets the highest standards of quality and effectiveness. Each ingredient is carefully selected
                and tested to deliver visible results.
              </p>
              <p>
                Today, HelioLabs is trusted by thousands of customers across India. We continue to innovate
                and expand our product range, always keeping our promise of quality, transparency, and
                customer satisfaction at the forefront.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 bg-primary text-white">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Skin?</h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of happy customers who've experienced the HelioLabs difference
            </p>
            <a
              href="/shop"
              className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-bold hover:bg-light-gray transition-colors"
            >
              Shop Now
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
