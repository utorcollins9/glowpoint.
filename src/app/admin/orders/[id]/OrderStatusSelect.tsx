"use client";

import { createClient } from "@/lib/supabase-browser";
import { useState } from "react";

type OrderStatusSelectProps = {
  orderId: string;
  currentStatus: string;
};

export default function OrderStatusSelect({
  orderId,
  currentStatus,
}: OrderStatusSelectProps) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  const handleChange = async (newStatus: string) => {
    setLoading(true);

    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId);

    if (error) {
      alert("Could not update order status.");
    } else {
      setStatus(newStatus);
    }

    setLoading(false);
  };

  return (
    <div className="mt-4">
      <label className="mb-2 block text-sm font-medium">
        Update Order Status
      </label>

      <select
        value={status}
        onChange={(e) => handleChange(e.target.value)}
        disabled={loading}
        className="w-full rounded-lg border border-[#d8c8bd] bg-white px-4 py-3 text-[#30251f] outline-none focus:border-[#bd806b]"
      >
        <option value="pending">Pending</option>
        <option value="confirmed">Confirmed</option>
        <option value="processing">Processing</option>
        <option value="shipped">Shipped</option>
        <option value="delivered">Delivered</option>
        <option value="cancelled">Cancelled</option>
      </select>

      {loading && (
        <p className="mt-2 text-sm text-gray-500">Updating status...</p>
      )}
    </div>
  );
}
