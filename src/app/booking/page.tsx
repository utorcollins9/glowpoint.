"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";

function BookingPageContent() {
  const searchParams = useSearchParams();
  const selectedService = searchParams.get("service") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(selectedService);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setErrorMessage("");

    const whatsappWindow = window.open("about:blank", "_blank");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer_name: name,
          email,
          phone,
          service,
          booking_date: date,
          booking_time: time,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Booking could not be saved.");
      }

      const bookingMessage = `Hello Glowpoint! I'd like to book a service.

Name: ${name}
Email: ${email}
Phone: ${phone}
Service: ${service}
Preferred date: ${date}
Preferred time: ${time}
Message: ${message || "None"}`;

      const whatsappNumber = "2348149925112";

      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(bookingMessage)}`;

      if (whatsappWindow) {
        whatsappWindow.location.href = whatsappUrl;
      } else {
        window.location.href = whatsappUrl;
      }
    } catch (error) {
      if (whatsappWindow) whatsappWindow.close();

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#faf6f1] px-6 py-16 text-[#30251f]">
      <div className="mx-auto max-w-xl">
        <Link href="/" className="text-sm text-[#bd806b]">
          Back to Glowpoint
        </Link>
        <p className="mt-10 text-sm uppercase trackig-[0.3em] text-[#bd806b]">
          Your moment of care
        </p>
        <h1 className="mt-4 text-4xl font-medium md:text-5xl">
          Book your service
        </h1>
        <p className="mt-4 leading-7 text-[#77675d]">
          Tell us what you need, and we'll help arrange your visit.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-3xl border border-[#eaded4] bg-white p-6 md:p-8"
        >
          <div>
            <label className="mb-2 block text-sm">Your Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#eaded4] px-4 py-3 outline-none focus:border-[#bd806b]"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm">Email Address</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#eaded4] px-4 py-3 outline-none focus:border-[#bd806b]"
              placeholder="Enter your email address"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Phone Number</label>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-[#eaded4] px-4 py-3 outline-none focus:border-[#bd806b]"
              placeholder="Your phone number"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Choose a Service</label>
            <input
              required
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-xl border border-[#eaded4] px-4 py-3 outline-none focus:border-[#bd806b]"
              placeholder="Enter your prefered service"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Preferred Date</label>
            <input
              required
              type="date"
              min={new Date().toLocaleDateString("en-CA")}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-[#eaded4] px-4 py-3 outline-none focus:border-[#bd806b]"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm">Preferred Time</label>
            <input
              required
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-xl border border-[#eaded4] px-4 py-3 outline-none focus:border-[#bd806b]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">
              Additional Message (optional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-[#eaded4] px-4 py-3 outline-none focus:border-[#bd806b]"
              placeholder="Anything you'd like us to know?"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#30251f] px-6 py-4 text-sm text-white transition hover:bg-[#bd806b] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Saving your booking..." : "Continue to WhatsApp"}
          </button>
          {errorMessage && (
            <p className="text-sm font-medium text-red-600">{errorMessage}</p>
          )}

          <p className="text-xs leading-5 text-[#77675d]">
            Your booking request will open in WhatsApp for you to review and
            send
          </p>
        </form>
      </div>
    </main>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#faf6f1] px-6 py-16 text-[#30251f]">
          <div className="mx-auto max-w-xl">Loading booking form...</div>
        </main>
      }
    >
      <BookingPageContent />
    </Suspense>
  );
}
