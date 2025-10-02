"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { InputField } from "@/components/ui/InputField";
import { Mail, Lock, User } from "lucide-react";

const registerSchema = z
  .object({
    name: z.string().min(2, "Nome obrigatório"),
    email: z.string().email("Email inválido"),
    password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await api.post("/users", {
        name: data.name,
        email: data.email,
        password: data.password,
        role: "USER",
      });

      toast.success("Conta criada com sucesso!");
      router.push("/auth/login?success=1");
    } catch {
      toast.error("Erro ao registrar. Tente outro email.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white/80 backdrop-blur p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">Criar Conta</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <InputField
            label="Nome"
            name="name"
            type="text"
            icon={<User size={18} />}
            error={errors.name?.message}
            register={register}
          />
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
          <InputField
            label="Confirmar Senha"
            name="confirmPassword"
            type="password"
            icon={<Lock size={18} />}
            error={errors.confirmPassword?.message}
            register={register}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-2 rounded-lg font-medium hover:opacity-90 transition"
          >
            {isSubmitting ? "Registrando..." : "Registrar"}
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Já tem conta?{" "}
          <a href="/auth/login" className="text-indigo-600 hover:underline">
            Entrar
          </a>
        </p>
      </div>
    </div>
  );
}
