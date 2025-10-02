"use client";

import { useState } from "react";
import axios from "axios";
import { useAuthStore } from "@/stores/auth-store";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function CreateProductPage() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stockQuantity: "",
    categoryId: "",
    isFeatured: false,
  });
  const [image, setImage] = useState<File | null>(null);

  const { token } = useAuthStore();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (!token) {
        toast.error("Você precisa estar autenticado!");
        return;
      }

      // 1️⃣ Criar produto (sem imagem ainda)
      const productRes = await axios.post(
        "http://localhost:4000/products",
        {
          name: form.name,
          description: form.description,
          price: parseFloat(form.price),
          stockQuantity: parseInt(form.stockQuantity),
          categoryId: form.categoryId ? parseInt(form.categoryId) : undefined,
          isFeatured: form.isFeatured,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const productId = productRes.data.id;

      // 2️⃣ Upload da imagem se houver
      if (image) {
        const formData = new FormData();
        formData.append("image", image);

        await axios.post(
          `http://localhost:4000/products/${productId}/images`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
      }

      toast.success("Produto criado com sucesso!");
      router.push("/admin/products");
    } catch (error: any) {
      console.error("❌ Erro ao criar produto", error);
      toast.error(error.response?.data?.message || "Erro ao criar produto");
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-12">
      <h1 className="text-2xl font-bold mb-6">Criar Produto</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Nome do produto"
          value={form.name}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <textarea
          name="description"
          placeholder="Descrição"
          value={form.description}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Preço"
          value={form.price}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="number"
          name="stockQuantity"
          placeholder="Quantidade em estoque"
          value={form.stockQuantity}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="number"
          name="categoryId"
          placeholder="Categoria (opcional)"
          value={form.categoryId}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isFeatured"
            checked={form.isFeatured}
            onChange={handleChange}
          />
          Produto em destaque?
        </label>

        {/* Upload de Imagem */}
        <input type="file" accept="image/*" onChange={handleFileChange} />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Criar Produto
        </button>
      </form>
    </div>
  );
}
