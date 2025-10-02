"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams(); // pega o id da URL
  const { id } = params;

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stockQuantity: "",
    categoryId: "",
    imageUrl: "",
    isFeatured: false,
  });

  const [loading, setLoading] = useState(false);

  // Buscar dados do produto
  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:3000/products/${id}`);
        if (!res.ok) throw new Error("Erro ao buscar produto");
        const data = await res.json();

        setForm({
          name: data.name,
          description: data.description,
          price: data.price.toString(),
          stockQuantity: data.stockQuantity.toString(),
          categoryId: data.categoryId?.toString() || "",
          imageUrl: data.imageUrl || "",
          isFeatured: data.isFeatured || false,
        });
      } catch (error) {
        console.error(error);
        alert("Erro ao carregar produto");
      }
    };

    fetchProduct();
  }, [id]);

    // Controle de inputs
    const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
    const { name, value, type } = e.currentTarget;
    setForm({
        ...form,
        [name]: type === "checkbox" ? (e.currentTarget as HTMLInputElement).checked : value,
    });
    };

  // Salvar alterações
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`http://localhost:3000/products/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`, // JWT se tiver
        },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          price: parseFloat(form.price),
          stockQuantity: parseInt(form.stockQuantity, 10),
          categoryId: form.categoryId ? parseInt(form.categoryId, 10) : undefined,
          imageUrl: form.imageUrl || undefined,
          isFeatured: form.isFeatured,
        }),
      });

      if (!res.ok) throw new Error("Erro ao atualizar produto");

      router.push("/admin/products");
    } catch (error) {
      console.error(error);
      alert("Erro ao atualizar produto");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-6">Editar Produto</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block font-medium mb-1">Nome</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Descrição</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-lg"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1">Preço</label>
            <input
              type="number"
              step="0.01"
              name="price"
              value={form.price}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Estoque</label>
            <input
              type="number"
              name="stockQuantity"
              value={form.stockQuantity}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded-lg"
              required
            />
          </div>
        </div>

        <div>
          <label className="block font-medium mb-1">Categoria (ID)</label>
          <input
            type="number"
            name="categoryId"
            value={form.categoryId}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Imagem (URL)</label>
          <input
            type="text"
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-lg"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isFeatured"
            checked={form.isFeatured}
            onChange={handleChange}
          />
          <label>Produto em destaque</label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Salvando..." : "Salvar Alterações"}
        </button>
      </form>
    </div>
  );
}
