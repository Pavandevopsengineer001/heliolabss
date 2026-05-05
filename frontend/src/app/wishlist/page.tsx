'use client';

import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/catalog';
import { useCart } from '@/store/cart';
import { showSuccessToast } from '@/utils/toast';

export default function WishlistPage() {
  const { addToCart } = useCart();
  const wishlistProducts = products.filter((product) => product.isBestSeller || product.isNew).slice(0, 4);

  return (
    <div className="container py-12">
      <h1 className="mb-4 text-4xl font-black">Wishlist</h1>
      <p className="mb-8 max-w-2xl text-text-secondary">
        Saved favorites will sync with your account after login. For now, here are top routines customers keep coming back to.
      </p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {wishlistProducts.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onAddToCart={(item) => {
              addToCart({ productId: item._id, product: item, quantity: 1, price: item.price, addedAt: new Date().toISOString() });
              showSuccessToast(`${item.name} added to cart`);
            }}
          />
        ))}
      </div>
    </div>
  );
}
