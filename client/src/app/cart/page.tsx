'use client';

import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CartAside from '@/components/Checkout';
import { useState } from 'react';
import { useCart } from '@/app/context/CartContext';

export default function CartPage() {
  const [openAside, setOpenAside] = useState(false);
  const { cartItems, removeFromCart } = useCart();

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = cartItems.length ? 5 : 0;
  const total = subtotal + shipping;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center md:text-left">🛒 Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center">Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border rounded-lg p-4 bg-white dark:bg-gray-900 shadow-sm"
              >
                <div>
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-medium">${item.price * item.quantity}</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 mt-2"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 className="w-4 h-4 mr-1" /> Remove
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        <div className="border rounded-lg p-6 bg-gray-50 dark:bg-gray-800 shadow-sm">
          <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Shipping</span>
            <span>${shipping}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-4">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <Button
            className="w-full mt-6 bg-black text-white"
            disabled={!cartItems.length}
            onClick={() => setOpenAside(true)}
          >
            Proceed to Checkout
          </Button>
        </div>
      </div>

      <CartAside open={openAside} onOpenChange={setOpenAside} />
    </div>
  );
}
