'use client';

import { useRouter } from 'next/navigation';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useCart } from '@/app/context/CartContext';

export default function CartAside({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { cartItems } = useCart();
  const router = useRouter();

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = cartItems.length ? 5 : 0;
  const total = subtotal + shipping;

  const handleConfirm = () => {
    onOpenChange(false); // close sheet
    router.push('/orders'); // redirect to order page
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:w-[400px]">
        <SheetHeader>
          <SheetTitle className="text-lg font-semibold">Checkout Summary</SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-4 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-base pt-2 border-t">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <Button
            className="w-full mt-6 bg-black text-white hover:bg-gray-800"
            disabled={cartItems.length === 0}
            onClick={handleConfirm}
          >
            Confirm & Pay
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
