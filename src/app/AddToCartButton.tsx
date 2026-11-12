"use client";

import { useCart } from "@/context/CartContext";
import { useState } from "react";

type AddToCartButtonProps = {
  product: {
    id: string;
    name: string;
    price: string;
    image: string;
  };
};

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    console.log("Product being added:", product);

    const numericPrice = Number(product.price.replace(/[$,]/g, ""));

    addToCart({
      id: product.id,
      name: product.name,
      price: numericPrice,
      image: product.image,
    });

    console.log("Product ID:", product.id);

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <button
      onClick={handleAddToCart}
      className={`w-full rounded-full px-8 py-4 text-sm font-medium text-white transition hover:bg-[#bd806b] md:w-auto  ${added ? "bg-[#bd806b]" : "bg-[#30251f] hover:bg-[#bd806b]"}`}
    >
      {added ? "✔ Added to Cart" : "Add to Cart"}
    </button>
  );
}
