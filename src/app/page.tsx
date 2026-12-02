import { HeroContent, HeroPortrait, ServiceCard } from "./GlowpointMotion";
import { products } from "./product";
import ContactForm from "./ContactForm";

import Link from "next/link";
import Image from "next/image";

const services = [
  {
    name: "Signature Facial",
    description: "A refreshing facial tailored to your skin.",
    price: "₦15,000",
  },
  {
    name: "Luxury Manicure",
    description: "Beautifully finished nails with a touch of luxury.",
    price: "₦8,000",
  },
  {
    name: "Makeup Glam",
    description: "A flawless look for your special occasions.",
    price: "₦25,000",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf7f2] text-[#30251f]">
      <section className="grid min-h-0 items-center gap-6 px-5 py-8 md:grid-cols-2 md:px-10 md:px-16 md:py-24">
        <HeroContent />

        <HeroPortrait />
      </section>

      <section id="services" className="bg-white px-6 py-20 md:px-16">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#bd806b]">
            The Glowpoint experience
          </p>
          <h2 className="mt-4 text-3xl md:text-5xl">Care made for you</h2>
          <p className="mt-4 text-[#77675d]">
            A little luxury, whenever you need it.
          </p>
        </div>

        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              key={service.name}
              title={service.name}
              description={service.description}
              price={service.price}
              index={index}
            />
          ))}
        </div>
      </section>

      <section id="products" className="bg-[#faf6f1] px-6 py-24 ">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm tracking-[0.3em] text-[#bd806b]">
              THE GLOWPOINT EDIT
            </p>

            <h2 className="text-4xl font-semibold tex-[#30251f]">
              Most Loved This Month.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-[#75665d]">
              A Curated selection of skincare essentials worth making part of
              your everyday ritual.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.name}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative flex h-64 items-center justfy-center bg-gradient-to-br from-[#ead8c9] to-[#f8eee5]">
                  <span className="absolute z-10 left-4 top-4 rounded-full bg-white/80 px-3 py-2 text-[10px] tracking-widest text-[#8c5c49]">
                    {product.label}
                  </span>
                  <div className="relative h-72 w-full h-[320px ] overflow-hidden rounded-2xl">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#30251f]">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm text-[#75665d]">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-semibold text-[#30251f]">
                      {product.price}
                    </span>
                    <Link
                      href={`https://wa.me/2348149925112?text=${encodeURIComponent(`Hello Glowpoint! I would like to order ${product.name}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[#30251f] px-5 py-3 text-sm text-white transition hover:bg-[#bd806b]"
                    >
                      Order now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/shop"
              className="inline-block items-center  gap-3 border-b border-[#bd806b] pb-3 text-sm font-medium tracking-[0.15em] text-[#30251f] transition-all duration-300 hover:gap-5 hover:border-[#30251f] hover:text-[#bd806b]"
            >
              EXPLORE ALL PRODUCTS
            </Link>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="grid items-center gap-10 px-6 py-20 md:grid-cols-2 md:px-16"
      >
        <div>
          {" "}
          <p className="text-sm uppercase tracking-[0.25em] text-[#bd806b]">
            More than beauty
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl leading-tight md:text-5xl">
            Your time. Your Confidence. Your glow.
          </h2>
          <p className="mx-auto mt-6 max-w-xl lwading-7 text-[#77675d]">
            At Glowpoint, we believe self-care is not a luxury you can earn. It
            is a moment to reconnect with yourself and leave feeling your best.
          </p>
        </div>
        <div className="relative h-[400px] w-full overflow-hidden rounded-3xl">
          <Image
            src="/glowpoint-about.png"
            alt="Glowpoint skincare and beauty experience"
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w 4xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm tracking-[0.3em] text-[#bd806b]">
              GOOD TO KNOW
            </p>
            <h2 className="text-4xl font-semibold text-[#30251f]">
              Frequently asked questions.
            </h2>

            <p className="mt-4 text-[#75665d]">
              Everything you need to know before experiencing Glowpoint.
            </p>
          </div>
          <div className="space-y-4">
            {[
              {
                question: "How do I book a beauty treatment?",
                answer:
                  "Visit our booking section, choose your preferred service and contact us to arrange your appointment.",
              },
              {
                question: "Can I purchase Glowpoint skincare products?",
                answer:
                  "Yes! Explore our product collection and contact us to palce an order.",
              },
              {
                question: "How can i contact glowpoint?",
                answer:
                  "Visit our contact section for our available contact and social media details.",
              },
              {
                question: "Can I ask for skincare recommendations?",
                answer:
                  "Absolutely. Contact our team and tell us about your skincare goals so we can guide you.",
              },
            ].map((faq) => (
              <details
                key={faq.question}
                className="group border-b border-[#eaded5] py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-[#30251f]">
                  {faq.question}
                  <span className="text-2xl text-[#bd806b] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 leading-7 text-[#75665d]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="bg-[#30251f] px-6 py-20 text-center text-white md:px-16"
      >
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-[#e8b9a4]">
            Your next appointment awaits
          </p>
          <h2 className="mt-5 text-3xl md:text-5xl">Ready for your glow?</h2>
          <p className="mt-5 text-[#e0d4cc]">
            Get in touch to arrange your appointment.
          </p>
          <Link
            href="https://wa.me/2348149925112"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-[#e8b9a4] px-8 py-4 text-sm font-semibold text-[#30251f] transition hover:bg-white"
          >
            Book on WhatsApp ↗
          </Link>
          <p className="mt-4 text-xs text-[#c9b8ad]">
            Abuja, Nigeria Replace this demo information with the business's
            real details.
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-[#e8b9a4] pt-8 py-12 text-[#f8eee5]">
          <h3 className="mb-4 text-xl font-semibold text-[#30251f]">
            Opening Hours
          </h3>
          <div className="flex flex-col gap-4 text-sm">
            <div className="flex justify-between gap-4 rounded-xl bg-[#30251f] px-4 py-3">
              <span>Monday - Saturday</span>
              <span className="font-medium">9:00 AM - 6:00 PM</span>
            </div>
            <div className="flex justify-between gap-4 rounded-xl bg-[#30251f] px-4 py-3">
              <span>Sunday</span>
              <span className="font-medium">Closed</span>
            </div>
          </div>
        </div>
        <div className="mt-4 text-xl font-semibold text-[#805744]">
          <h3 className="mb-4 text-xl font-semibold text-[#493126]">
            Follow Glowpoint
          </h3>
          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              className="rounded-full border border-[#493126] bg-[#493126] px-5 py-2 text-sm text-[#f8eee5]  transition hover:bg-[#805744] hover:border-[#805744]"
            >
              Instagram
            </a>
            <a
              href="#"
              className="rounded-full border border-[#493126] bg-[#493126] px-5 py-2 text-sm text-[#f8eee5]  transition hover:bg-[#805744] hover:border-[#805744]"
            >
              Facebook
            </a>
            <a
              href="#"
              className="rounded-full border border-[#493126] bg-[#493126] px-5 py-2 text-sm text-[#f8eee5]  transition hover:bg-[#805744] hover:border-[#805744]"
            >
              Tiktok
            </a>
          </div>
        </div>

        <div className=" mt-10 rounded-3xl bg-[#f5eee8]/95 p-6 md:mt-16 md:p-8">
          <h3 className="mb-6 text-2xl font-semibold text-[#4a3028]">
            Send us a message
          </h3>
          <ContactForm />
        </div>
      </section>

      <footer className="bg-[#493126] px-6 py-12 text-[#f8eee5] md:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <h2 className="mb-4 text-2xl font-semibold">Glowpoint</h2>
            <p className="max-w-sm text-sm leading-7 text-[#e2cfc1]">
              Your destination for beauty, skincare and self-care. Feel
              confident. Feel radiant
            </p>
          </div>
          <div>
            <h3 className="mb-4 font-semibold">Quick Links</h3>
            <div className="flex flex-col gap-3 text-sm text-[#e2cfc1]">
              <a href="/">Home</a>
              <a href="/#services">Services</a>
              <a href="/shop">Shop</a>
              <a href="/booking">Book a Visit</a>
              <a href="/#contact">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Get in Touch</h3>
            <div className="flex flex-col gap-3 text-sm text-[#e2cfc1]">
              <a href="https://wa.me/2348149925112">WhatsApp</a>
              <a href="mailto:hello@glowpoint.com">hello@glowpoint.com</a>
            </div>
            <div className="mt-6">
              <h4 className="mb-3 font-semibold">Follow Us</h4>
              <div className="flex flex-wrap gap-4 text-sm text-[#e2cfc1]">
                <a href="# " className="transition hover:text-white">
                  Instagram
                </a>
                <a href="# " className="transition hover:text-white">
                  Facebook
                </a>
                <a href="# " className="transition hover:text-white">
                  TikTok
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/20 pt-6 text-center text-xs text-[#e2cfc1]">
          © {new Date().getFullYear()}Glowpoint Beauty Studio. All rights
          reserved.
        </div>
      </footer>
    </main>
  );
}
