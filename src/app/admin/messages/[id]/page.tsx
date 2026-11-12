import { createClient } from "@/lib/supabase-server";
import MessageStatusButton from "./MessageStatusButton";
import DeleteMessageButton from "./DeleteMessageButton";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function MessageDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supabase = await createClient();

  const { data: message, error } = await supabase
    .from("contact_messages")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !message) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#faf7f2] p-6 md:p-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/admin/messages"
          className="text-sm font-medium text-[#bd806b] hover:text-[#30251f]"
        >
          ← Back to Messages
        </Link>

        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm md:p-10">
          <h1 className="text-3xl font-semibold text-[#30251f]">
            Message Details
          </h1>

          <div className="mt-8 space-y-6">
            <div>
              <p className="text-sm text-[#77675d]">Customer Name</p>
              <p className="mt-1 font-semibold text-[#30251f]">
                {message.full_name}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77675d]">Email Address</p>
              <a
                href={`mailto:${message.email}`}
                className="mt-1 inline-block font-medium text-[#bd806b]"
              >
                {message.email}
              </a>
            </div>

            <div>
              <p className="text-sm text-[#77675d]">Subject</p>
              <p className="mt-1 font-semibold text-[#30251f]">
                {message.subject || "No subject"}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77675d]">Date Received</p>
              <p className="mt-1 text-[#30251f]">
                {new Date(message.created_at).toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#77675d]">Message</p>
              <div className="mt-2 rounded-xl bg-[#faf7f2] p-5 leading-7 text-[#30251f] whitespace-pre-wrap">
                {message.message}
              </div>
            </div>

            <div>
              <span className="text-sm text-[#77675d]">Status: </span>
              <span className="font-semibold text-[#30251f]">
                {message.is_read ? "Read" : "Unread"}
              </span>
            </div>
            <MessageStatusButton
              messageId={message.id}
              isRead={message.is_read}
            />
            <DeleteMessageButton messageId={message.id} />
          </div>
        </div>
      </div>
    </main>
  );
}
