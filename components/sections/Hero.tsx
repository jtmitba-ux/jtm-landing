"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { heroReveal } from "@/lib/animations";
import { DEMO_LINK } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center px-6"
    >
      {/* Video background */}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-75"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/videos/jtm-hero.mp4" type="video/mp4" />
      </video>

      {/* Dark base overlay */}
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />

      {/* Animated radial gradient pulse */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,#0A1628_0%,#000000_60%)]"
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.18] bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:80px_80px]"
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        variants={heroReveal}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-6xl w-full"
      >
        <Image
          src="/logos/jtm-logo.png"
          alt="JTM IT & Business Analytics"
          width={480}
          height={218}
          priority
          className="mx-auto mb-4 h-auto w-[200px] md:w-[380px]"
        />

        <h1 className="text-4xl font-bold tracking-tight leading-tight md:text-[5.2rem]">
          Una plataforma. Toda tu operación. En tiempo real.
        </h1>

        <p className="mt-6 text-base text-white/55 max-w-3xl mx-auto md:text-xl">
          El sistema inteligente de gestión empresarial diseñado para Latinoamérica.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={DEMO_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white text-black px-10 py-4 text-sm font-medium transition-colors duration-200 hover:bg-white/90"
          >
            Solicitar demo
          </a>
          <a
            href="#plans"
            className="rounded-full border border-white/30 px-8 py-4 text-sm font-medium transition-colors duration-200 hover:bg-white hover:text-black"
          >
            Ver planes
          </a>
        </div>
      </motion.div>
    </section>
  );
}
