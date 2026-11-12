"use client";

import { createClient } from "@/lib/supabase-browser";
import { useState } from "react";

type PaymentStatusSelectProps = {
  orderId: string;
  currentStatus: string;
};

export default function PaymentStatusSelect({
  orderId,
  currentStatus,
}: PaymentStatusSelectProps) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  const handleChange = async (newStatus: string) => {
    setLoading(true);

    const { error } = await supabase
      .from("orders")
      .update({ payment_status: newStatus })
      .eq("id", orderId);

    if (error) {
      alert("Could not update payment status.");
    } else {
      setStatus(newStatus);
    }

    setLoading(false);
  };

  return (
    <div className="mt-4">
      <label className="mb-2 block text-sm font-medium">
        Update Payment Status
      </label>

      <select
        value={status}
        onChange={(e) => handleChange(e.target.value)}
        disabled={loading}
        className="w-full rounded-lg border border-[#d8c8bd] bg-white px-4 py-3 text-[#30251f]"
      >
        <option value="unpaid">Unpaid</option>
        <option value="paid">Paid</option>
        <option value="refunded">Refunded</option>
      </select>

      {loading && (
        <p className="mt-2 text-sm text-gray-500">Updating payment status...</p>
      )}
    </div>
  );
}
