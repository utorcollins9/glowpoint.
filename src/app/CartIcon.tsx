"use client";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartIcon() {
  const { cartItems, isLoaded } = useCart();

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <Link
      href="/cart"
      className="relative  inline-flex  items-center justify-center rounded-full border border-[#eaded5] p-3 text-[#30251f] transition hover:bg-[#eaded5]"
    >
      <ShoppingBag size={20} strokeWidth={1.6} />
      {isLoaded && cartCount > 0 && (
        <span className="absolute right-0 top-3 left-6 flex h-5 w-5 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-[#bd806b] text-xs text-white">
          {cartCount}
        </span>
      )}
    </Link>
  );
}
