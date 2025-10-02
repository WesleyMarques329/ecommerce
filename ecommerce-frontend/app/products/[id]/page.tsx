"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category?: { id: number; name: string };
}

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`http://localhost:4000/products/${params.id}`);
      const data = await res.json();
      setProduct(data);
      setRelated(data.related || []);
    };
    if (params?.id) {
      fetchProduct();
    }
  }, [params?.id]);

  if (!product) {
    return <p className="p-6 text-gray-600">Carregando produto...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Produto principal */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="w-full h-80 relative">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover rounded-lg shadow-md"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-lg">
              <span className="text-gray-500">Sem imagem</span>
            </div>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-6">{product.description}</p>
          <p className="text-2xl font-semibold text-blue-600 mb-6">
            R$ {product.price.toFixed(2)}
          </p>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Adicionar ao Carrinho
          </button>
        </div>
      </div>

      {/* Relacionados */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-semibold mb-6">Produtos relacionados</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/products/${r.id}`}
                className="group border rounded-lg p-4 hover:shadow-md transition bg-white"
              >
                <div className="w-full h-40 relative mb-4">
                  {r.imageUrl ? (
                    <Image
                      src={r.imageUrl}
                      alt={r.name}
                      fill
                      className="object-cover rounded-md"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-md">
                      <span className="text-gray-500 text-sm">Sem imagem</span>
                    </div>
                  )}
                </div>
                <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition">
                  {r.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  R$ {r.price.toFixed(2)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
