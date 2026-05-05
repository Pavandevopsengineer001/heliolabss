'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { Product } from '@/types';
import { formatPrice } from '@/utils/helpers';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onWishlist?: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onWishlist,
}: ProductCardProps) {
  const discountPercentage = product.discount || 0;
  const isOutOfStock = product.stock === 0;

  return (
    <div className="bg-white rounded-lg overflow-hidden border border-gray-neutral hover:shadow-lg transition-shadow group">
      {/* Image container */}
      <div className="relative overflow-hidden bg-light-gray h-64">
        <Link href={`/product/${product.slug}`}>
          <Image
            src={product.thumbnail}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isBestSeller && (
            <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">
              Best Seller
            </span>
          )}
          {product.isNew && (
            <span className="bg-black text-white text-xs font-bold px-2 py-1 rounded">
              New
            </span>
          )}
          {discountPercentage > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              -{discountPercentage}%
            </span>
          )}
        </div>

        {/* Out of stock overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Out of Stock</span>
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={() => onWishlist?.(product)}
          className="absolute top-3 right-3 bg-white rounded-full p-2 hover:bg-primary hover:text-white transition-colors"
        >
          <FiHeart size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <p className="text-xs text-text-secondary uppercase tracking-wide mb-2">
          {product.category}
        </p>

        {/* Name */}
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-bold text-text-primary hover:text-primary transition line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-sm text-text-secondary line-clamp-2 mb-3">
          {product.shortDescription}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={`text-xs ${
                  i < Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                }`}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-text-secondary">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="font-bold text-lg text-primary">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-text-light line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Add to cart button */}
        <button
          onClick={() => onAddToCart?.(product)}
          disabled={isOutOfStock}
          className={`w-full py-2 rounded-lg font-bold transition-colors flex items-center justify-center gap-2 ${
            isOutOfStock
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-primary text-white hover:bg-orange-600'
          }`}
        >
          <FiShoppingCart size={18} />
          Add to Cart
        </button>

        {/* Skin type badges */}
        <div className="mt-3 flex flex-wrap gap-1">
          {product.skinType.slice(0, 2).map((type) => (
            <span
              key={type}
              className="text-xs bg-light-gray text-text-secondary px-2 py-1 rounded"
            >
              {type}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
