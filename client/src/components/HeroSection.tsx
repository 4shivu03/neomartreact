'use client';

import { ShoppingCart, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function HeroSection() {
  const router = useRouter();
  const handleClick = () => {
    router.push('/shop');
  };
  const handleClick1 = () => {
    router.push('/about');
  };
  return (
    <section className="bg-white text-black dark:bg-black dark:text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 flex flex-col md:flex-row items-center md:justify-between gap-12">
        {/* Text Content */}
        <div className="max-w-xl text-center md:text-left">
          <h1 className="text-5xl font-extrabold tracking-tight">
            Discover Your Next{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-gray-700 to-gray-900 dark:from-white dark:via-gray-300 dark:to-gray-500">
              Favorite Product
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            Shop the latest trends, enjoy fast delivery, and secure payments with <strong>NEOMART</strong>.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row sm:gap-4 justify-center md:justify-start">
            <Button 
              size="lg"
              onClick={handleClick}
              className="flex items-center gap-2 bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              <ShoppingCart className="w-5 h-5" />
              Start Shopping
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleClick1}
              className="flex items-center gap-2 border-black text-black hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black"
            >
              Learn More
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Image */}
        <div className="relative max-w-md w-full p">
          <Image src="/hero-blackwhite.png"
            alt="Shopping illustration"
            className="rounded-xl shadow-2xl" fill/>
        </div>
      </div>
    </section>
  );
}
