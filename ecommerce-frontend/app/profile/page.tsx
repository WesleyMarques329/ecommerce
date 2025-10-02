'use client';

import { useAuthStore } from '@/stores/auth-store';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

interface Order {
  id: number;
  total: number;
  createdAt: string;
}

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated) {
      api.get('/orders')
        .then((res) => setOrders(res.data))
        .catch((err) => console.error('Erro ao carregar pedidos:', err))
        .finally(() => setLoading(false));
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600 text-lg">Você precisa estar logado para acessar esta página.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Perfil</h1>

      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Informações do Usuário</h2>
        <p><strong>Nome:</strong> {user?.name ?? user?.name}</p>
        <p><strong>Email:</strong> {user?.email ?? 'Não informado'}</p>
        <p><strong>Role:</strong> {user?.role}</p>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Meus Pedidos</h2>
        {loading ? (
          <p>Carregando pedidos...</p>
        ) : orders.length === 0 ? (
          <p className="text-gray-500">Você ainda não tem pedidos.</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {orders.map((order) => (
              <li key={order.id} className="py-3">
                <p><strong>ID:</strong> {order.id}</p>
                <p><strong>Total:</strong> R$ {order.total.toFixed(2)}</p>
                <p><strong>Data:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
