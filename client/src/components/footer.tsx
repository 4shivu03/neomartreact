'use client';

import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { Separator } from './ui/separator';

export default function Footer() {
  return (
    <footer className="bg-white text-gray-900 dark:bg-black dark:text-gray-200 mt-16 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Logo & Description */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-extrabold flex items-center justify-center md:justify-start gap-2 select-none">
            <span>🛍️</span>
            <span className="bg-gradient-to-r from-black via-gray-800 to-gray-900 dark:from-white dark:via-gray-200 dark:to-gray-400 text-transparent bg-clip-text">
              NEOMART
            </span>
          </h2>
          <p className="mt-3 text-sm max-w-xs mx-auto md:mx-0 leading-relaxed text-gray-600 dark:text-gray-400">
            Your go-to store for modern essentials. Fast delivery. Secure payment.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-3 text-center md:text-left items-center md:items-start">
          <h4 className="text-lg font-semibold mb-3 tracking-wide">Quick Links</h4>
          {["Home", "Shop", "Cart", "Contact"].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className="hover:text-black dark:hover:text-white transition"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Social Media */}
        <div className="text-center md:text-left">
          <h4 className="text-lg font-semibold mb-3 tracking-wide">Follow Us</h4>
          <div className="flex justify-center md:justify-start gap-6">
            <Link href="https://facebook.com" target="_blank" aria-label="Facebook" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
              <Facebook size={24} />
            </Link>
            <Link href="https://instagram.com" target="_blank" aria-label="Instagram" className="hover:text-pink-500 dark:hover:text-pink-400 transition">
              <Instagram size={24} />
            </Link>
            <Link href="https://twitter.com" target="_blank" aria-label="Twitter" className="hover:text-sky-500 dark:hover:text-sky-400 transition">
              <Twitter size={24} />
            </Link>
            <Link href="https://youtube.com" target="_blank" aria-label="Youtube" className="hover:text-red-600 dark:hover:text-red-500 transition">
              <Youtube size={24} />
            </Link>
          </div>
        </div>
      </div>

      <Separator />

      {/* Copyright */}
      <div className="text-center py-6 text-sm text-gray-500 dark:text-gray-400 select-none">
        © {new Date().getFullYear()} NEOMART. All rights reserved.
      </div>
    </footer>
  );
}
