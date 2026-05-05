'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import { useCart } from '@/store/cart';
import { useAuth } from '@/store/auth';
import apiClient from '@/services/api-client';
import { formatPrice } from '@/utils/helpers';
import { showErrorToast, showSuccessToast } from '@/utils/toast';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart } = useCart();
  const { isAuthenticated, user, token } = useAuth();
  const [isPlaced, setIsPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/login?redirect=/checkout');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const shippingAddress = {
      fullName: String(form.get('fullName') || ''),
      email: String(form.get('email') || ''),
      phone: String(form.get('phone') || ''),
      pinCode: String(form.get('pinCode') || ''),
      addressLine1: String(form.get('addressLine1') || ''),
      addressLine2: String(form.get('addressLine2') || ''),
      city: String(form.get('city') || ''),
      state: String(form.get('state') || ''),
      country: 'India',
    };

    try {
      let placedOrderNumber = `HL-${Date.now().toString().slice(-8)}`;

      if (token && token !== 'demo-auth-token') {
        const response = await apiClient.post('/orders', {
          items: cart.items.map((item) => ({
            productId: item.productId,
            name: item.product?.name || 'Product',
            price: item.price,
            quantity: item.quantity,
          })),
          subtotal: cart.subtotal,
          tax: cart.tax,
          shipping: cart.shipping,
          discount: cart.discount,
          totalAmount: cart.total,
          paymentMethod: String(form.get('payment') || 'cod'),
          shippingAddress,
        });
        placedOrderNumber = response.data?.data?.orderNumber || placedOrderNumber;
      }

      setOrderNumber(placedOrderNumber);
      setIsPlaced(true);
      clearCart();
      showSuccessToast('Order placed successfully');
    } catch (error) {
      showErrorToast('Could not place order. Please check details and try again.');
    }
  };

  if (isPlaced) {
    return (
      <div className="container py-20 text-center">
        <h1 className="mb-4 text-4xl font-black">Order Confirmed</h1>
        <p className="mx-auto mb-8 max-w-xl text-text-secondary">
          Thanks for shopping HelioLabs. Order {orderNumber} is confirmed and queued for dispatch.
        </p>
        <Link href="/shop" className="rounded-lg bg-primary px-6 py-3 font-bold text-white hover:bg-orange-600">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="mb-8 rounded-lg bg-black p-6 text-white">
        <p className="mb-1 text-sm uppercase text-white/70">Secure checkout</p>
        <h1 className="text-4xl font-black">Checkout</h1>
        <p className="mt-2 text-white/80">
          Signed in as {user?.email || 'customer'}.
        </p>
      </div>
      {cart.items.length === 0 ? (
        <div className="rounded-lg bg-light-gray p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold">No items to checkout</h2>
          <Link href="/shop" className="font-bold text-primary hover:underline">Shop products</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-lg border border-gray-neutral p-6">
              <h2 className="mb-4 text-xl font-bold">Contact</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input required name="fullName" defaultValue={user ? `${user.firstName} ${user.lastName}` : ''} className="rounded-lg border border-gray-neutral px-4 py-3" placeholder="Full name" />
                <input required name="email" type="email" defaultValue={user?.email || ''} className="rounded-lg border border-gray-neutral px-4 py-3" placeholder="Email address" />
                <input required name="phone" defaultValue={user?.phone || ''} className="rounded-lg border border-gray-neutral px-4 py-3" placeholder="Phone number" />
                <input required name="pinCode" className="rounded-lg border border-gray-neutral px-4 py-3" placeholder="PIN code" />
              </div>
            </section>
            <section className="rounded-lg border border-gray-neutral p-6">
              <h2 className="mb-4 text-xl font-bold">Shipping Address</h2>
              <div className="grid grid-cols-1 gap-4">
                <input required name="addressLine1" className="rounded-lg border border-gray-neutral px-4 py-3" placeholder="Address line 1" />
                <input name="addressLine2" className="rounded-lg border border-gray-neutral px-4 py-3" placeholder="Address line 2" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input required name="city" className="rounded-lg border border-gray-neutral px-4 py-3" placeholder="City" />
                  <input required name="state" className="rounded-lg border border-gray-neutral px-4 py-3" placeholder="State" />
                </div>
              </div>
            </section>
            <section className="rounded-lg border border-gray-neutral p-6">
              <h2 className="mb-4 text-xl font-bold">Payment</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {['Razorpay', 'UPI', 'Cash on Delivery'].map((method, index) => (
                  <label key={method} className="rounded-lg border border-gray-neutral p-4">
                    <input type="radio" name="payment" value={method === 'Cash on Delivery' ? 'cod' : method.toLowerCase()} defaultChecked={index === 0} className="mr-2" />
                    {method}
                  </label>
                ))}
              </div>
            </section>
          </div>
          <aside className="h-fit rounded-lg bg-light-gray p-6">
            <h2 className="mb-4 text-xl font-bold">Summary</h2>
            <div className="mb-6 space-y-3">
              {cart.items.map((item) => (
                <div key={item.productId} className="flex justify-between gap-4 text-sm">
                  <span>{item.product?.name} x {item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="flex justify-between border-t border-gray-neutral pt-3"><span>Subtotal</span><span>{formatPrice(cart.subtotal)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{cart.shipping === 0 ? 'Free' : formatPrice(cart.shipping)}</span></div>
              <div className="flex justify-between"><span>Tax</span><span>{formatPrice(cart.tax)}</span></div>
              <div className="flex justify-between border-t border-gray-neutral pt-3 text-lg font-bold">
                <span>Total</span><span className="text-primary">{formatPrice(cart.total)}</span>
              </div>
            </div>
            <button type="submit" className="w-full rounded-lg bg-primary px-6 py-3 font-bold text-white hover:bg-orange-600">
              Place Order
            </button>
          </aside>
        </form>
      )}
    </div>
  );
}
