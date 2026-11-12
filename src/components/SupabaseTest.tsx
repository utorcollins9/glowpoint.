"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SupabaseTest() {
  const [status, setStatus] = useState("Testing connection");

  useEffect(() => {
    async function testConnection() {
      const { error } = await supabase.from("products").select("id").limit(1);

      if (error) {
        setStatus(`Connection error:${error.message}`);
      } else {
        setStatus("Supabase connection successful!");
      }
    }

    testConnection();
  }, []);

  return <p>{status}</p>;
}
