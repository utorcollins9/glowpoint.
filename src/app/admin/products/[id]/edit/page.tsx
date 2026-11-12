import { createClient } from "@/lib/supabase-server";
import { notFound } from "next/navigation";
import EditProductForm from "./EditProductForm";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f8f1eb] px-6 py-12 md:px-16">
      <div className="mx-auto max-w-3xl">
        <p className="mb-2 text-sm font-medium text-[#805744]">
          GLOWPOINT ADMINISTRATION
        </p>

        <h1 className="text-3xl font-semibold text-[#493126]">Edit Product</h1>

        <p className="mt-3 text-[#806b60]">
          Update the details for {product.name}.
        </p>

        <EditProductForm product={product} />
      </div>
    </main>
  );
}
