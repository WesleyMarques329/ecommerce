"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/stores/cart-store";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    description?: string;
    price: number;
    imageUrl?: string;
    images?: { path: string }[];
    category?: { id: number; name: string };
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  // ✅ Prioriza imagem do array (upload) > imagem antiga > placeholder
  const imageSrc =
    product.images?.[0]?.path ||
    product.imageUrl ||
    "/placeholder.png";

  return (
    <div className="group border rounded-2xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Imagem */}
      <Link
        href={`/products/${product.id}`}
        className="block relative w-full h-56 overflow-hidden"
      >
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
          onError={(e) => {
            // fallback em caso de erro
            (e.target as HTMLImageElement).src = "/placeholder.png";
          }}
        />
      </Link>

      {/* Conteúdo */}
      <div className="p-4 flex flex-col gap-2">
        <Link href={`/products/${product.id}`}>
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 line-clamp-1">
            {product.name}
          </h3>
        </Link>
        {product.category && (
          <p className="text-xs text-gray-500">{product.category.name}</p>
        )}
        <p className="text-gray-700 font-medium">
          R$ {product.price.toFixed(2)}
        </p>

        {/* Botão Carrinho */}
        <button
          onClick={() =>
            addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              imageUrl: imageSrc,
              quantity: 1,
            })
          }
          className="mt-2 flex items-center justify-center gap-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-all duration-300"
        >
          <ShoppingCart className="w-4 h-4" />
          Adicionar
        </button>
      </div>
    </div>
  );
}
