import { Product } from '@/types/product';

export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const response = await fetch('http://localhost:5000/api/products', {
      cache: 'no-store',
    });
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    return response.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

