"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  ShoppingCart,
  User,
  LogOut,
  Bell,
  Menu,
  X,
  Search,
  ChevronDown,
} from "lucide-react";

import { useAuthStore } from "@/stores/auth-store";
import { useCartStore } from "@/stores/cart-store";
import { useNotificationStore } from "@/stores/notification-store";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { items } = useCartStore();
  const { unreadCount, notifications, markAsRead, clearNotifications } =
    useNotificationStore();

  const pathname = usePathname();
  const router = useRouter();

  const cartItemsCount = items.reduce((t, i) => t + i.quantity, 0);

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // sidebar mobile
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
  };

  // 🔎 Search
  const [searchTerm, setSearchTerm] = useState("");
  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm("");
      setMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-lg shadow-sm h-16"
          : "bg-white/70 backdrop-blur-md h-20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-gray-900"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">E</span>
          </div>
          E-commerce
        </Link>

        {/* Nav + Search (desktop) */}
        <nav className="hidden lg:flex items-center gap-8 flex-1 justify-center">
          <Link
            href="/products"
            className={`relative px-1 py-2 font-medium transition-colors ${
              pathname.startsWith("/products")
                ? "text-blue-600 font-semibold"
                : "text-gray-600 hover:text-blue-600"
            }`}
          >
            Produtos
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar produtos..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
            </div>
          </form>
        </nav>

        {/* Ações (desktop) */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Notificações */}
          <div className="relative group">
            <button className="relative p-2 rounded-lg hover:bg-gray-100 transition">
              <Bell className="h-5 w-5 text-gray-600" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center font-medium">
                  {unreadCount}
                </span>
              )}
            </button>
            {/* Dropdown */}
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="p-3 border-b border-gray-100 flex justify-between items-center">
                <span className="font-medium text-gray-900">Notificações</span>
                {notifications.length > 0 && (
                  <button
                    onClick={clearNotifications}
                    className="text-xs text-blue-600 hover:underline"
                  >
                    Limpar
                  </button>
                )}
              </div>
              <div className="max-h-60 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="p-4 text-sm text-gray-500 text-center">
                    Sem notificações
                  </p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markAsRead(n.id)}
                      className={`px-4 py-2 text-sm cursor-pointer hover:bg-gray-50 ${
                        !n.read ? "font-semibold text-gray-900" : "text-gray-600"
                      }`}
                    >
                      {n.message}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Carrinho */}
          <Link
            href="/cart"
            className="relative p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <ShoppingCart className="h-5 w-5 text-gray-600" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center font-medium">
                {cartItemsCount}
              </span>
            )}
          </Link>

          {/* Auth */}
          {isAuthenticated ? (
            <div className="relative group">
              <button className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 transition">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-medium">
                  {user?.name?.[0]?.toUpperCase() || <User className="h-4 w-4" />}
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link
                  href="/profile"
                  className="block px-4 py-2 text-sm hover:bg-gray-50 text-gray-700"
                >
                  Perfil
                </Link>
                <Link
                  href="/orders"
                  className="block px-4 py-2 text-sm hover:bg-gray-50 text-gray-700"
                >
                  Meus Pedidos
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-red-600"
                >
                  <LogOut className="inline h-4 w-4 mr-1" /> Sair
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/auth/login" className="text-gray-600 hover:text-blue-600">
                Login
              </Link>
              <Link
                href="/auth/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Cadastrar
              </Link>
            </div>
          )}
        </div>

        {/* Botão mobile */}
        <button
          onClick={() => setMenuOpen(true)}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition"
        >
          <Menu className="h-6 w-6 text-gray-700" />
        </button>
      </div>

      {/* Sidebar Mobile */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-black/50 backdrop-blur-sm">
          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg p-6 flex flex-col gap-6 transform translate-x-0 transition-transform duration-300">
            {/* Header */}
            <div className="flex justify-between items-center border-b pb-4">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-bold text-blue-600"
              >
                E-commerce
              </Link>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X className="h-6 w-6 text-gray-600" />
              </button>
            </div>

            {/* Search */}
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar produtos..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
            </form>

            {/* Links */}
            <nav className="flex flex-col gap-3">
              <Link
                href="/products"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700"
              >
                Produtos
              </Link>
              <Link
                href="/cart"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700"
              >
                <ShoppingCart className="h-5 w-5" />
                Carrinho
              </Link>
            </nav>

            {/* Auth mobile */}
            <div className="mt-auto border-t pt-4">
              {isAuthenticated ? (
                <>
                  <p className="font-medium text-gray-900">{user?.name}</p>
                  <p className="text-sm text-gray-500 truncate">{user?.email}</p>
                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="block px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 mt-2"
                  >
                    Perfil
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg mt-2"
                  >
                    <LogOut className="h-4 w-4" /> Sair
                  </button>
                </>
              ) : (
                <div className="space-y-2">
                  <Link
                    href="/auth/login"
                    onClick={() => setMenuOpen(false)}
                    className="block px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700"
                  >
                    Login
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={() => setMenuOpen(false)}
                    className="block px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Cadastrar
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
