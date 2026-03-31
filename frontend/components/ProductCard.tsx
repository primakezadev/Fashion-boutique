import Image from 'next/image';
import { Product } from '@/types/product';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const addToCart = () => {
    console.log('Add to cart:', product.id);
    // TODO: Integrate with cart context/service
  };

  return (
    <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border">
      <div className="relative h-64 w-full bg-gray-100">
        <Image
          src={product.image || '/images/ppp.png'}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 truncate">{product.name}</h3>
        <p className="text-2xl font-bold text-gray-900 mb-3">${product.price.toFixed(2)}</p>
        {product.description && (
          <p className="text-sm text-gray-600 mb-4 truncate">{product.description}</p>
        )}
        <div className="flex gap-2">
          <button
            onClick={addToCart}
            className="flex-1 bg-black text-white py-2 px-4 rounded hover:bg-gray-800 transition-colors text-sm font-medium"
          >
            Add to Cart
          </button>
          <Link
            href={`/shop/${product.id}`}
            className="p-2 text-gray-500 hover:text-black transition-colors"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

