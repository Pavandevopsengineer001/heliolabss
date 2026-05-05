'use client';

import Link from 'next/link';
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';
import LogoMark from '@/components/brand/LogoMark';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      {/* Newsletter */}
      <div className="bg-primary py-12">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Get 15% Off Your First Order</h2>
            <p className="text-white/90 mb-6">Subscribe to our newsletter for exclusive offers and skincare tips</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-black text-primary font-bold px-6 py-3 rounded-lg hover:bg-gray-900 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <LogoMark size="sm" />
              <div>
                <p className="font-bold">HelioLabs</p>
                <p className="text-xs text-gray-400">Science • Sun • Skin</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Premium skincare products for sun protection and skin health.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-primary transition">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition">
                <FiTwitter size={20} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-bold mb-4">Shop</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/shop" className="text-gray-400 hover:text-primary transition text-sm">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop?category=sunscreen" className="text-gray-400 hover:text-primary transition text-sm">
                  Sunscreen
                </Link>
              </li>
              <li>
                <Link href="/shop?category=moisturizer" className="text-gray-400 hover:text-primary transition text-sm">
                  Moisturizer
                </Link>
              </li>
              <li>
                <Link href="/shop?category=face-wash" className="text-gray-400 hover:text-primary transition text-sm">
                  Face Wash
                </Link>
              </li>
              <li>
                <Link href="/offers" className="text-gray-400 hover:text-primary transition text-sm">
                  Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-primary transition text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-primary transition text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/affiliate" className="text-gray-400 hover:text-primary transition text-sm">
                  Affiliate Program
                </Link>
              </li>
              <li>
                <Link href="/wholesale" className="text-gray-400 hover:text-primary transition text-sm">
                  Wholesale
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-primary transition text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-primary transition text-sm">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="text-gray-400 hover:text-primary transition text-sm">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-gray-400 hover:text-primary transition text-sm">
                  Returns & Refunds
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-primary transition text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-primary transition text-sm">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/cancellation" className="text-gray-400 hover:text-primary transition text-sm">
                  Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact info */}
        <div className="border-t border-gray-800 pt-8 grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="flex items-center gap-4">
            <FiPhone className="text-primary" size={24} />
            <div>
              <p className="text-gray-400 text-sm">Phone</p>
              <p className="font-bold">+91 XXXXXXXXXX</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <FiMail className="text-primary" size={24} />
            <div>
              <p className="text-gray-400 text-sm">Email</p>
              <p className="font-bold">support@heliolabs.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <FiMapPin className="text-primary" size={24} />
            <div>
              <p className="text-gray-400 text-sm">Address</p>
              <p className="font-bold">India</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} HelioLabs. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-primary transition">
                Accessibility
              </a>
              <a href="#" className="hover:text-primary transition">
                Do Not Sell My Info
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
