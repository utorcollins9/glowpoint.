import { createClient } from "@/lib/supabase-server";
import Link from "next/link";

export default async function AdminMessagesPage() {
  const supabase = await createClient();

  const { data: messages, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return <div className="p-8">Could not load messages.</div>;
  }

  return (
    <main className="min-h-screen bg-[#faf7f2] p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold text-[#30251f]">
          Contact Messages
        </h1>

        <p className="mt-2 text-[#77675d]">
          View and manage messages from your customers.
        </p>

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-[#30251f]">
              All Messages
            </h2>

            <span className="rounded-full bg-[#f5eee8] px-4 py-2 text-sm text-[#694532]">
              {messages.length} Messages
            </span>
          </div>

          {messages.length === 0 ? (
            <p className="py-10 text-center text-[#77675d]">No messages yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#f8f3ef] text-[#30251f]">
                  <tr>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Subject</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody className="text-[#30251f]">
                  {messages.map((message) => (
                    <tr key={message.id} className="border-b border-[#eee5df]">
                      <td className="p-4">
                        <p className="font-semibold">{message.full_name}</p>
                        <p className="mt-1 text-[#77675d]">{message.email}</p>
                      </td>

                      <td className="p-4">{message.subject || "No subject"}</td>

                      <td className="p-4">
                        {new Date(message.created_at).toLocaleDateString()}
                      </td>

                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            message.is_read
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {message.is_read ? "Read" : "Unread"}
                        </span>
                      </td>

                      <td className="p-4">
                        <Link
                          href={`/admin/messages/${message.id}`}
                          className="font-medium text-[#bd806b] hover:text-[#30251f]"
                        >
                          View Message
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
