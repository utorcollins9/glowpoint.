"use client";

import { createClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";
import { useState } from "react";

type MessageStatusButtonProps = {
  messageId: string;
  isRead: boolean;
};

export default function MessageStatusButton({
  messageId,
  isRead,
}: MessageStatusButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleToggle = async () => {
    setLoading(true);

    const { error } = await supabase
      .from("contact_messages")
      .update({ is_read: !isRead })
      .eq("id", messageId);

    if (error) {
      alert("Could not update message status.");
    } else {
      router.refresh();
    }

    setLoading(false);
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className="rounded-xl bg-[#694532] px-6 py-3 text-white transition hover:bg-[#30251f] disabled:opacity-60"
    >
      {loading ? "Updating..." : isRead ? "Mark as Unread" : "Mark as Read"}
    </button>
  );
}
