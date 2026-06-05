"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { DEMO_LINK } from "@/lib/constants";

const navLinks = [
  { href: "#jtm-os", label: "JTM OS" },
  { href: "#about", label: "QUÉ ES JTM" },
  { href: "#plans", label: "PLANES" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-500 ${
          scrolled
            ? "border-white/10 bg-black/80 backdrop-blur-[40px]"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Logo */}
          <a href="#hero" aria-label="JTM — Home">
            <Image
              src="/logos/jtm-logo.png"
              alt="JTM"
              width={110}
              height={50}
              priority
              className="h-auto w-[82px] md:w-[110px]"
            />
          </a>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.28em] text-white/60 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Desktop CTA */}
            <a
              href={DEMO_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white/80 transition-colors duration-200 hover:bg-white hover:text-black md:inline-flex"
            >
              Solicitar demo
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="relative flex h-10 w-10 flex-col items-center justify-center md:hidden"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
            >
              <span
                className={`absolute h-px w-5 bg-white transition-all duration-300 ${
                  menuOpen ? "rotate-45" : "-translate-y-[6px]"
                }`}
              />
              <span
                className={`absolute h-px w-5 bg-white transition-all duration-300 ${
                  menuOpen ? "opacity-0 scale-x-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute h-px w-5 bg-white transition-all duration-300 ${
                  menuOpen ? "-rotate-45" : "translate-y-[6px]"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-x-0 top-[73px] z-40 border-b border-white/10 bg-black/95 backdrop-blur-[40px] md:hidden"
          >
            <nav className="flex flex-col gap-6 px-6 py-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium uppercase tracking-[0.28em] text-white/60 transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={DEMO_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex w-fit rounded-full border border-white/20 px-6 py-3 text-xs font-medium text-white/80 transition-colors duration-200 hover:bg-white hover:text-black"
              >
                Solicitar demo
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
