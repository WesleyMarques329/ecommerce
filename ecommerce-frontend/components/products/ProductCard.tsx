'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { useCartStore } from '@/stores/cart-store';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, isLoading } = useCartStore();

  const handleAddToCart = async () => {
    try {
      await addToCart(product, 1);
    } catch (error) {
      console.error('Erro ao adicionar ao carrinho:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <Link href={`/products/${product.id}`}>
        <div className="aspect-w-16 aspect-h-9 bg-gray-200">
          <Image
            src={product.imageUrl || '/placeholder-product.jpg'}
            alt={product.name}
            width={300}
            height={200}
            className="w-full h-48 object-cover"
          />
        </div>
      </Link>
      
      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-lg mb-2 hover:text-blue-600 transition">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-green-600">
            R$ {product.price.toFixed(2)}
          </span>
          
          <button
            onClick={handleAddToCart}
            disabled={isLoading || product.stockQuantity === 0}
            className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
        
        {product.stockQuantity === 0 && (
          <p className="text-red-500 text-sm mt-2">Fora de estoque</p>
        )}
        
        {product.stockQuantity > 0 && product.stockQuantity < 10 && (
          <p className="text-orange-500 text-sm mt-2">
            Apenas {product.stockQuantity} em estoque
          </p>
        )}
      </div>
    </div>
  );
}