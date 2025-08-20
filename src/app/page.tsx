// In src/app/page.tsx

import ProductCard, { Product } from "@/components/ProductCard";

async function getProducts(): Promise<Product[]> {
  try {
    // Fetch data from your Django API endpoint
    const res = await fetch('http://127.0.0.1:8000/api/products/', { 
      cache: 'no-store' // Ensures fresh data on every request
    });

    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error('Failed to fetch data');
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching products:", error);
    return []; // Return an empty array on error
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="bg-white">
      <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">Our Latest Products</h2>

        {products.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="mt-6 text-gray-500">No products found. Try adding some in the Django admin!</p>
        )}
      </div>
    </div>
  );
}