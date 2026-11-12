"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setFeedback("");

    const form = event.currentTarget;

    const formData = new FormData(form);

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fullName: formData.get("fullName"),
        email: formData.get("email"),
        subject: formData.get("subject"),
        message: formData.get("message"),
      }),
    });

    const result = await response.json();

    if (response.ok) {
      setFeedback("Your message has been sent successfully!");
      form.reset();
    } else {
      setFeedback(result.error || "Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm text-black font-medium">
          Full name
        </label>
        <input
          required
          name="fullName"
          type="text"
          placeholder="Your full name"
          className="w-full rounded-xl border border-[#e5d5ca] bg-[#30251f] p-3 text-white outline-none focus:border-[#9b725c]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-black font-medium">
          Email address
        </label>
        <input
          required
          name="email"
          type="email"
          placeholder="you@example.com"
          className="w-full rounded-xl border border-[#e5d5ca] bg-[#30251f] p-3 text-white outline-none focus:border-[#9b725c]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-black font-medium">
          Subject
        </label>
        <input
          name="subject"
          type="text"
          placeholder="What is this about?"
          className="w-full rounded-xl border border-[#e5d5ca] bg-[#30251f] p-3 text-white outline-none focus:border-[#9b725c]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-black font-medium">
          Message
        </label>
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Write your message..."
          className="w-full rounded-xl border border-[#e5d5ca] bg-[#30251f] p-3 text-white outline-none focus:border-[#9b725c]"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-[#694532] py-3 font-medium text-white transition hover:bg-[#30251f] disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send message"}
      </button>

      {feedback && (
        <p className="text-sm text-[#30251f]" role="status">
          {feedback}
        </p>
      )}
    </form>
  );
}
