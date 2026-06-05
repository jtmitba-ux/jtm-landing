"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp, slideInRight, staggerContainer } from "@/lib/animations";

type TagVariant = "default" | "gold" | "green";

type Credential = {
  label: string;
  text: string;
  subtext: string;
  tag: string;
  tagVariant: TagVariant;
  icon: ReactNode;
};

function tagClass(variant: TagVariant): string {
  switch (variant) {
    case "gold":
      return "border border-[rgba(212,160,23,0.3)] bg-[rgba(139,105,20,0.2)] text-[#D4A017]";
    case "green":
      return "border border-[rgba(74,222,128,0.2)] bg-[rgba(20,83,45,0.3)] text-green-400";
    default:
      return "bg-white/[0.08] text-white/60";
  }
}

const CREDENTIALS: Credential[] = [
  {
    label: "Formación Académica",
    text: "Iowa State University",
    subtext: "Ivy College of Business · Cum Laude",
    tag: "Entrepreneurship & MIS",
    tagVariant: "default",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 flex-shrink-0 text-white/60"
      >
        <path d="M12 3L22 8L12 13L2 8L12 3z" />
        <path d="M7 10.5v4c0 1.5 2.24 2.5 5 2.5s5-1 5-2.5v-4" />
        <line x1="22" y1="8" x2="22" y2="15" />
      </svg>
    ),
  },
  {
    label: "Reconocimiento",
    text: "Commencement Speaker",
    subtext: "Fall 2025 · Iowa State University",
    tag: "Distinción académica",
    tagVariant: "gold",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 flex-shrink-0 text-white/60"
      >
        <rect x="9" y="2" width="6" height="11" rx="3" />
        <path d="M5 13a7 7 0 0 0 14 0" />
        <line x1="12" y1="20" x2="12" y2="22" />
        <line x1="9" y1="22" x2="15" y2="22" />
      </svg>
    ),
  },
  {
    label: "Base de Operaciones",
    text: "Lima, Perú",
    subtext: "Enfocado en el mercado latinoamericano",
    tag: "Fundado 2024",
    tagVariant: "default",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 flex-shrink-0 text-white/60"
      >
        <path d="M12 2a7 7 0 0 0-7 7c0 5.5 7 13 7 13s7-7.5 7-13a7 7 0 0 0-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    label: "Primer Cliente",
    text: "Grupo Inmunimed",
    subtext: "Clínica · Lima, Perú",
    tag: "Cliente activo",
    tagVariant: "green",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 flex-shrink-0 text-white/60"
      >
        <rect x="2" y="8" width="20" height="13" rx="1" />
        <path d="M8 21v-5h3v5M13 21v-5h3v5" />
        <rect x="7" y="11" width="3" height="3" />
        <rect x="14" y="11" width="3" height="3" />
        <path d="M7 4l5-2 5 2v4H7z" />
      </svg>
    ),
  },
];

export default function Founder() {
  return (
    <section id="founder" className="relative overflow-hidden bg-black px-6 py-28">
      {/* Subtle navy radial — right-side ambience */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 80% 50%, rgba(10,22,40,0.65) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-5 lg:items-start">

          {/* ── Left: narrative (3/5 = 60%) ── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-3"
          >
            <motion.p
              variants={fadeUp}
              className="mb-4 text-sm tracking-[0.35em] text-white/40 uppercase"
            >
              El Fundador
            </motion.p>

            {/* Decorative line between eyebrow and title */}
            <motion.div
              variants={fadeUp}
              className="mb-6 h-px w-[60px] bg-white/10"
            />

            <motion.h2
              variants={fadeUp}
              className="mb-8 font-serif text-5xl font-semibold italic tracking-tight md:text-7xl"
            >
              Construido desde adentro.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mb-8 text-lg leading-relaxed text-white/80"
            >
              Todo empezó en un laboratorio clínico en Lima. Procesos críticos
              coordinados por WhatsApp. Inventario en Excel. Historiales en papel.
              Joaquín González vio ese problema de cerca, y decidió resolverlo.
            </motion.p>

            {/* Quote — gradient left border */}
            <motion.blockquote
              variants={fadeUp}
              className="relative my-10 pl-7"
            >
              <div
                className="absolute left-0 top-0 h-full w-[3px] rounded-full"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(255,255,255,0.40) 0%, transparent 100%)",
                }}
                aria-hidden="true"
              />
              <p className="font-serif italic text-lg leading-relaxed text-white/70 md:text-xl">
                "Las empresas latinoamericanas no necesitan adaptarse a software
                extranjero. Necesitan software construido para ellas."
              </p>
              <footer className="mt-4 text-sm text-white/40">
                — Joaquín González, CEO
              </footer>
            </motion.blockquote>

            <motion.p
              variants={fadeUp}
              className="mb-6 text-base leading-relaxed text-white/60"
            >
              Viajó a Iowa State University, Ivy College of Business, donde se
              graduó cum laude en Entrepreneurship y Management Information Systems.
              Fue nombrado Commencement Speaker del Fall 2025, reconocimiento
              reservado para quien mejor encarna los valores de la institución.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mb-10 text-lg leading-relaxed text-white/80"
            >
              Hoy, desde Lima, Joaquín lidera JTM con una convicción simple: las
              empresas latinoamericanas merecen la misma tecnología que usan las
              empresas del primer mundo.
            </motion.p>

            <motion.a
              variants={fadeUp}
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm text-white/70 transition-colors duration-200 hover:bg-white hover:text-black"
            >
              Conocer el equipo →
            </motion.a>
          </motion.div>

          {/* ── Right: credentials (2/5 = 40%) — horizontal scroll on mobile ── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex overflow-x-auto gap-4 pb-3 lg:col-span-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {CREDENTIALS.map((cred) => (
              <motion.div
                key={cred.label}
                variants={slideInRight}
                className="min-w-[260px] flex-shrink-0 rounded-[10px] border border-white/[0.08] bg-white/[0.03] px-5 pb-4 pt-4 lg:min-w-0"
              >
                {/* Label row */}
                <div className="mb-3 flex items-center gap-2">
                  {cred.icon}
                  <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-white/30">
                    {cred.label}
                  </p>
                </div>

                {/* Main text — larger for hierarchy */}
                <p className="mb-2 text-base font-semibold text-white">
                  {cred.text}
                </p>

                {/* Subtext + tag on same line */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <p className="text-xs leading-snug text-white/50">{cred.subtext}</p>
                  <span
                    className={`inline-flex flex-shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${tagClass(cred.tagVariant)}`}
                  >
                    {cred.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
