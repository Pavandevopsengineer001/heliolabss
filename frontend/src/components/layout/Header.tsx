'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FiSearch, FiShoppingCart, FiMenu, FiX, FiUser, FiHeart, FiLogOut } from 'react-icons/fi';
import { useCart } from '@/store/cart';
import { useUI } from '@/store/ui';
import { useAuth } from '@/store/auth';
import LogoMark from '@/components/brand/LogoMark';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cart } = useCart();
  const { toggleCart } = useUI();
  const { isAuthenticated, user, logout } = useAuth();

  const cartItemCount = cart.items.length;

  return (
    <>
      {/* Top bar */}
      <div className="bg-black px-4 py-2 text-sm text-white">
        <div className="container flex items-center justify-between gap-4">
          <p className="truncate">Free shipping above ₹500 | Verified checkout with OTP</p>
          <div className="hidden gap-6 sm:flex">
            <Link href="/contact" className="hover:text-primary transition">
              Contact Us
            </Link>
            <Link href="/faq" className="hover:text-primary transition">
              FAQ
            </Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-40 border-b border-gray-neutral bg-white/95 backdrop-blur">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <LogoMark className="border border-gray-neutral shadow-premium" />
              <div className="hidden sm:block">
                <p className="text-lg font-bold text-black">HelioLabs</p>
                <p className="text-xs text-text-secondary">Science • Sun • Skin</p>
              </div>
            </Link>

            {/* Search bar - hidden on mobile */}
            <div className="hidden md:flex flex-1 mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full rounded-lg border border-gray-neutral bg-light-gray px-4 py-3 focus:border-primary focus:bg-white focus:outline-none"
                />
                <FiSearch className="absolute right-3 top-3.5 text-text-light" />
              </div>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-4">
              {/* Search mobile */}
              <button className="md:hidden text-text-primary hover:text-primary">
                <FiSearch size={20} />
              </button>

              {/* Wishlist */}
              <Link href="/wishlist" className="text-text-primary hover:text-primary">
                <FiHeart size={20} />
              </Link>

              {/* Cart */}
              <button
                onClick={toggleCart}
                className="relative text-text-primary hover:text-primary"
              >
                <FiShoppingCart size={20} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {cartItemCount}
                  </span>
                )}
              </button>

              {/* User account */}
              {isAuthenticated ? (
                <div className="hidden items-center gap-2 rounded-full bg-light-gray px-3 py-2 sm:flex">
                  <Link href="/account" className="flex items-center gap-2 text-sm font-bold text-text-primary hover:text-primary">
                    <FiUser size={18} />
                    {user?.firstName || 'Account'}
                  </Link>
                  <button onClick={logout} className="text-text-secondary hover:text-primary" aria-label="Logout">
                    <FiLogOut size={16} />
                  </button>
                </div>
              ) : (
                <Link href="/login" className="hidden rounded-lg bg-black px-4 py-2 text-sm font-bold text-white hover:bg-primary sm:block">
                  Login
                </Link>
              )}

              {/* Mobile menu */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-text-primary"
              >
                {isMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
              </button>
            </div>
          </div>

          {/* Navigation - desktop */}
          <nav className="hidden md:flex gap-8 mt-4 border-t border-gray-neutral pt-4">
            <Link href="/shop" className="text-text-primary hover:text-primary font-medium">
              Shop All
            </Link>
            <Link href="/shop?category=sunscreen" className="text-text-primary hover:text-primary font-medium">
              Sunscreen
            </Link>
            <Link href="/shop?category=moisturizer" className="text-text-primary hover:text-primary font-medium">
              Moisturizer
            </Link>
            <Link href="/shop?category=face-wash" className="text-text-primary hover:text-primary font-medium">
              Face Wash
            </Link>
            <Link href="/blog" className="text-text-primary hover:text-primary font-medium">
              Blog
            </Link>
            <Link href="/about" className="text-text-primary hover:text-primary font-medium">
              About
            </Link>
          </nav>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <nav className="md:hidden bg-light-gray border-t border-gray-neutral">
            <div className="container py-4 flex flex-col gap-4">
              <Link href="/shop" className="text-text-primary hover:text-primary font-medium">
                Shop All
              </Link>
              <Link href="/shop?category=sunscreen" className="text-text-primary hover:text-primary font-medium">
                Sunscreen
              </Link>
              <Link href="/shop?category=moisturizer" className="text-text-primary hover:text-primary font-medium">
                Moisturizer
              </Link>
              <Link href="/shop?category=face-wash" className="text-text-primary hover:text-primary font-medium">
                Face Wash
              </Link>
              <Link href="/blog" className="text-text-primary hover:text-primary font-medium">
                Blog
              </Link>
              <Link href="/about" className="text-text-primary hover:text-primary font-medium">
                About
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
