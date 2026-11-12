import { createClient } from "@/lib/supabase-server";
import Link from "next/link";
import DeleteProductButton from "./DeleteProductButton";

export default async function ProductsPage() {
  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select("id, name, category, price, stock, is_active")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <main className="min-h-screen bg-[#f8f1eb] p-8">
        <h1 className="text-2xl font-semibold text-[#493126]">Products</h1>
        <p className="mt-4 text-red-600">
          Could not load products: {error.message}
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f1eb] px-6 py-12 md:px-16">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-sm font-medium text-[#805744]">
          GLOWPOINT ADMINISTRATION
        </p>

        <h1 className="mb-3 text-3xl font-semibold text-[#493126]">Products</h1>

        <p className="mb-8 text-[#806b60]">
          Manage your Glowpoint product catalogue.
        </p>
        <div className="mb-6 flex justify-end">
          <Link
            href="/admin/products/new"
            className="rounded-lg bg-[#805744] px-6 py-3 font-medium text-white transition hover:bg-[#493126]"
          >
            + Add Product
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {products && products.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#f8f1eb] text-[#493126]">
                  <tr>
                    <th className="p-4">Product</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Stock </th>
                    <th className="p-4">Stock Status</th>
                    <th className="p-4">Visibility</th>
                    <th className="px-6 py-4 text-left">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-t border-[#eee4dc]">
                      <td className="p-4 font-medium text-[#493126]">
                        {product.name}
                      </td>
                      <td className="p-4 text-[#806b60]">
                        {product.category || "Uncategorised"}
                      </td>
                      <td className="p-4 text-[#493126]">
                        {new Intl.NumberFormat("en-NG", {
                          style: "currency",
                          currency: "NGN",
                          maximumFractionDigits: 0,
                        }).format(Number(product.price))}
                      </td>
                      <td className="p-4 text-[#493126]">
                        {product.stock ?? 0}
                      </td>
                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            product.stock === 0
                              ? "bg-red-100 text-red-700"
                              : product.stock < 5
                                ? "bg-orange-100 text-orange-700"
                                : "bg-green-100 text-green-700"
                          }`}
                        >
                          {product.stock === 0
                            ? "Out of Stock"
                            : product.stock < 5
                              ? "Low Stock"
                              : "In Stock"}
                        </span>
                      </td>

                      <td className="p-4">
                        <span
                          className={
                            product.is_active
                              ? "text-green-700"
                              : "text-gray-500"
                          }
                        >
                          {product.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          href={`/admin/products/${product.id}/edit`}
                          className="font-medium text-[#805744] transition hover:text-[#493126]"
                        >
                          Edit
                        </Link>
                        <DeleteProductButton
                          productId={product.id}
                          productName={product.name}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="p-8 text-center text-[#806b60]">
              No products found. Your product catalogue is empty.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
