'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiFilter, FiChevronDown, FiX } from 'react-icons/fi';
import ProductCard from '@/components/product/ProductCard';
import { useCart } from '@/store/cart';
import { Product } from '@/types';
import { products as catalogProducts } from '@/data/catalog';
import { showSuccessToast } from '@/utils/toast';

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedPriceRange, setSelectedPriceRange] = useState<[number, number]>([0, 5000]);
  const [sortBy, setSortBy] = useState('newest');

  const { addToCart } = useCart();

  useEffect(() => {
    setProducts(catalogProducts);
    setFilteredProducts(catalogProducts);
    setIsLoading(false);
  }, []);

  const handleAddToCart = (product: Product) => {
    addToCart({
      productId: product._id,
      product,
      quantity: 1,
      price: product.price,
      addedAt: new Date().toISOString(),
    });
    showSuccessToast(`${product.name} added to cart!`);
  };

  const handleFilterChange = () => {
    let filtered = [...products];

    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    filtered = filtered.filter(
      (p) => p.price >= selectedPriceRange[0] && p.price <= selectedPriceRange[1]
    );

    // Sort
    if (sortBy === 'newest') {
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    setFilteredProducts(filtered);
  };

  useEffect(() => {
    handleFilterChange();
  }, [selectedCategory, selectedPriceRange, sortBy]);

  const categories = Array.from(new Set(catalogProducts.map((product) => product.category)));

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-light-gray py-4 border-b border-gray-neutral">
        <div className="container">
          <nav className="flex gap-2 text-sm">
            <Link href="/" className="text-text-secondary hover:text-primary">
              Home
            </Link>
            <span className="text-text-light">/</span>
            <span className="text-text-primary font-medium">Shop</span>
          </nav>
        </div>
      </div>

      {/* Header */}
      <div className="container py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-black mb-4">Shop All Products</h1>
          <p className="text-text-secondary text-lg mb-8">
            Discover our complete range of premium skincare products
          </p>
        </motion.div>
      </div>

      {/* Main content */}
      <div className="container pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden'} lg:block`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-light-gray rounded-lg p-6 sticky top-24">
              {/* Close button on mobile */}
              <div className="flex justify-between items-center mb-6 lg:mb-0">
                <h3 className="text-lg font-bold">Filters</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="lg:hidden text-text-primary"
                >
                  <FiX size={20} />
                </button>
              </div>

              {/* Category filter */}
              <div className="mb-8">
                <h4 className="font-bold text-text-primary mb-4">Category</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      value=""
                      checked={selectedCategory === null}
                      onChange={() => setSelectedCategory(null)}
                      className="w-4 h-4"
                    />
                    <span className="text-text-secondary hover:text-primary">All</span>
                  </label>
                  {categories.map((cat) => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={cat}
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(cat)}
                        className="w-4 h-4"
                      />
                      <span className="text-text-secondary hover:text-primary">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price filter */}
              <div className="mb-8">
                <h4 className="font-bold text-text-primary mb-4">Price Range</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-text-secondary mb-2 block">
                      Min: ₹{selectedPriceRange[0]}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      step="100"
                      value={selectedPriceRange[0]}
                      onChange={(e) =>
                        setSelectedPriceRange([Number(e.target.value), selectedPriceRange[1]])
                      }
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-text-secondary mb-2 block">
                      Max: ₹{selectedPriceRange[1]}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      step="100"
                      value={selectedPriceRange[1]}
                      onChange={(e) =>
                        setSelectedPriceRange([selectedPriceRange[0], Number(e.target.value)])
                      }
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Sort */}
              <div>
                <h4 className="font-bold text-text-primary mb-4">Sort By</h4>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full border border-gray-neutral rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:border-primary"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Products Grid */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Filter button on mobile */}
            <div className="flex justify-between items-center mb-6 lg:hidden">
              <p className="text-text-secondary">
                Showing {filteredProducts.length} products
              </p>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-medium"
              >
                <FiFilter size={18} />
                Filters
              </button>
            </div>

            {/* Products */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-light-gray rounded-lg h-96 animate-pulse" />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <ProductCard
                      product={product}
                      onAddToCart={handleAddToCart}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-text-secondary text-lg mb-4">
                  No products found matching your filters
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSelectedPriceRange([0, 5000]);
                  }}
                  className="text-primary font-bold hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
