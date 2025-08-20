// In src/components/ProductCard.tsx

'use client'; // <-- ADD THIS LINE

import Link from 'next/link';

// Define the structure of a Product
export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string | null;
  category: {
    name: string;
  };
  xs_quantity: number;
  s_quantity: number;
  m_quantity: number;
  l_quantity: number;
  xl_quantity: number;
  xxl_quantity: number;
  xxxl_quantity: number;
  available_sizes: { [key: string]: number };
  total_stock: number;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  // Use a placeholder if the image is null or missing
  const imageUrl = product.image
    ? `http://12.0.0.1:8000${product.image}`
    : 'https://placehold.co/600x400/eee/ccc?text=No+Image';

  return (
    <Link href={`/products/${product.id}`} className="group">
      <div className="w-full aspect-w-1 aspect-h-1 bg-gray-200 rounded-lg overflow-hidden xl:aspect-w-7 xl:aspect-h-8">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-center object-cover group-hover:opacity-75"
          onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/eee/ccc?text=No+Image'; }}
        />
      </div>
      <h3 className="mt-4 text-sm text-gray-700">{product.name}</h3>
      <p className="mt-1 text-lg font-medium text-gray-900">${product.price}</p>
    </Link>
  );
};

export default ProductCard;