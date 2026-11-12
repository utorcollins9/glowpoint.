"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase-browser";
import Image from "next/image";
import AddToCartButton from "../AddToCartButton";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  is_active: boolean;
};

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeCategory, setActiveCategory] = useState("ALL");
  const [searchTerm, setSearchTeam] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (error) {
        setError("We couldn't load our products. Please try again.");
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    }
    fetchProducts();
  }, []);

  const categories = ["ALL", "FACE CARE", "MOISTURIZER", "CLEANSER"];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "ALL" || product.category === activeCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#faf6f1]">
      {/* Shop Hero */}
      <section className="px-6 py-20 text-center">
        <p className="mb-4 text-sm tracking-[0.3em] text-[#bd806b]">
          THE GLOWPOINT COLLECTION
        </p>
        <h1 className="text-5xl font-semibold text-[#30251f]">
          Find Your Glow.
        </h1>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-[#75665d]">
          Thoughtfully selected skincare essentials to make every day a little
          more radiant.
        </p>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-10 flex items-center justify-between">
          <p className="text-sm tracking-widest text-[#bd806b]">
            OUR COLLECTION
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[#30251f]">
            All Products
          </h2>
        </div>
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search for a skincare product..."
            value={searchTerm}
            onChange={(e) => setSearchTeam(e.target.value)}
            className="w-full rounded-full border border-[#eaded5] bg-white px-6 py-4 text-sm text-[#30251f] outline-none transition focus:border-[#bd806b]"
          />
        </div>
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-6 py-3 text-sm transition-all duration-300 ${activeCategory === category ? "bg-[#30251f] text-white" : "border border-[#eaded5] bg-white text-[#75665d] hover:border-[#bd806b] hover:text-[#bd806b]"}`}
            >
              {category}
            </button>
          ))}
        </div>

        {loading && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="h-72 bg-[#eaded5]" />

                <div className="space-y-4 p-6">
                  <div className="h-3 w-24 rounded-full bg-[#eaded5]" />
                  <div className="h-6 w-3/4 rounded-full bg-[#eaded5]" />
                  <div className="h-3 w-full rounded-full bg-[#eaded5]" />
                  <div className="h-3 w-2/3 rounded-full bg-[#eaded5]" />
                  <div className="h-10 w-full rounded-full bg-[#eaded5]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && <p className="py-10 text-center text-red-600">{error}</p>}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="py-10 text-center text-[#75665d]">No products found.</p>
        )}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <div
              key={product.name}
              className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              {/*Product Image */}
              <div className="relative h-72 overflow-hiddden bg-[#ead8c9]">
                <Image
                  src={product.image || "/glowpoint-hero.png"}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-500 hover:scale-105"
                />
              </div>

              <div className="p-6">
                <p className="text-xs tracking-widest text-[#bd806b]">
                  {product.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[#30251f]">
                  <Link
                    href={`/shop/${product.slug}`}
                    className="transition hover:text-[#bd806b]"
                  >
                    {product.name}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#75665d]">
                  {product.description}
                </p>

                <div className="mt-6 flex items-center justify-between">
                  <span className="font-semibold text-[#30251f]">
                    {new Intl.NumberFormat("en-NG", {
                      style: "currency",
                      currency: "NGN",
                      maximumFractionDigits: 0,
                    }).format(product.price)}
                  </span>
                  <Link
                    href={`https://wa.me/2348149925112?text=${encodeURIComponent(`Hello Glowpoint! I would like to order ${product.name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#30251f] px-5 py-3 text-sm text-white transition hover:bg-[#bd806b]"
                  >
                    Order now
                  </Link>
                </div>
                <div className="mt-4">
                  <AddToCartButton
                    product={{
                      id: product.id,
                      name: product.name,
                      price: String(product.price),
                      image: product.image,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Back Home */}
      <div className="pb-16 text-center">
        <Link
          href="/"
          className="border-b border-[#bd806b] pb-2 text-sm tracking-widest text-[#30251f] hover:text-[#bd806b]"
        >
          BACK TO GLOWPOINT
        </Link>
      </div>
    </main>
  );
}
