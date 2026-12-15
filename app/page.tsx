
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function Home() {
  const [status, setStatus] = useState("Connecting to Supabase...");

  useEffect(() => {
    async function testConnection() {
      try {
        const supabase = createClient();
        const result = await Promise.race([
  supabase.auth.getSession(),
  new Promise((_, reject) =>
    setTimeout(
      () => reject(new Error("Supabase request timed out")),
      10000
    )
  ),
]);

const { error } = result as Awaited<
  ReturnType<typeof supabase.auth.getSession>
>;

        if (error) {
          throw error;
        }

        setStatus("Supabase connected successfully!");
      } catch (error) {
        console.error("Supabase connection error:", error);
        setStatus("Connection failed. Check your environment variables.");
      }
    }

    testConnection();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="rounded-xl border p-8 text-center">
        <h1 className="mb-3 text-2xl font-bold">
          AI Songwriting Studio
        </h1>
        <p>{status}</p>
      </div>
    </main>
  );
}
