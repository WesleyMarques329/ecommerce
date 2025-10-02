"use client";

import { useAuthStore } from "@/stores/auth-store";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, restore } = useAuthStore();
  const router = useRouter();

  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    restore(); // restaura token/user do localStorage
    setAuthChecked(true);
  }, [restore]);

  useEffect(() => {
    if (authChecked) {
      if (!isAuthenticated || user?.role !== "ADMIN") {
        router.push("/"); // só redireciona depois de checar
      }
    }
  }, [authChecked, isAuthenticated, user, router]);

  if (!authChecked) {
    return <p className="p-8">Verificando credenciais...</p>;
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6 space-y-6">
        <h2 className="text-2xl font-bold">Admin</h2>
        <nav className="flex flex-col gap-3">
          <Link href="/admin/products" className="hover:text-blue-400">
            Produtos
          </Link>
          <Link href="/admin/orders" className="hover:text-blue-400">
            Pedidos
          </Link>
        </nav>
      </aside>

      {/* Conteúdo */}
      <main className="flex-1 bg-gray-50 p-8">{children}</main>
    </div>
  );
}
