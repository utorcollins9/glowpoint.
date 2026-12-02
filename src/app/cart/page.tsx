"use client";

import { motion } from "motion/react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import { useState } from "react";

import Link from "next/link";

export default function CartPage() {
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const { cartItems, increaseQuantity, decreaseQuantity, isLoaded } = useCart();

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#faf6f2]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="h-16 w-16 rounded-full border-[3px] border-[#eaded5] border-t-[#bd806b]"
          style={{ willChange: "transform" }}
        />
        <motion.p
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="mt-6 text-sm tracking-[0.2em] text-[#8b7568]"
        >
          PREPARING YOUR GLOWPOINT EXPERIENCE
        </motion.p>
      </div>
    );
  }

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handleWhatsAppCheckout = async () => {
    if (
      !customerName.trim() ||
      !customerEmail.trim() ||
      !customerPhone.trim()
    ) {
      alert("Please complete all your contact details.");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    try {
      console.log("Checkout items:", JSON.stringify(cartItems, null));
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          items: cartItems.map((item) => ({
            id: item.id,
            quantity: item.quantity,
          })),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.error || "Could not save your order.");
        return;
      }

      const orderDetails = cartItems
        .map(
          (item) =>
            `${item.name} x ${item.quantity} - ₦${(
              item.price * item.quantity
            ).toLocaleString("en-NG")}`,
        )
        .join("\n");

      const message = `Hello Glowpoint! I'd like to place an order.

Order Reference: ${result.orderId}

Customer Details:
Name: ${customerName}
Email: ${customerEmail}
Phone: ${customerPhone}

Order Details:
${orderDetails}

Total: ₦${total.toLocaleString("en-NG")}

Please let me know the next steps.`;

      const whatsappUrl = `https://wa.me/2348149925112?text=${encodeURIComponent(message)}`;

      window.location.href = whatsappUrl;
    } catch {
      alert("Something went wrong. Please try again.");
    }
  };
  return (
    <main className="min-h-screen bg-[#faf6f2] px-6 py-16">
      <div className="mx-auto max-w-5xl">
        {/*Page Heading */}
        <Link
          href="/shop"
          className="text-sm text-[#8b7568] hover:text-[#bd806b]"
        >
          Continue Shopping
        </Link>
        <h1 className="mt-8 text-4xl font-semi-bold text-[#30251f]">
          Your Shopping Cart
        </h1>
        <p className="mt-3 text-[#75665d]">
          Review your selected Glowpoint products.
        </p>

        {/* Empty cart message */}
        {cartItems.length === 0 ? (
          <div className="mt-12 rounde-3xl border border-[#eaded5] bg-white p-10 text-center">
            <h2 className="text-xl font-semibold text-[#30251f]">
              Your cart is empty
            </h2>
            <p className="mt-3 text-sm text-[#75665d]">
              You haven't added any products yet.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-block rounded-full bg-[#30251f] px-8 py-4 text-sm text-white transition hover:bg-[#bd806b]"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_320px]">
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-5 rounded-2xl border border-[#eaded5] bg-white p-5"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#eaded5]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-semibold text-[#30251f]">
                      {item.name}
                    </h2>
                    <p className="mt-2 text-sm text-[#75665d]">
                      ${item.price.toLocaleString("en-NG")}
                    </p>
                    <p className="font-semibold text-[#30251f]">
                      ${(item.price * item.quantity).toLocaleString("en-NG")}
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => decreaseQuantity(item.name)}
                        className="rounded-full border px-3 py-1"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => increaseQuantity(item.name)}
                        className="rounded-full border px-3 py-1"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="h-fit rounded-2xl border border-[#eaded5] bg-white p-6">
              <h2 className="text-xl font-semibold text-[#30251f]">
                Order Summary
              </h2>
              <div className="mt-6 flex justify-between border-t border-[#eaded5] pt-5">
                <span className="text-[#75665d]">Total</span>
                <span className="font-semibold text-[#30251f]">
                  ${total.toLocaleString("en-NG")}
                </span>
              </div>
              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-2 block text-sm text-[#75665d]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded-xl border border-[#eaded5] px-4 py-3 text-[#30251f] placeholder:text-[#a18b7e] outline-none focus:border-[#bd806b]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-[#75665d]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-[#eaded5] px-4 py-3 text-[#30251f] placeholder:text-[#a18b7e] outline-none focus:border-[#bd806b]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-[#75665d]">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    required
                    className="w-full rounded-xl border border-[#eaded5] px-4 py-3 text-[#30251f] placeholder:text-[#a18b7e] outline-none focus:border-[#bd806b]"
                  />
                </div>
              </div>
              <button
                onClick={handleWhatsAppCheckout}
                className="mt-6 w-full rounded-full bg-[#30251f] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#bd806b]"
              >
                Checkout via WhatsApp
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
