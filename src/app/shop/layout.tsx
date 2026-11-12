import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop Skincare Products",
  description:
    "Explore Glowpoint's skincare collection. Discover skincare essentials, compare products, and shop conveniently online.",
  alternates: {
    canonical: "/shop",
  },
  openGraph: {
    title: "Shop Skincare Products | Glowpoint",
    description:
      "Explore Glowpoint's skincare collection and discover products for your skincare routine.",
    type: "website",
  },
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
