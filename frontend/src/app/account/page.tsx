'use client';

import Link from 'next/link';
import { FiBox, FiHeart, FiMapPin, FiUser } from 'react-icons/fi';
import { useAuth } from '@/store/auth';

export default function AccountPage() {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="container py-20 text-center">
        <FiUser className="mx-auto mb-4 text-primary" size={42} />
        <h1 className="mb-4 text-4xl font-black">Sign in to your account</h1>
        <p className="mx-auto mb-8 max-w-xl text-text-secondary">
          Track orders, manage addresses, and keep your HelioLabs routine in one place.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/login" className="rounded-lg bg-primary px-6 py-3 font-bold text-white hover:bg-orange-600">Login</Link>
          <Link href="/signup" className="rounded-lg border border-gray-neutral px-6 py-3 font-bold hover:border-primary">Create account</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="mb-2 text-4xl font-black">Hi {user?.firstName || 'there'}</h1>
      <p className="mb-8 text-text-secondary">Manage your orders and skincare preferences.</p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          { title: 'Orders', copy: 'Track shipments and view invoices.', icon: FiBox },
          { title: 'Addresses', copy: 'Edit delivery details for faster checkout.', icon: FiMapPin },
          { title: 'Wishlist', copy: 'Return to your saved routines.', icon: FiHeart, href: '/wishlist' },
        ].map((item) => {
          const Icon = item.icon;
          const content = (
            <div className="h-full rounded-lg border border-gray-neutral p-6 hover:border-primary">
              <Icon className="mb-4 text-primary" size={28} />
              <h2 className="mb-2 text-xl font-bold">{item.title}</h2>
              <p className="text-text-secondary">{item.copy}</p>
            </div>
          );

          return item.href ? <Link key={item.title} href={item.href}>{content}</Link> : <div key={item.title}>{content}</div>;
        })}
      </div>
    </div>
  );
}
