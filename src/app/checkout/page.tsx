// In src/app/checkout/page.tsx
'use client';

import { useState } from 'react';
import { useCart } from "@/context/CartContext";
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { cartItems, itemCount } = useCart();
  const router = useRouter();

  // State to hold the form data
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prepare the data in the format our Django API expects
    const orderData = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      address: formData.address,
      postal_code: formData.postalCode,
      city: formData.city,
      items: cartItems.map(item => ({
        product: item.id,
        price: item.price,
        quantity: item.quantity,
      })),
    };

    try {
      const res = await fetch('http://127.0.0.1:8000/api/orders/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (!res.ok) {
        throw new Error('Failed to create order');
      }

      // --- THIS IS THE CHANGE ---
      // Instead of an alert, we now redirect to the success page
      router.push('/order-success');
      // --- END OF CHANGE ---

    } catch (error) {
      console.error(error);
      alert('There was an error placing your order. Please try again.');
    }
  };


  const subtotal = cartItems.reduce((total, item) => {
    return total + parseFloat(item.price) * item.quantity;
  }, 0);

  if (itemCount === 0 && typeof window !== 'undefined') {
    router.push('/'); // Redirect to home if cart is empty
    return null;
  }

  return (
    <div className="bg-gray-50">
      <div className="max-w-2xl mx-auto pt-16 pb-24 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <h2 className="sr-only">Checkout</h2>

        <form onSubmit={handleSubmit} className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
          <div>
            <div>
              <h2 className="text-lg font-medium text-gray-900">Contact information</h2>
              <div className="mt-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <div className="mt-1">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border"
                  />
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-gray-200 pt-10">
              <h2 className="text-lg font-medium text-gray-900">Shipping information</h2>
              <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
                    <input type="text" name="firstName" id="firstName" value={formData.firstName} onChange={handleInputChange} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 border" />
                </div>
                <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
                    <input type="text" name="lastName" id="lastName" value={formData.lastName} onChange={handleInputChange} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 border" />
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                    <input type="text" name="address" id="address" value={formData.address} onChange={handleInputChange} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 border" />
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                    <input type="text" name="city" id="city" value={formData.city} onChange={handleInputChange} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 border" />
                </div>
                <div>
                    <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700">Postal Code</label>
                    <input type="text" name="postalCode" id="postalCode" value={formData.postalCode} onChange={handleInputChange} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 border" />
                </div>
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="mt-10 lg:mt-0">
            <h2 className="text-lg font-medium text-gray-900">Order summary</h2>
            <div className="mt-4 bg-white border border-gray-200 rounded-lg shadow-sm">
                <ul role="list" className="divide-y divide-gray-200">
                    {cartItems.map((item) => (
                    <li key={item.id} className="flex py-6 px-4 sm:px-6">
                        <div className="flex-shrink-0">
                            <img src={item.image ? `http://127.0.0.1:8000${item.image}` : 'https://placehold.co/80x80'} alt={item.name} className="w-20 rounded-md" />
                        </div>
                        <div className="ml-6 flex-1 flex flex-col">
                            <div className="flex">
                                <div className="min-w-0 flex-1">
                                    <h4 className="text-sm font-medium text-gray-700">{item.name}</h4>
                                    <p className="mt-1 text-sm text-gray-500">Qty: {item.quantity}</p>
                                </div>
                            </div>
                        </div>
                    </li>
                    ))}
                </ul>
                <dl className="border-t border-gray-200 py-6 px-4 space-y-6 sm:px-6">
                    <div className="flex items-center justify-between">
                        <dt className="text-sm">Subtotal</dt>
                        <dd className="text-sm font-medium text-gray-900">${subtotal.toFixed(2)}</dd>
                    </div>
                    <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                        <dt className="text-base font-medium">Total</dt>
                        <dd className="text-base font-medium text-gray-900">${subtotal.toFixed(2)}</dd>
                    </div>
                </dl>
                <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                    <button
                    type="submit"
                    className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none"
                    >
                    Confirm order
                    </button>
                </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
