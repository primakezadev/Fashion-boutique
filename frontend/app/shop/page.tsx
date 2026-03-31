import { fetchProducts } from '@/services/shop';
import ProductCard from '@/components/ProductCard';
import Navbar from '@/components/Navbar';
import Image from 'next/image';
import { Product } from '@/types/product';

export const metadata = {
  title: 'Shop - All Products | Fashion Boutique',
};

export default async function ShopPage() {
  let products: Product[] = [];
  let error: string | null = null;

  try {
    products = await fetchProducts();
  } catch (err) {
    error = 'Failed to load products. Please try again later.';
    console.error(err);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Shop Hero */}
      <section className="relative bg-gradient-to-r from-black to-gray-900 text-white px-6 py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Discover All Products
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-200">
            Explore our latest collection of elegant fashion items designed for every style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300">
              Shop Women
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300">
              Shop Men
            </button>
          </div>
        </div>
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/fafa.png"
            alt=""
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* Products Grid */}
      <section className="px-6 py-16 md:px-12 lg:px-24">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              All Products ({products.length})
            </h2>
            <select className="border border-gray-300 rounded-lg px-4 py-2">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>

          {error ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500 mb-4">{error}</p>
              <a href="/shop" className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition inline-block text-center">
                Retry
              </a>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500">No products available.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

