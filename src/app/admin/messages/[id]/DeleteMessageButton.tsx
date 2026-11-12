"use client";

import { createClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";
import { useState } from "react";

type DeleteMessageButtonProps = {
  messageId: string;
};

export default function DeleteMessageButton({
  messageId,
}: DeleteMessageButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?",
    );

    if (!confirmed) return;

    setLoading(true);

    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", messageId);

    if (error) {
      alert("Could not delete message.");
      setLoading(false);
      return;
    }

    router.push("/admin/messages");
    router.refresh();
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="rounded-xl bg-red-600 px-6 py-3 text-white transition hover:bg-red-700 disabled:opacity-60"
    >
      {loading ? "Deleting..." : "Delete Message"}
    </button>
  );
}
