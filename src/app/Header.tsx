"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import CartIcon from "./CartIcon";

const MotionLink = motion.create(Link);

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <header
      className={`sticky top-0 z-50 flex items-center justify-between px-6 py-5 md:px-12 transition-all duration-300 ${scrolled ? "bg-[#f5eee8]/95 shadow-sm backdrop-blur-md" : "bg-transparent"}`}
    >
      <MotionLink
        href="/"
        animate={{
          textShadow: [
            "0 0 0px rgb(189,128,107,0)",
            "0 0 2px rgba(189,128,107,0.25)",
            "0 0 0px rgba(189,128,107,0)",
          ],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="text-2xl font-bold tracking-wide text-[#241812]"
      >
        Glowpoint
      </MotionLink>

      <nav className="hidden items-center gap-10 text-sm font-medium text-[#30251f]  md:flex">
        <Link href="/#services" className="hover:text-[#241812]">
          Services
        </Link>
        <Link href="/#about" className="hover:text-[#241812]">
          About
        </Link>
        <Link href="/#contact" className="hover:text-[#241812]">
          Contact
        </Link>
      </nav>

      <div className="flex items-center gap-4">
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="text-[#30251f]"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <CartIcon />
      </div>

      {menuOpen && (
        <nav className="absolute left-0 right-0 top-full z-50 flex w-full flex-col gap-5 border-t border-[#ea8d8ce] bg-[#f5eee8] px-8 py-6 text-sm  font-medium text-[#30251f] shadow-xl md:hidden">
          <Link href="/#services" onClick={() => setMenuOpen(false)}>
            Services
          </Link>
          <Link href="/#about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link href="/#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}
