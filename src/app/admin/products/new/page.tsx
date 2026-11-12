"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";

export default function NewProductPage() {
  const router = useRouter();
  const supabase = createClient();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [label, setLabel] = useState("");
  const [benefits, setBenefits] = useState("");
  const [howToUse, setHowToUse] = useState("");
  const [stock, setStock] = useState("10");
  const [isActive, setIsActive] = useState(true);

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
      const slug = name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      // Upload the image first
      const imageUrl = await handleImageUpload();

      // Save product details in Supabase
      const { error } = await supabase.from("products").insert({
        name,
        slug,
        description,
        price: Number(price),
        category,
        image: imageUrl,
        label,
        benefits: benefits
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        how_to_use: howToUse,
        stock: Number(stock),
        is_active: isActive,
      });

      if (error) {
        throw error;
      }

      setMessage("Product added successfully!");

      setTimeout(() => {
        router.push("/admin/products");
        router.refresh();
      }, 1500);
    } catch (error) {
      console.error("Product creation error:", error);

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while adding the product.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f3eee8] p-6 md:p-10">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/admin/products"
          className="text-sm text-gray-600 hover:text-black"
        >
          ← Back to Products
        </Link>

        <h1 className="mt-6 text-3xl font-semibold text-gray-900">
          Add New Product
        </h1>

        <p className="mt-2 text-gray-500">
          Add a product to your Glowpoint catalogue.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 border border-[#e5d8ce] rounded-2xl bg-white p-6 shadow-sm"
        >
          <div>
            <label className="mb-2 text-gray-900 block text-sm font-medium">
              Product Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#8b5e4b] focus:ring-2 focus:ring-[#8b5e4b]/20"
              placeholder="e.g. Radiant Skin Serum"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-gray-900 text-sm font-medium">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#8b5e4b] focus:ring-2 focus:ring-[#8b5e4b]/20"
              rows={3}
              placeholder="Describe the product..."
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-gray-900 text-sm font-medium">
                Price (₦)
              </label>
              <input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#8b5e4b] focus:ring-2 focus:ring-[#8b5e4b]/20"
                placeholder="12000"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-gray-900 text-sm font-medium">
                Category
              </label>
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#8b5e4b] focus:ring-2 focus:ring-[#8b5e4b]/20"
                placeholder="FACE CARE"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-gray-900 text-sm font-medium">
              Product Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setImageFile(file);
                  setImage("");
                }
              }}
              className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900 outline-none focus:border-[#8b5e4b]"
            />

            {imageFile && (
              <div className="mt-4">
                <p className="mb-2 text-sm text-gray-600">Image preview:</p>
                <img
                  src={URL.createObjectURL(imageFile)}
                  alt="Product preview"
                  className="h-40 w-40 rounded-lg object-cover"
                />
                <p className="mt-2 text-xs text-gray-500">
                  Selected: {imageFile.name}
                </p>
              </div>
            )}

            <p className="mt-2 text-xs text-gray-500">
              Upload a product image. Maximum file size: 5MB.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-gray-900 text-sm font-medium">
              Product Label
            </label>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#8b5e4b] focus:ring-2 focus:ring-[#8b5e4b]/20"
              placeholder="MOST LOVED"
            />
          </div>

          <div>
            <label className="mb-2 block text-gray-900 text-sm font-medium">
              Benefits
            </label>
            <textarea
              value={benefits}
              onChange={(e) => setBenefits(e.target.value)}
              className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#8b5e4b] focus:ring-2 focus:ring-[#8b5e4b]/20"
              rows={4}
              placeholder={"Enter one benefit per line"}
            />
          </div>

          <div>
            <label className="mb-2 block text-gray-900 text-sm font-medium">
              How to Use
            </label>
            <textarea
              value={howToUse}
              onChange={(e) => setHowToUse(e.target.value)}
              className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#8b5e4b] focus:ring-2 focus:ring-[#8b5e4b]/20"
              rows={3}
              placeholder="Explain how customers should use this product..."
            />
          </div>

          <div>
            <label className="mb-2 text-gray-900 block text-sm font-medium">
              Stock Quantity
            </label>
            <input
              type="number"
              min="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full rounded-lg border border-[#c9b8aa] bg-white p-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#8b5e4b] focus:ring-2 focus:ring-[#8b5e4b]/20"
              required
            />
          </div>

          <label className="flex text-gray-900 items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
            Make this product visible in the shop
          </label>

          {message && (
            <p
              className={`text-sm font-medium ${message.includes("successfully") ? "text-green-600" : "text-red-600"}`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#8b5e4b] px-6 py-3 font-medium text-white hover:bg-[#704936] disabled:opacity-50"
          >
            {loading ? "Saving Product..." : "Save Product"}
          </button>
        </form>
      </div>
    </main>
  );
}
