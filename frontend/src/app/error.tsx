'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { FiRefreshCw } from 'react-icons/fi';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container flex min-h-[70vh] items-center justify-center py-16">
      <div className="max-w-lg text-center">
        <p className="mb-3 text-sm font-bold uppercase text-primary">Something went wrong</p>
        <h1 className="mb-4 text-4xl font-black text-black">We could not load this page.</h1>
        <p className="mb-8 text-text-secondary">
          Please retry once. If it still happens, return to the shop and continue from there.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-white hover:bg-orange-600"
          >
            <FiRefreshCw />
            Try again
          </button>
          <Link href="/shop" className="rounded-lg border border-gray-neutral px-6 py-3 font-bold hover:border-primary">
            Go to shop
          </Link>
        </div>
      </div>
    </div>
  );
}
