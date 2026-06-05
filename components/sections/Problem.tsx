"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

type Problem = {
  title: string;
  description: string;
  icon: ReactNode;
};

const PROBLEMS: Problem[] = [
  {
    title: "Datos fragmentados",
    description: "La información se fragmenta en múltiples herramientas que nunca sincronizan entre sí.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#8B2020"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <rect x="3" y="3" width="8" height="8" rx="1" />
        <rect x="13" y="3" width="8" height="8" rx="1" />
        <rect x="3" y="13" width="8" height="8" rx="1" />
        {/* 4th quadrant broken — X */}
        <line x1="14" y1="14" x2="20" y2="20" />
        <line x1="20" y1="14" x2="14" y2="20" />
      </svg>
    ),
  },
  {
    title: "Tiempo perdido",
    description: "Horas destinadas a consolidar manualmente información que debería generarse de forma automática.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#8B2020"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <circle cx="12" cy="12" r="9" />
        <polyline points="12,7 12,12 15,15" />
        <line x1="3.5" y1="3.5" x2="20.5" y2="20.5" />
      </svg>
    ),
  },
  {
    title: "Cero visibilidad",
    description: "La ausencia de visibilidad operativa impide detectar problemas antes de que impacten la operación.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#8B2020"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
        <line x1="3" y1="3" x2="21" y2="21" />
      </svg>
    ),
  },
  {
    title: "Procesos manuales",
    description: "Cada error humano cuesta dinero, tiempo y clientes.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#8B2020"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M9 17H7a5 5 0 0 1 0-10h2" />
        <path d="M15 7h2a5 5 0 0 1 0 10h-2" />
        <line x1="8.5" y1="12" x2="10.5" y2="12" />
        <line x1="13.5" y1="12" x2="15.5" y2="12" />
      </svg>
    ),
  },
  {
    title: "Decisiones a ciegas",
    description: "Sin información actualizada en tiempo real, cada decisión estratégica se toma con datos incompletos.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#8B2020"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <polyline points="3,5 3,21 21,21" />
        <polyline points="4,8 8,11 12,10 16,15 21,18" />
      </svg>
    ),
  },
  {
    title: "Sistemas desconectados",
    description:
      "Cada herramienta opera de forma aislada, generando inconsistencias, errores y pérdida de información crítica.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#8B2020"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <rect x="2" y="8" width="7" height="8" rx="1.5" />
        <rect x="15" y="8" width="7" height="8" rx="1.5" />
        {/* Broken connection — gap with X */}
        <line x1="9" y1="12" x2="11" y2="12" />
        <line x1="13" y1="12" x2="15" y2="12" />
        <line x1="11" y1="10" x2="13" y2="14" />
        <line x1="13" y1="10" x2="11" y2="14" />
      </svg>
    ),
  },
];

export default function Problem() {
  return (
    <section id="problem" className="relative overflow-hidden bg-black px-6 py-28">
      {/* Subtle red radial — signals problem/danger */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% 50%, rgba(120,20,20,0.12) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Part 1 — Diagnosis */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-20 text-center"
        >
          <p className="mb-6 text-sm tracking-[0.35em] text-white/40 uppercase">
            El Problema
          </p>
          <h2 className="mx-auto max-w-4xl font-serif text-5xl font-semibold tracking-tight md:text-7xl">
            Miles de empresas latinoamericanas siguen operando en el caos.
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/60">
            Operaciones fragmentadas, procesos manuales y sistemas desconectados frenan
            el crecimiento de miles de empresas en la región.
          </p>
        </motion.div>

        {/* Part 2 — Problem grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PROBLEMS.map((problem) => (
            <motion.div
              key={problem.title}
              variants={fadeUp}
              className="group rounded-lg border border-white/[0.08] bg-white/[0.03] p-6 transition-colors duration-300 hover:border-white/[0.15] hover:bg-white/[0.06]"
            >
              <div className="mb-4">{problem.icon}</div>
              <h3 className="mb-2 text-sm font-semibold text-white">
                {problem.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/50">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Part 3 — Pivot to the solution */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.3 }}
          className="mt-24 pt-20 text-center"
        >
          <div className="mx-auto mb-12 h-px w-24 bg-white/10" />
          <p className="mb-8 text-xs uppercase tracking-[0.4em] text-white/50">Eso cambia con</p>
          <Image
            src="/logos/jtm-logo.png"
            alt="JTM"
            width={480}
            height={218}
            className="mx-auto h-[120px] w-auto md:h-[140px]"
            style={{ filter: "drop-shadow(0 0 40px rgba(255,255,255,0.40))" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
