import { createClient } from "@/lib/supabase-server";
import Link from "next/link";

export default async function AdminOrdersPage() {
  const supabase = await createClient();

  const { data: orders, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="p-8">
        <h1 className="text-xl font-semibold">Orders</h1>
        <p className="mt-4 text-red-600">
          Could not load orders. Please try again.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-[#30251f]">Orders</h1>
        <p className="mt-2 text-gray-500">
          Manage customer orders and payments.
        </p>
      </div>

      <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
        <p className="text-sm text-gray-500">Total Orders</p>
        <p className="mt-2 text-3xl font-semibold">{orders.length}</p>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#f8f3ef] text-[#30251f] font-semibold">
            <tr>
              <th className="p-4">Customer</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Total</th>
              <th className="p-4">Order Status</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Date</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody className="text-[#30251f]">
            {orders.map((order) => (
              <tr key={order.id} className="border-t">
                <td className="p-4 font-medium text-[#5b514b]">
                  {order.customer_name}
                </td>
                <td className="p-4 text-[#5b514b]">{order.email}</td>
                <td className="p-4 text-[#5b514b]">{order.phone}</td>
                <td className="p-4 font-medium text-[#5b514b]">
                  ₦{Number(order.total_amount).toLocaleString("en-NG")}
                </td>
                <td className="p-4">{order.status}</td>
                <td className="p-4">{order.payment_status}</td>
                <td className="p-4 whitespace-nowrap">
                  {new Date(order.created_at).toLocaleDateString("en-NG")}
                </td>
                <td className="p-4">
                  <Link
                    href={`/admin/orders/${order.id}`}
                    className="font-medium text-[#bd806b] hover:text-[#30251f] transition"
                  >
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <p className="p-8 text-center text-gray-500">
            No orders have been received yet.
          </p>
        )}
      </div>
    </div>
  );
}
