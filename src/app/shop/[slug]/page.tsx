import { createClient } from "@/lib/supabase-server";
import AddToCartButton from "@/app/AddToCartButton";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("name, description, image")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: product.description,
    alternates: {
      canonical: `/shop/${slug}`,
    },
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.image ? [product.image] : [],
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error || !product) {
    console.log("Product not found or error:", {
      slug,
      error,
      product,
    });
    notFound();
  }

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image
      ? [
          product.image.startsWith("http")
            ? product.image
            : `${process.env.NEXT_PUBLIC_SITE_URL}${product.image}`,
        ]
      : undefined,
    offers: {
      "@type": "Offer",
      priceCurrency: "NGN",
      price: Number(product.price).toString(),
      availability:
        Number(product.stock) > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/shop/${product.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, "\\u003c"),
        }}
      />

      <main className="min-h-screen bg-[#faf6f2] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/shop"
            className="mb-10 inline-block text-sm text-[#8b7568]  hover:text-[#bd806b]"
          >
            Back to Shop
          </Link>

          <div className="grid items-center gap-12 md:grid-cols-2">
            {/* Product Image*/}
            <div className="relative min-h-[450px] overflow-hidden rounded-3xl bg-[#ead8c9]">
              <Image
                src={product.image || "/products/radiant-serum.png"}
                alt={product.name}
                width={900}
                height={1100}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Product Details */}
            <div className="py-6">
              <p className="text-sm uppercase tracking-[0.25em] text-[#bd80b]">
                {product.category}
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight text-[#30251f] md:text-5xl">
                {product.name}
              </h1>
              <p className="mt-6 text-lg leading-8 text-[#75665d]">
                {product.description}
              </p>
              <p className="mt-8 text-3xl font-semibold text-[#30251f]">
                ₦{Number(product.price).toLocaleString("en-NG")}
              </p>

              {/*Product Benefits */}
              <div className="mt-10">
                <h2 className="text-lg font-semibold text-[#30251f]">
                  Why You'll Love It
                </h2>
                <ul className="mt-4 space-y-3">
                  {product.benefits?.map((benefit: string) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-sm leading-6 text-[#75665d]"
                    >
                      <span className="text-[#bd806b]">⭐</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/*How to use */}
              <div className="mt-8 border-t border-[#eaded5] pt-8 ">
                <h2 className="text-lg font-semibold text-[#30251f]">
                  How to Use
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#75665d]">
                  {product.how_to_use || "Usage instructions coming soon."}
                </p>
              </div>

              <AddToCartButton
                product={{
                  id: String(product.id),
                  name: product.name,
                  price: String(product.price),
                  image: product.image,
                }}
              />
              <Link
                href="/cart"
                className="mt-4 inline-block text-sm text-[#8b7568] underline"
              >
                View Cart
              </Link>

              <div className="mt-10">
                <a
                  href={`https://wa.me/2348149925112?text=${encodeURIComponent(`Hello Glowpoint, I would like to order ${product.name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#30251f] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#bd806b] md:w-auto"
                >
                  Order via WhatsApp
                </a>
              </div>
              <p className="mt-6 text-sm text-[#a58c7b]">
                Thank you for choosing Glowpoint.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
