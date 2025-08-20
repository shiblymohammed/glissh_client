// In src/components/Navbar.tsx
'use client'; // <-- Add this line

import Link from 'next/link';
import { useCart } from '@/context/CartContext'; // Import the useCart hook

const Navbar = () => {
  const { itemCount } = useCart(); // Get the live item count

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-gray-800">
              Glissh
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/products" className="text-gray-600 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                All Products
              </Link>
              <Link href="/categories/dresses" className="text-gray-600 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                Dresses
              </Link>
              <Link href="/cart" className="text-gray-600 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                {/* Display the item count */}
                Cart ({itemCount})
              </Link>
              <Link href="/account" className="text-gray-600 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;