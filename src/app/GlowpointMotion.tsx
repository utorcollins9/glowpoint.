"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import Link from "next/link";

export function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#bd806b]">
        Your beauty, our passion
      </p>
      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-xl text-5xl font-medium leading-tight md:text-7xl"
      >
        A little care.
        <br />A lasting glow
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.4,
          ease: "easeOut",
        }}
        className="mt-6 max-w-md leading-7 text-[#77675d]"
      >
        Discover your beauty ritual at Glowpoint. Thoughtful treatments, expert
        care and a moment just for you.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.8,
          ease: "easeOut",
        }}
        className="mt-8 flex flex-wrap gap-4"
      >
        <Link
          href="#services"
          className="rounded-full bg-[#30251f] px-7 py-4 text-sm text-white transition hover:bg-[#bd806b]"
        >
          Explore services
        </Link>

        <Link
          href="#about"
          className="rounded-full border-[#d9c9bd] px-7 py-4 text-sm transition hover:bg-white"
        >
          Discover Glowpoint
        </Link>
      </motion.div>
    </motion.div>
  );
}

export function HeroPortrait() {
  const images = [
    "/glowpoint-hero.png",
    "/glowpoint-hero-2.png",
    "/glowpoint-hero-3.png",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative h-[300px] min-h-[300px] overflow-hidden rounded-t-full bg-[#ead9cc] md:h-auto md:min-h-[520px]">
      <AnimatePresence mode="sync">
        <motion.img
          key={currentImage}
          src={images[currentImage]}
          alt="Glowpoint beauty portrait"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
        />
      </AnimatePresence>

      <div className="absolute inset-3 rounded-t-full border border-white/60 pointer-events-none" />
    </div>
  );
}

export function ServiceCard({
  title,
  description,
  price,
  index,
}: {
  title: string;
  description: string;
  price: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="flex h-full flex-col rounded-2xl border border-[#eaded4] bg-white p-6 shadow-sm transition-colors hover:border-[#bd806b] hover:shadow-lg"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xl text-[#bd806b]">⭐</span>
        <span className="text-xs uppercase tracking-[0.2em] text-[#bd806b]">
          Glowpoint
        </span>
      </div>

      <h3 className="text-xl font-medium text-[#30251f]">{title}</h3>
      <p className="mt-3 leading-7 text-[#77675d]">{description}</p>
      <p className="mt-5 font-medium text-[#bd806b]">{price}</p>

      <Link
        href={`/booking?service=${encodeURIComponent(title)}`}
        rel="noopener noreferrer"
       className="mt-auto inline-block w-fit rounded-full bg-[#30251f] px-5 py-3 text-sm text-white transition hover:bg-[#bd806b]"
      >
        Book this service
      </Link>
    </motion.div>
  );
}
