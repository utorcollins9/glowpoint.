import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import Header from "./Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),

  title: {
    default: "Glowpoint | Beauty & Skincare",
    template: "%s | Glowpoint",
  },
  description:
    "Discover skincare essentials and beauty services at Glowpoint. Explore our product collection, book appointments, and enjoy a seamless shopping experience.",
  applicationName: "Glowpoint",
  openGraph: {
    title: "Glowpoint | Beauty & Skincare",
    description:
      "Explore skincare products, beauty services, and convenient online shopping at Glowpoint.",
    siteName: "Glowpoint",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Glowpoint | Beauty & Skincare",
    description:
      "Explore skincare products, beauty services, and convenient online shopping at Glowpoint.",
  },
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const websiteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Glowpoint",
      url: siteUrl,
      description:
        "A beauty and skincare website featuring skincare products and beauty services.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Glowpoint",
      url: siteUrl,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
            }}
          />
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
