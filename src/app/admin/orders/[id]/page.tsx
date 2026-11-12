import { createClient } from "@/lib/supabase-server";
import Link from "next/link";
import { notFound } from "next/navigation";
import OrderStatusSelect from "./OrderStatusSelect";
import PaymentStatusSelect from "./PaymentStatusSelect";

export default async function OrderDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: order, error } = await supabase
    .from("orders")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !order) {
    notFound();
  }

  const { data: items, error: itemsError } = await supabase
    .from("order_items")
    .select("*")
    .eq("order_id", id);

  if (itemsError) {
    return <p className="p-8 text-red-600">Could not load order items.</p>;
  }

  return (
    <div className="p-6 md:p-10 text-[#30251f]">
      <Link
        href="/admin/orders"
        className="text-sm text-[#bd806b] hover:underline"
      >
        ← Back to Orders
      </Link>

      <div className="mt-6 mb-8">
        <h1 className="text-3xl font-semibold">Order Details</h1>
        <p className="mt-2 text-sm text-gray-600">Reference: {order.id}</p>
      </div>

      <div className="mb-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">Customer Information</h2>
          <p>Name: {order.customer_name}</p>
          <p className="mt-2">Email: {order.email}</p>
          <p className="mt-2">Phone: {order.phone}</p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">Order Information</h2>
          <p>Total: ₦{Number(order.total_amount).toLocaleString("en-NG")}</p>
          <p className="mt-2">
            Current Status:{" "}
            <span className="font-semibold">{order.status}</span>
          </p>

          <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
          <p className="mt-2">Payment: {order.payment_status}</p>
          <p className="mt-2">
            Date: {new Date(order.created_at).toLocaleDateString("en-NG")}
          </p>
          <p className="mt-4">
            Current Payment Status:{" "}
            <span className="font-semibold">{order.payment_status}</span>
          </p>

          <PaymentStatusSelect
            orderId={order.id}
            currentStatus={order.payment_status}
          />
        </div>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-lg font-semibold">Products Ordered</h2>

        {items.length === 0 ? (
          <p className="text-gray-500">No products found for this order.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#f8f3ef]">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Quantity</th>
                  <th className="p-4">Unit Price</th>
                  <th className="p-4">Subtotal</th>
                </tr>
              </thead>

              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="p-4 font-medium">{item.product_name}</td>
                    <td className="p-4">{item.quantity}</td>
                    <td className="p-4">
                      ₦{Number(item.unit_price).toLocaleString("en-NG")}
                    </td>
                    <td className="p-4 font-medium">
                      ₦
                      {(Number(item.unit_price) * item.quantity).toLocaleString(
                        "en-NG",
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
