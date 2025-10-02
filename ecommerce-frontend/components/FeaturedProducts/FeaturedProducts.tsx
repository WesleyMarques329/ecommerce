"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard/ProductCard";

interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  images?: { path: string }[];
  category?: { id: number; name: string };
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await fetch("http://localhost:4000/products/featured");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Erro ao buscar produtos em destaque:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Produtos em <span className="text-blue-600">Destaque</span>
          </h2>
          <p className="mt-3 text-gray-500">
            Confira os itens mais populares da nossa loja
          </p>
        </div>

        {/* Loading */}
        {loading && <p className="text-center text-gray-500">Carregando...</p>}

        {/* Grid de produtos */}
        {!loading && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Caso não haja produtos */}
        {!loading && products.length === 0 && (
          <p className="text-center text-gray-500">
            Nenhum produto em destaque encontrado.
          </p>
        )}
      </div>
    </section>
  );
}
