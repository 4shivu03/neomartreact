'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
  Menu,
  ShoppingCart,
  User,
  Info,
  Phone,
  Tag,
  Box,
  ListCheck,
  UserCircle,
  ChevronDown,
  LogOut
} from 'lucide-react';
import { Button } from './ui/button';
import axios from 'axios';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

const categories = ['All', 'Heels', 'Watches', 'Caps', 'Bags', 'Shoes', 'Clothing'];

export default function Navbar() {
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
const router = useRouter();
  // Check token on client side
  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);
const handleLogout = async () => {
  const token = localStorage.getItem('token');

  try {
    const res = await axios.post(
      'http://localhost:5000/api/auth/logout',
      {},  // You can pass data if necessary
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,  // Send token in header
        },
        withCredentials: true,  // Ensure credentials (cookies) are sent
      }
    );

    if (res.status === 200) {
      localStorage.removeItem('token');  // Remove token from localStorage
      toast.success('Logged out successfully!');
      router.push('/');
    } else {
      toast.error('Logout failed, please try again.');
    }
  } catch (error) {
    console.error('Logout error:', error);
    toast.error('Logout failed, please try again.');
  }
};

  return (
    <header className="w-full shadow-md border-b border-gray-200 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 select-none">
          <span className="text-2xl">🛍️</span>
          <span className="text-3xl font-extrabold tracking-wide bg-gradient-to-r from-black via-gray-700 to-gray-900 dark:from-white dark:via-gray-300 dark:to-gray-500 text-transparent bg-clip-text">
            NEOMART
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-8 items-center font-medium text-gray-800 dark:text-gray-200 relative">
          <Link href="/" className="px-2 py-1 hover:text-black dark:hover:text-white hover:underline transition">Home</Link>
          <Link href="/shop" className="px-2 py-1 hover:text-black dark:hover:text-white hover:underline transition">Shop</Link>

          {/* Categories dropdown */}
          <div 
            className="relative px-2 py-1 hover:text-black dark:hover:text-white cursor-pointer select-none"
            onMouseEnter={() => setCatDropdownOpen(true)}
            onMouseLeave={() => setCatDropdownOpen(false)}
          >
            <div className="flex items-center gap-1">
              <Tag className="w-4 h-4" />
              Categories
              <ChevronDown className="w-3 h-3" />
            </div>

            {catDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-40 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg z-20">
                {categories.map(category => (
                  <Link
                    key={category}
                    href={`/shop?category=${category === 'All' ? 'All' : category.toLowerCase()}`}
                    className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    onClick={() => setCatDropdownOpen(false)}
                  >
                    {category}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/orders" className="px-2 py-1 hover:text-black dark:hover:text-white hover:underline transition flex items-center gap-1">
            <ListCheck className="w-4 h-4" /> Orders
          </Link>
          <Link href="/cart" className="flex items-center gap-1 px-2 py-1 hover:text-black dark:hover:text-white hover:underline transition">
            <ShoppingCart className="w-5 h-5" />
            Cart
          </Link>
          <Link href="/about" className="px-2 py-1 hover:text-black dark:hover:text-white hover:underline transition flex items-center gap-1">
            <Info className="w-4 h-4" /> About Us
          </Link>
          <Link href="/contact" className="px-2 py-1 hover:text-black dark:hover:text-white hover:underline transition flex items-center gap-1">
            <Phone className="w-4 h-4" /> Contact
          </Link>

          {isLoggedIn ? (
            <>
              <Link href="/profile" className="px-2 py-1 hover:text-black dark:hover:text-white hover:underline transition flex items-center gap-1">
                <UserCircle className="w-4 h-4" /> Profile
              </Link>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="flex items-center gap-1 border-black text-black hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black transition"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </>
          ) : (
            <Link href="/login">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-1 border-black text-black hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black transition"
              >
                <User className="w-4 h-4" />
                Login
              </Button>
            </Link>
          )}
        </nav>

        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <Menu className="w-6 h-6 text-gray-800 dark:text-white" />
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-6 bg-white dark:bg-black text-gray-800 dark:text-white">
            <SheetHeader>
              <SheetTitle className="text-xl font-bold">Menu</SheetTitle>
            </SheetHeader>

            <nav className="flex flex-col gap-6 mt-6 font-semibold">
              <Link href="/" className="flex items-center gap-2">
                <Box className="w-5 h-5" /> Home
              </Link>
              <Link href="/shop" className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" /> Shop
              </Link>
              <details className="group">
                <summary className="flex items-center gap-2 cursor-pointer">
                  <Tag className="w-5 h-5" />
                  Categories
                </summary>
                <div className="flex flex-col ml-6 mt-1 space-y-1">
                  {categories.map(category => (
                    <Link
                      key={category}
                      href={`/shop?category=${category === 'All' ? 'All' : category.toLowerCase()}`}
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </details>
              <Link href="/orders" className="flex items-center gap-2">
                <ListCheck className="w-5 h-5" /> Orders
              </Link>
              <Link href="/cart" className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" /> Cart
              </Link>
              <Link href="/about" className="flex items-center gap-2">
                <Info className="w-5 h-5" /> About Us
              </Link>
              <Link href="/contact" className="flex items-center gap-2">
                <Phone className="w-5 h-5" /> Contact
              </Link>
              {isLoggedIn ? (
                <>
                  <Link href="/profile" className="flex items-center gap-2">
                    <UserCircle className="w-5 h-5" /> Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-left hover:text-red-600 transition"
                  >
                    <LogOut className="w-5 h-5" /> Logout
                  </button>
                </>
              ) : (
                <Link href="/login" className="flex items-center gap-2">
                  <User className="w-5 h-5" /> Login
                </Link>
              )}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
