'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '@/store/cart';
import { formatPrice } from '@/utils/helpers';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  return (
    <div className="container py-12">
      <h1 className="mb-8 text-4xl font-black">Cart</h1>
      {cart.items.length === 0 ? (
        <div className="rounded-lg bg-light-gray p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold">Your cart is empty</h2>
          <p className="mb-6 text-text-secondary">Add skincare essentials and checkout when ready.</p>
          <Link href="/shop" className="rounded-lg bg-primary px-6 py-3 font-bold text-white hover:bg-orange-600">
            Shop Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cart.items.map((item) => (
                <div key={item.productId} className="flex gap-4 rounded-lg border border-gray-neutral p-4">
                  {item.product && (
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-light-gray">
                      <Image src={item.product.thumbnail} alt={item.product.name} fill className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row">
                    <div>
                      <h2 className="font-bold">{item.product?.name || 'Product'}</h2>
                      <p className="text-primary">{formatPrice(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center rounded-lg border border-gray-neutral">
                        <button className="p-2" onClick={() => updateQuantity(item.productId, item.quantity - 1)} aria-label="Decrease quantity">
                          <FiMinus size={14} />
                        </button>
                        <span className="w-9 text-center font-bold">{item.quantity}</span>
                        <button className="p-2" onClick={() => updateQuantity(item.productId, item.quantity + 1)} aria-label="Increase quantity">
                          <FiPlus size={14} />
                        </button>
                      </div>
                      <button className="p-2 text-text-secondary hover:text-red-600" onClick={() => removeFromCart(item.productId)} aria-label="Remove item">
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <aside className="h-fit rounded-lg bg-light-gray p-6">
            <h2 className="mb-4 text-xl font-bold">Order Summary</h2>
            <div className="mb-6 space-y-3">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(cart.subtotal)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{cart.shipping === 0 ? 'Free' : formatPrice(cart.shipping)}</span></div>
              <div className="flex justify-between"><span>Tax</span><span>{formatPrice(cart.tax)}</span></div>
              <div className="flex justify-between border-t border-gray-neutral pt-3 text-lg font-bold">
                <span>Total</span><span className="text-primary">{formatPrice(cart.total)}</span>
              </div>
            </div>
            <Link href="/checkout" className="block rounded-lg bg-black px-6 py-3 text-center font-bold text-white hover:bg-gray-900">
              Checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
