import { create } from 'zustand';
import { api } from '@/lib/api';
import { Product } from '@/types';

export interface CartItem {
  id: number; // id do item no carrinho
  product: Product;
  quantity: number;
  price: number;
}

interface CartState {
  items: CartItem[];
  total: number;
  isLoading: boolean;

  loadCart: () => Promise<void>;
  addItem: (product: Product, quantity?: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  updateQuantity: (itemId: number, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  total: 0,
  isLoading: false,

  // 🔄 Carrega carrinho do backend
  loadCart: async () => {
    try {
      set({ isLoading: true });
      const response = await api.get('/cart');
      set({
        items: response.data.items || [],
        total: response.data.total || 0,
      });
    } catch (error) {
      console.error('Erro ao carregar carrinho:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  // ➕ Adiciona produto ao carrinho
  addItem: async (product, quantity = 1) => {
    try {
      await api.post('/cart/items', {
        productId: product.id,
        quantity,
      });
      await get().loadCart();
    } catch (error) {
      console.error('Erro ao adicionar item:', error);
    }
  },

  // ❌ Remove item
  removeItem: async (itemId) => {
    try {
      await api.delete(`/cart/items/${itemId}`);
      await get().loadCart();
    } catch (error) {
      console.error('Erro ao remover item:', error);
    }
  },

  // 🔢 Atualiza quantidade
  updateQuantity: async (itemId, quantity) => {
    try {
      await api.patch(`/cart/items/${itemId}`, { quantity });
      await get().loadCart();
    } catch (error) {
      console.error('Erro ao atualizar quantidade:', error);
    }
  },

  // 🗑️ Limpa carrinho
  clearCart: async () => {
    try {
      await api.delete('/cart');
      set({ items: [], total: 0 });
    } catch (error) {
      console.error('Erro ao limpar carrinho:', error);
    }
  },
}));
