"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center px-6 py-28 bg-black"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        className="mx-auto max-w-6xl"
      >
        <p className="mb-6 text-sm tracking-[0.35em] text-white/40 uppercase">
          ¿Qué es JTM?
        </p>

        <h2 className="max-w-5xl text-4xl font-semibold leading-tight tracking-tight md:text-7xl">
          JTM construye infraestructura digital inteligente para empresas listas
          para operar con claridad, velocidad y control.
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/60 md:text-2xl">
          Combinamos desarrollo de software, analítica de negocios, automatización
          y estrategia digital para ayudar a las empresas a migrar de procesos
          manuales a sistemas escalables.
        </p>
      </motion.div>
    </section>
  );
}
