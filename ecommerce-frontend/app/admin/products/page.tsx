"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import Pagination from "@/components/ui/Pagination";
import { useCartStore } from "@/stores/cart-store";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
};

type PaginationInfo = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const limit = 9;

  const { addItem } = useCartStore(); // carrinho (opcional no admin)

  const fetchProducts = async (page: number) => {
    try {
      setLoading(true);
      setErrorMessage(null);

      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const res = await axios.get(
        `http://localhost:4000/products?page=${page}&limit=${limit}`,
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );

      setProducts(res.data.products);
      setPagination(res.data.pagination);
    } catch (error: any) {
      console.error("Erro ao carregar produtos:", error.response || error);
      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Erro desconhecido ao carregar produtos"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Gerenciar Produtos</h1>

      {loading ? (
        <p className="text-gray-500">Carregando...</p>
      ) : errorMessage ? (
        <p className="text-red-600 font-semibold">{errorMessage}</p>
      ) : (
        <>
          {/* Grid de produtos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="border rounded-xl shadow-sm p-4 hover:shadow-md transition flex flex-col"
              >
                <img
                  src={product.imageUrl || "https://via.placeholder.com/300"}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h2 className="font-semibold text-lg">{product.name}</h2>
                <p className="text-gray-600 text-sm line-clamp-2">
                  {product.description}
                </p>
                <p className="text-blue-600 font-bold mt-2">
                  R$ {product.price.toFixed(2)}
                </p>

                <div className="mt-auto flex gap-2 pt-4">
                  {/* Ver detalhes */}
                  <Link
                    href={`/products/${product.id}`}
                    className="flex-1 text-center py-2 border rounded-md text-gray-700 hover:bg-gray-100 transition"
                  >
                    Ver Detalhes
                  </Link>

                  {/* Adicionar ao carrinho (opcional no admin) */}
                  <button
                    onClick={() =>
                      addItem({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        quantity: 1,
                      })
                    }
                    className="flex-1 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                  >
                    Adicionar
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Paginação */}
          {pagination && (
            <div className="mt-8 flex justify-center">
              <Pagination
                currentPage={pagination.page}
                totalPages={pagination.totalPages}
                onPageChange={setPage}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
