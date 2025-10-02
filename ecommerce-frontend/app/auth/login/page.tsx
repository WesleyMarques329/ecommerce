"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@/lib/api";
import { useAuthStore } from "@/stores/auth-store";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { InputField } from "@/components/ui/InputField";
import { Mail, Lock } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(3, "Senha obrigatória"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { login } = useAuthStore();
  const router = useRouter();
  const searchParams = useSearchParams();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await api.post("/auth/login", data);
      const { access_token, user } = response.data;

      login(access_token, user);
      toast.success(`Bem-vindo, ${user.name || user.email}!`);
      router.push("/");
    } catch {
      toast.error("Email ou senha incorretos.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
      <div className="bg-white/80 backdrop-blur p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">Entrar</h2>

        {searchParams.get("success") && (
          <p className="text-green-600 text-sm text-center mb-4">
            Conta criada com sucesso! Faça login abaixo.
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <InputField
            label="Email"
            name="email"
            type="email"
            icon={<Mail size={18} />}
            error={errors.email?.message}
            register={register}
          />
          <InputField
            label="Senha"
            name="password"
            type="password"
            icon={<Lock size={18} />}
            error={errors.password?.message}
            register={register}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-lg font-medium hover:opacity-90 transition"
          >
            {isSubmitting ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Não tem conta?{" "}
          <a href="/auth/register" className="text-indigo-600 hover:underline">
            Registrar-se
          </a>
        </p>
      </div>
    </div>
  );
}
