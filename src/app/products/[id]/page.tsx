// In src/app/products/[id]/page.tsx
'use client';

import { useState, useEffect, use } from 'react';
import { Product } from "@/components/ProductCard";
import { useCart } from '@/context/CartContext';

// This interface defines the shape of the props for this page
interface ProductDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const resolvedParams = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const { addToCart, cartItems } = useCart();

  useEffect(() => {
    // Use the resolved params
    const productId = resolvedParams.id;

    async function getProduct() {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/products/${productId}/`);
        if (!res.ok) {
          throw new Error("Failed to fetch product details");
        }
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    
    if (productId) {
      getProduct();
    }
  }, [resolvedParams.id]); // Use resolvedParams.id in dependency array

  const handleAddToCart = () => {
    if (product && selectedSize) {
      const productWithSize = { ...product, selectedSize };
      const isItemInCart = cartItems.some(item => item.id === product.id && item.selectedSize === selectedSize);

      if (isItemInCart) {
        if (window.confirm(`${product.name} (${selectedSize}) is already in your cart. Do you want to add another one?`)) {
          addToCart(productWithSize, 1);
        }
      } else {
        addToCart(productWithSize, 1);
        alert(`${product.name} (${selectedSize}) has been added to your cart!`);
      }
    } else if (!selectedSize) {
      alert('Please select a size before adding to cart.');
    }
  };

  if (loading) {
    return <div className="text-center p-24">Loading...</div>;
  }

  if (!product) {
    return <div className="text-center p-24">Product not found.</div>;
  }

  const imageUrl = product.image
    ? `http://127.0.0.1:8000${product.image}`
    : 'https://placehold.co/600x800/eee/ccc?text=No+Image';

  return (
    <div className="bg-white">
      <div className="pt-6">
        <div className="mx-auto mt-6 max-w-2xl sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="aspect-w-3 aspect-h-4 hidden overflow-hidden rounded-lg lg:block">
            <img
              src={imageUrl}
              alt={product.name}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="lg:col-span-1 lg:border-r lg:border-gray-200 lg:pr-8">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">{product.name}</h1>
            <p className="text-3xl tracking-tight text-gray-900 mt-4">${product.price}</p>
            
            <div className="mt-6">
              <h3 className="sr-only">Description</h3>
              <div className="space-y-6">
                <p className="text-base text-gray-900">{product.description}</p>
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-900">Size</h3>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {Object.entries(product.available_sizes).map(([size, quantity]) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-3 text-sm font-medium rounded-md border ${
                      selectedSize === size
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-600'
                        : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'
                    } ${quantity === 0 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    disabled={quantity === 0}
                  >
                    {size}
                    {quantity > 0 && quantity < 5 && (
                      <span className="block text-xs text-gray-500">({quantity} left)</span>
                    )}
                  </button>
                ))}
              </div>
              {selectedSize && (
                <p className="mt-2 text-sm text-gray-600">
                  Selected: {selectedSize}
                </p>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`mt-10 flex w-full items-center justify-center rounded-md border border-transparent py-3 px-8 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                selectedSize
                  ? 'bg-indigo-600 hover:bg-indigo-700'
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
            >
              Add to bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
