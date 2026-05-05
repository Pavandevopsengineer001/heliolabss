'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FiMinus, FiPlus, FiShoppingBag, FiTrash2, FiX } from 'react-icons/fi';
import { useCart } from '@/store/cart';
import { useUI } from '@/store/ui';
import { formatPrice } from '@/utils/helpers';

export default function CartDrawer() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const { isCartOpen, closeCart } = useUI();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Close cart"
        className="absolute inset-0 bg-black/50"
        onClick={closeCart}
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-neutral p-5">
          <div>
            <p className="text-sm uppercase text-text-secondary">Your Cart</p>
            <h2 className="text-xl font-bold text-text-primary">{cart.items.length} items</h2>
          </div>
          <button
            aria-label="Close cart"
            onClick={closeCart}
            className="rounded-full p-2 text-text-primary hover:bg-light-gray"
          >
            <FiX size={22} />
          </button>
        </div>

        {cart.items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <FiShoppingBag size={44} className="mb-4 text-primary" />
            <h3 className="mb-2 text-xl font-bold">Your cart is empty</h3>
            <p className="mb-6 text-text-secondary">Build a routine with sunscreen, cleanser, and barrier care.</p>
            <Link
              href="/shop"
              onClick={closeCart}
              className="rounded-lg bg-primary px-6 py-3 font-bold text-white hover:bg-orange-600"
            >
              Shop Products
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-5">
              <div className="space-y-4">
                {cart.items.map((item) => (
                  <div key={item.productId} className="flex gap-4 rounded-lg border border-gray-neutral p-3">
                    {item.product && (
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-light-gray">
                        <Image src={item.product.thumbnail} alt={item.product.name} fill className="object-cover" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 font-bold text-text-primary">{item.product?.name || 'Product'}</h3>
                      <p className="text-sm text-primary">{formatPrice(item.price)}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-lg border border-gray-neutral">
                          <button
                            aria-label="Decrease quantity"
                            className="p-2"
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          >
                            <FiMinus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                          <button
                            aria-label="Increase quantity"
                            className="p-2"
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          >
                            <FiPlus size={14} />
                          </button>
                        </div>
                        <button
                          aria-label="Remove item"
                          onClick={() => removeFromCart(item.productId)}
                          className="p-2 text-text-secondary hover:text-red-600"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-neutral p-5">
              <div className="mb-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Subtotal</span>
                  <span className="font-semibold">{formatPrice(cart.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Shipping</span>
                  <span className="font-semibold">{cart.shipping === 0 ? 'Free' : formatPrice(cart.shipping)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Tax</span>
                  <span className="font-semibold">{formatPrice(cart.tax)}</span>
                </div>
                <div className="flex justify-between border-t border-gray-neutral pt-3 text-base">
                  <span className="font-bold">Total</span>
                  <span className="font-bold text-primary">{formatPrice(cart.total)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="block rounded-lg bg-black px-6 py-3 text-center font-bold text-white hover:bg-gray-900"
              >
                Checkout
              </Link>
              <Link
                href="/cart"
                onClick={closeCart}
                className="mt-3 block text-center font-bold text-primary hover:underline"
              >
                View Cart
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
