import Link from "next/link";

const sections = [
  {
    title: "Products",
    description: "Manage your skincare products and prices.",
    href: "/admin/products",
  },
  {
    title: "Bookings",
    description: "View and manage customer appointments.",
    href: "/admin/bookings",
  },
  {
    title: "Orders",
    description: "Track customer orders and payments.",
    href: "/admin/orders",
  },

  {
    title: "Messages",
    description: "Read customer enquiries and messages.",
    href: "/admin/messages",
  },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#f8f1eb] px-6 py-12 md:px-16">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-sm font-medium text-[#805744]">
          GLOWPOINT ADMINISTRATION
        </p>

        <h1 className="mb-3 text-3xl font-semibold text-[#493126] md:text-4xl">
          Admin Dashboard
        </h1>

        <p className="mb-10 text-[#806b60]">
          Welcome to your Glowpoint management dashboard.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <Link
              key={section.title}
              href={section.href}
              className="rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h2 className="mb-3 text-xl font-semibold text-[#493126]">
                {section.title}
              </h2>

              <p className="text-sm leading-6 text-[#806b60]">
                {section.description}
              </p>

              <span className="mt-6 inline-block text-sm font-semibold text-[#805744]">
                Manage →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
