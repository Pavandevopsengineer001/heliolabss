'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiArrowRight, FiTrendingUp, FiAward, FiShield, FiSun } from 'react-icons/fi';
import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/catalog';
import { useCart } from '@/store/cart';
import { showSuccessToast } from '@/utils/toast';

export default function Home() {
  const { addToCart } = useCart();
  const bestSellers = products.filter((product) => product.isBestSeller).slice(0, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div>
      <section className="relative min-h-[82vh] overflow-hidden bg-black text-white">
        <Image
          src="https://images.unsplash.com/photo-1556229174-5e42a09e45af?auto=format&fit=crop&w=2200&q=85"
          alt="HelioLabs skincare products arranged with soft sunlight"
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />
        <div className="container relative z-10 flex min-h-[82vh] items-center py-16">
          <motion.div
            className="max-w-4xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
              <FiSun className="text-primary" />
              Dermatologist-tested sun care for Indian skin
            </div>
            <h1 className="mb-6 max-w-3xl text-5xl font-black leading-tight md:text-7xl">
              HelioLabs
            </h1>
            <p className="mb-8 max-w-2xl text-xl text-gray-100 md:text-2xl">
              Science-led sunscreen, cleansers, and barrier care made for daily routines that actually survive heat, humidity, and real life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/shop"
                className="bg-primary text-white px-8 py-4 rounded-lg font-bold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
              >
                Shop Now
                <FiArrowRight />
              </Link>
              <Link
                href="/about"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-black transition-colors"
              >
                Learn More
              </Link>
            </div>

            <div className="mt-12 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur">
                <FiAward className="text-primary" size={24} />
                <p className="text-sm font-semibold">Dermatologist Tested</p>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur">
                <FiShield className="text-primary" size={24} />
                <p className="text-sm font-semibold">Batch Verified</p>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur">
                <FiTrendingUp className="text-primary" size={24} />
                <p className="text-sm font-semibold">4.8 Average Rating</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-light-gray">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl font-bold text-black mb-4">Our Best Sellers</h2>
              <p className="text-text-secondary max-w-2xl mx-auto text-lg">
                Trusted by thousands of customers for premium sun care and skincare
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {bestSellers.map((product) => (
                <motion.div key={product._id} variants={itemVariants}>
                  <ProductCard
                    product={product}
                    onAddToCart={(selectedProduct) => {
                      addToCart({
                        productId: selectedProduct._id,
                        product: selectedProduct,
                        quantity: 1,
                        price: selectedProduct.price,
                        addedAt: new Date().toISOString(),
                      });
                      showSuccessToast(`${selectedProduct.name} added to cart`);
                    }}
                  />
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants} className="text-center">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-900 transition"
              >
                View All Products
                <FiArrowRight />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Shop by Category Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl font-bold text-black mb-4">Shop by Category</h2>
              <p className="text-text-secondary max-w-2xl mx-auto text-lg">
                Find the perfect product for your skin type and concerns
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { name: 'Sunscreen', icon: '☀️', url: '/shop?category=sunscreen' },
                { name: 'Moisturizer', icon: '💧', url: '/shop?category=moisturizer' },
                { name: 'Face Wash', icon: '🧴', url: '/shop?category=face-wash' },
                { name: 'Cleanser', icon: '✨', url: '/shop?category=cleanser' },
                { name: 'Brightness Cream', icon: '✨', url: '/shop?category=brightness-cream' },
              ].map((category, i) => (
                <motion.div key={i} variants={itemVariants}>
                  <Link href={category.url} className="group block rounded-lg border border-gray-neutral bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                    <p className="mb-4 text-4xl">{category.icon}</p>
                    <h3 className="font-bold text-lg group-hover:text-primary transition">
                      {category.name}
                    </h3>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-black text-white">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Why Choose HelioLabs?</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Clinically Formulated',
                  description: 'Every product is tested and approved by dermatologists',
                  icon: '🔬',
                },
                {
                  title: 'Premium Ingredients',
                  description: 'Only the finest, most effective ingredients in every formula',
                  icon: '✨',
                },
                {
                  title: 'Fast & Free Shipping',
                  description: 'Free shipping on orders above ₹500 across India',
                  icon: '🚚',
                },
                {
                  title: '30-Day Guarantee',
                  description: 'Not satisfied? Full refund within 30 days',
                  icon: '✅',
                },
                {
                  title: 'Science • Sun • Skin',
                  description: 'Backed by rigorous scientific research and testing',
                  icon: '📊',
                },
                {
                  title: 'Expert Support',
                  description: '24/7 customer support from skincare experts',
                  icon: '💬',
                },
              ].map((benefit, i) => (
                <motion.div key={i} variants={itemVariants} className="text-center">
                  <p className="text-5xl mb-4">{benefit.icon}</p>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-gray-400">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Start Your Skin Journey Today
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Get 15% off your first order with code FIRST15
            </p>
            <Link
              href="/shop"
              className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-bold hover:bg-light-gray transition-colors"
            >
              Shop Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 bg-light-gray">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h2 className="text-4xl font-bold text-black mb-4">Loved by Customers</h2>
              <p className="text-text-secondary">Over 10,000+ happy customers and growing</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <motion.div key={i} variants={itemVariants} className="bg-white rounded-lg p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} className="text-yellow-400">★</span>
                    ))}
                  </div>
                  <p className="text-text-secondary mb-4">
                    "This sunscreen is a game-changer! My skin feels protected and hydrated. The formulation is lightweight and doesn't leave a white cast."
                  </p>
                  <p className="font-bold">Sarah M.</p>
                  <p className="text-sm text-text-secondary">Verified Buyer</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
