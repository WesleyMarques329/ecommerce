'use client';

import { useEffect } from 'react';
import { useCartStore } from '@/stores/cart-store';
import { Trash2, Plus, Minus } from 'lucide-react';

export default function CartPage() {
  const { items, total, isLoading, loadCart, removeItem, updateQuantity, clearCart } =
    useCartStore();

  useEffect(() => {
    loadCart(); // 🔄 sincroniza carrinho do backend ao abrir a página
  }, [loadCart]);

  if (isLoading) {
    return <p className="text-center py-10">Carregando carrinho...</p>;
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold mb-4">Seu carrinho está vazio</h2>
        <p className="text-gray-600">Adicione alguns produtos para continuar.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8">Carrinho</h1>

      <div className="space-y-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white p-4 rounded-lg shadow"
          >
            {/* Info do produto */}
            <div>
              <h2 className="font-semibold text-lg">{item.product.name}</h2>
              <p className="text-gray-600">R$ {item.price.toFixed(2)}</p>
            </div>

            {/* Controles */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
                className="p-2 border rounded hover:bg-gray-100 disabled:opacity-50"
              >
                <Minus className="h-4 w-4" />
              </button>

              <span className="font-medium">{item.quantity}</span>

              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="p-2 border rounded hover:bg-gray-100"
              >
                <Plus className="h-4 w-4" />
              </button>

              <button
                onClick={() => removeItem(item.id)}
                className="p-2 text-red-500 hover:bg-red-100 rounded"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Resumo */}
      <div className="mt-10 bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-6">
          <span className="text-xl font-semibold">Total:</span>
          <span className="text-2xl font-bold text-green-600">
            R$ {total.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between gap-4">
          <button
            onClick={clearCart}
            className="flex-1 border border-red-500 text-red-500 py-3 rounded-lg hover:bg-red-50 transition"
          >
            Limpar carrinho
          </button>

          <button
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Finalizar compra
          </button>
        </div>
      </div>
    </div>
  );
}
