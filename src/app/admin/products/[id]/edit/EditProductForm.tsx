"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string | null;
  image: string | null;
  stock: number | null;
  is_active: boolean;
};

export default function EditProductForm({ product }: { product: Product }) {
  const supabase = createClient();
  const router = useRouter();

  const [name, setName] = useState(product.name);
  const [description, setDescription] = useState(product.description || "");
  const [price, setPrice] = useState(String(product.price));
  const [category, setCategory] = useState(product.category || "");
  const [image, setImage] = useState(product.image || "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState(product.image || "");
  const [stock, setStock] = useState(String(product.stock ?? 0));
  const [isActive, setIsActive] = useState(product.is_active);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleImageUpload = async () => {
    if (!imageFile) return image;

    if (!imageFile.type.startsWith("image/")) {
      throw new Error("Please select a valid image.");
    }

    if (imageFile.size > 5 * 1024 * 1024) {
      throw new Error("Image must be smaller than 5MB.");
    }

    const fileExtension = imageFile.name.split(".").pop();
    const filePath = `${crypto.randomUUID()}.${fileExtension}`;

    const { error } = await supabase.storage
      .from("product-images")
      .upload(filePath, imageFile, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) throw error;

    const { data } = supabase.storage
      .from("product-images")
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const imageUrl = await handleImageUpload();

      const { error } = await supabase
        .from("products")
        .update({
          name,
          description,
          price: Number(price),
          category,
          image: imageUrl,
          stock: Number(stock),
          is_active: isActive,
        })
        .eq("id", product.id);

      if (error) {
        throw error;
      }

      setMessage("Product updated successfully!");

      setTimeout(() => {
        router.push("/admin/products");
        router.refresh();
      }, 1500);
    } catch (error) {
      console.error("Product update error:", error);

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while updating the product.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 space-y-6 rounded-2xl border border-[#e5d8ce] bg-white p-6 shadow-md"
    >
      <div>
        <label className="mb-2 block text-sm font-medium text-[#493126]">
          Product Name
        </label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-[#493126]">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900"
          rows={4}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-[#493126]">
          Price (₦)
        </label>
        <input
          required
          type="number"
          min="0"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-[#493126]">
          Category
        </label>
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-[#493126]">
          Product Image
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];

            if (file) {
              setImageFile(file);
              setPreviewUrl(URL.createObjectURL(file));
            }
          }}
          className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900"
        />

        {previewUrl && (
          <div className="mt-4">
            <p className="mb-2 text-sm text-gray-600">Image Preview:</p>

            <img
              src={previewUrl}
              alt="Product preview"
              className="h-40 w-40 rounded-lg object-cover"
            />
          </div>
        )}

        <p className="mt-2 text-xs text-gray-500">
          Select a new image to replace the existing one. Maximum size: 5MB.
        </p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-[#493126]">
          Stock Quantity
        </label>
        <input
          required
          type="number"
          min="0"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900"
        />
      </div>

      <label className="flex items-center gap-3 text-sm font-medium text-[#493126]">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="h-4 w-4"
        />
        Product is active and visible
      </label>

      {message && (
        <p
          className={`text-sm font-medium ${
            message.includes("successfully") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-[#805744] px-6 py-3 font-medium text-white transition hover:bg-[#493126] disabled:opacity-50"
      >
        {loading ? "Saving Changes..." : "Update Product"}
      </button>
    </form>
  );
}
