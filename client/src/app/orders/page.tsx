'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/app/context/CartContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

type Order = {
  id: string;
  name: string;
  address: string;
  email: string;
  items: typeof import('@/app/context/CartContext').CartItem[]; // or just any[]
  total: number;
  date: string;
};

export default function OrderPage() {
  const router = useRouter();
  const { cartItems, clearCart } = useCart();

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderHistory, setOrderHistory] = useState<Order[]>([]);

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);

  // Load order history from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('orderHistory');
    if (stored) {
      setOrderHistory(JSON.parse(stored));
    }
  }, []);

  // Save order history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
  }, [orderHistory]);

  const emailIsValid = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !address.trim() || !email.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!emailIsValid(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      clearCart();
      setOrderSuccess(true);
      toast.success('Order placed successfully!');

      // Create new order object
      const newOrder: Order = {
        id: Date.now().toString(),
        name,
        address,
        email,
        items: cartItems,
        total: totalPrice,
        date: new Date().toLocaleString(),
      };

      // Add new order to history
      setOrderHistory(prev => [newOrder, ...prev]);

      // Reset form fields
      setName('');
      setAddress('');
      setEmail('');

      setTimeout(() => {
        router.push('/');
      }, 2500);
    }, 1500);
  };

  if (cartItems.length === 0 && !orderSuccess && orderHistory.length === 0) {
    return (
      <div className="max-w-3xl mx-auto p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <p>Add some products before placing an order.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-10">
      <h1 className="text-3xl font-bold mb-6">Place Your Order</h1>

      {/* Cart Summary */}
      {cartItems.length > 0 && (
        <div className="mb-6 border rounded-md p-4">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id} className="flex justify-between mb-2">
                <span>{item.name} x {item.quantity || 1}</span>
                <span>${(item.price * (item.quantity || 1)).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t mt-4 pt-4 font-semibold flex justify-between">
            <span>Total:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      )}

      {/* Show success message if order placed */}
      {orderSuccess && (
        <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-md border border-green-300">
          <p>Thank you for your order! You will be redirected shortly.</p>
        </div>
      )}

      {/* Order Form */}
      {cartItems.length > 0 && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block mb-1 font-medium">Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
              disabled={isSubmitting}
              required
            />
          </div>

          <div>
            <label htmlFor="address" className="block mb-1 font-medium">Address</label>
            <textarea
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
              rows={3}
              disabled={isSubmitting}
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
              disabled={isSubmitting}
              required
            />
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Placing Order...' : 'Place Order'}
          </Button>
        </form>
      )}

      {/* Order History */}
      {orderHistory.length > 0 && (
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">Your Order History</h2>
          <div className="space-y-6">
            {orderHistory.map(order => (
              <div key={order.id} className="border rounded-md p-4 bg-gray-50 dark:bg-gray-900">
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <p className="font-semibold">{order.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{order.date}</p>
                  </div>
                  <p className="font-bold">${order.total.toFixed(2)}</p>
                </div>
                <ul className="mb-2">
                  {order.items.map(item => (
                    <li key={item.id} className="flex justify-between text-sm">
                      <span>{item.name} x {item.quantity || 1}</span>
                      <span>${(item.price * (item.quantity || 1)).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm"><strong>Address:</strong> {order.address}</p>
                <p className="text-sm"><strong>Email:</strong> {order.email}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
