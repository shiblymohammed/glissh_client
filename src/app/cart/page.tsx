// In src/app/cart/page.tsx
'use client';

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartPage() {
  // 1. Get the new functions from the useCart hook
  const { cartItems, itemCount, increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const router = useRouter();

  const handleCheckout = () => {
    router.push('/checkout');
  };

  const subtotal = cartItems.reduce((total, item) => {
    return total + parseFloat(item.price) * item.quantity;
  }, 0);

  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Shopping Cart</h1>

        <div className="mt-12">
          {itemCount === 0 ? (
            <p className="text-gray-500">Your cart is empty. <Link href="/" className="text-indigo-600 hover:text-indigo-500">Continue shopping</Link></p>
          ) : (
            <section>
              <ul role="list" className="border-t border-b border-gray-200 divide-y divide-gray-200">
                {cartItems.map((item) => {
                  const imageUrl = item.image 
                    ? `http://127.0.0.1:8000${item.image}` 
                    : 'https://placehold.co/200x200/eee/ccc?text=No+Image';

                  return (
                    <li key={item.id} className="flex py-6">
                      <div className="flex-shrink-0">
                        <img
                          src={imageUrl}
                          alt={item.name}
                          className="w-24 h-24 rounded-md object-center object-cover sm:w-32 sm:h-32"
                        />
                      </div>

                      <div className="ml-4 flex-1 flex flex-col sm:ml-6">
                        <div>
                          <div className="flex justify-between">
                            <h4 className="text-sm">
                              <Link href={`/products/${item.id}`} className="font-medium text-gray-700 hover:text-gray-800">
                                {item.name}
                              </Link>
                            </h4>
                            {/* Display total price for the item line */}
                            <p className="ml-4 text-sm font-medium text-gray-900">${(parseFloat(item.price) * item.quantity).toFixed(2)}</p>
                          </div>
                          <p className="mt-1 text-sm text-gray-500">{item.category.name}</p>
                        </div>

                        <div className="mt-4 flex-1 flex items-end justify-between">
                          {/* --- 2. NEW: Quantity Controller --- */}
                          <div className="flex items-center border border-gray-300 rounded-md">
                            <button onClick={() => decreaseQuantity(item.id)} className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-md">-</button>
                            <span className="px-4 py-1 text-sm text-gray-700">{item.quantity}</span>
                            <button onClick={() => increaseQuantity(item.id)} className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-md">+</button>
                          </div>
                          {/* --- End of New Code --- */}
                          
                          <div className="ml-4">
                            {/* --- 3. Connect Remove Button --- */}
                            <button onClick={() => removeFromCart(item.id)} type="button" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                              <span>Remove</span>
                            </button>
                            {/* --- End of New Code --- */}
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* Order summary */}
          {itemCount > 0 && (
            <section className="mt-10">
              <div className="bg-gray-50 rounded-lg px-4 py-6 sm:p-6 lg:p-8">
                <h2 className="text-lg font-medium text-gray-900">Order summary</h2>
                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600">Subtotal</p>
                    <p className="text-sm font-medium text-gray-900">${subtotal.toFixed(2)}</p>
                  </div>
                </div>
                <div className="mt-6">
                  <button onClick={handleCheckout} type="button" className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none">
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
