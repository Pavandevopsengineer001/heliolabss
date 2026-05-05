'use client';

import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft, FiCheck, FiShoppingCart, FiShield, FiStar, FiTruck } from 'react-icons/fi';
import ProductCard from '@/components/product/ProductCard';
import { findProductBySlug, getRelatedProducts } from '@/data/catalog';
import { useCart } from '@/store/cart';
import { formatPrice } from '@/utils/helpers';
import { showSuccessToast } from '@/utils/toast';

export default function ProductDetail({ params }: { params: { slug: string } }) {
  const product = findProductBySlug(params.slug);
  const { addToCart } = useCart();

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product);

  const addCurrentProduct = () => {
    addToCart({
      productId: product._id,
      product,
      quantity: 1,
      price: product.price,
      addedAt: new Date().toISOString(),
    });
    showSuccessToast(`${product.name} added to cart`);
  };

  return (
    <div className="bg-white">
      <div className="container py-8">
        <Link href="/shop" className="mb-8 inline-flex items-center gap-2 text-text-secondary hover:text-primary">
          <FiArrowLeft />
          Back to shop
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-light-gray">
            <Image src={product.images[0]} alt={product.name} fill priority className="object-cover" />
            <div className="absolute left-4 top-4 flex gap-2">
              {product.isBestSeller && <span className="rounded bg-primary px-3 py-1 text-xs font-bold text-white">Best Seller</span>}
              {product.isNew && <span className="rounded bg-black px-3 py-1 text-xs font-bold text-white">New</span>}
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold uppercase text-primary">{product.category}</p>
            <h1 className="mb-4 text-4xl font-black leading-tight text-black">{product.name}</h1>
            <p className="mb-4 text-lg text-text-secondary">{product.description}</p>

            <div className="mb-6 flex items-center gap-3">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, index) => (
                  <FiStar key={index} fill={index < Math.round(product.rating) ? 'currentColor' : 'none'} />
                ))}
              </div>
              <span className="text-sm text-text-secondary">{product.rating} from {product.reviewCount} reviews</span>
            </div>

            <div className="mb-6 flex items-end gap-3">
              <span className="text-3xl font-black text-primary">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-lg text-text-light line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            <div className="mb-8 flex flex-wrap gap-2">
              {product.clinicalBadges.map((badge) => (
                <span key={badge} className="rounded bg-light-gray px-3 py-2 text-sm font-semibold text-text-primary">
                  {badge}
                </span>
              ))}
            </div>

            <button
              onClick={addCurrentProduct}
              disabled={product.stock === 0}
              className="mb-8 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-4 font-bold text-white hover:bg-orange-600 disabled:bg-gray-300"
            >
              <FiShoppingCart />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-gray-neutral p-4">
                <FiTruck className="mb-2 text-primary" />
                <p className="font-bold">Fast Shipping</p>
                <p className="text-sm text-text-secondary">Free above ₹500</p>
              </div>
              <div className="rounded-lg border border-gray-neutral p-4">
                <FiShield className="mb-2 text-primary" />
                <p className="font-bold">Authentic</p>
                <p className="text-sm text-text-secondary">Batch verified</p>
              </div>
              <div className="rounded-lg border border-gray-neutral p-4">
                <FiCheck className="mb-2 text-primary" />
                <p className="font-bold">30-Day Support</p>
                <p className="text-sm text-text-secondary">Routine help included</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <section>
            <h2 className="mb-4 text-2xl font-bold">Benefits</h2>
            <ul className="space-y-3">
              {product.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-2 text-text-secondary">
                  <FiCheck className="mt-1 shrink-0 text-primary" />
                  {benefit}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="mb-4 text-2xl font-bold">Key Ingredients</h2>
            <div className="space-y-3">
              {product.ingredients.map((ingredient) => (
                <div key={ingredient.name}>
                  <p className="font-bold">{ingredient.name}{ingredient.percentage ? ` ${ingredient.percentage}%` : ''}</p>
                  <p className="text-text-secondary">{ingredient.benefit}</p>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="mb-4 text-2xl font-bold">How to Use</h2>
            <p className="text-text-secondary">{product.howToUse}</p>
          </section>
        </div>

        <section className="mt-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">Pairs Well With</h2>
              <p className="text-text-secondary">Complete the routine without guesswork.</p>
            </div>
            <Link href="/shop" className="font-bold text-primary hover:underline">Shop all</Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item._id} product={item} onAddToCart={() => {
                addToCart({ productId: item._id, product: item, quantity: 1, price: item.price, addedAt: new Date().toISOString() });
                showSuccessToast(`${item.name} added to cart`);
              }} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
