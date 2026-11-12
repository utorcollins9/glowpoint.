import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Beauty Appointment",
  description:
    "Explore Glowpoint beauty services and book an appointment conveniently online.",
  alternates: {
    canonical: "/booking",
  },
  openGraph: {
    title: "Book a Beauty Appointment | Glowpoint",
    description:
      "Discover Glowpoint beauty services and schedule your next appointment.",
    type: "website",
  },
};

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
