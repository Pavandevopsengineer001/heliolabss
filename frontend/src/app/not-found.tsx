import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div className="container flex min-h-[70vh] items-center justify-center py-16">
      <div className="max-w-lg text-center">
        <p className="mb-3 text-sm font-bold uppercase text-primary">404</p>
        <h1 className="mb-4 text-4xl font-black text-black">Page not found</h1>
        <p className="mb-8 text-text-secondary">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-white hover:bg-orange-600"
        >
          <FiArrowLeft />
          Back to shop
        </Link>
      </div>
    </div>
  );
}
