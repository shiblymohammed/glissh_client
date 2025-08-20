// In src/app/order-success/page.tsx
'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useCart } from '@/context/CartContext';

export default function OrderSuccessPage() {
  const { clearCart } = useCart();

  // Clear the cart when this page loads
  useEffect(() => {
    clearCart();
  }, [clearCart]); // Include clearCart in dependency array (now stable with useCallback)

  return (
    <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-green-600">Thank You!</h1>
      <p className="mt-4 text-lg text-gray-600">Your order has been placed successfully.</p>
      <p className="mt-2 text-gray-500">We&apos;ve sent a confirmation to your email address.</p>
      <div className="mt-8">
        <Link
          href="/"
          className="text-base font-medium text-indigo-600 hover:text-indigo-500"
        >
          Continue Shopping<span aria-hidden="true"> &rarr;</span>
        </Link>
      </div>
    </div>
  );
}