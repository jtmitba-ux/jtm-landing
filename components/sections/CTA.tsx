"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { DEMO_LINK } from "@/lib/constants";

export default function CTA() {
  return (
    <section
      id="demo"
      className="relative flex min-h-screen items-center justify-center bg-black px-6 py-28 text-center"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,#0A1628_0%,#000000_55%)] opacity-70"
        aria-hidden="true"
      />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="relative z-10 max-w-5xl"
      >
        <p className="mb-8 text-sm tracking-[0.4em] text-white/40 uppercase">
          JTM IT & Business Analytics
        </p>

        <h2 className="text-5xl font-semibold tracking-tight md:text-8xl">
          ¿Listo para transformar tu operación?
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/60 md:text-2xl">
          Construye hoy el sistema que tu empresa necesitaba desde hace años.
        </p>

        <a
          href={DEMO_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex rounded-full bg-white px-9 py-4 text-sm font-medium text-black transition-colors duration-200 hover:bg-white/90"
        >
          Solicitar demo
        </a>
      </motion.div>
    </section>
  );
}
