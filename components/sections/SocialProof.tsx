"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

type MetricDef = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

const METRICS: MetricDef[] = [
  { value: 87, suffix: "%", label: "Satisfacción de clientes" },
  { value: 83, suffix: "%", label: "Tasa de adopción" },
  { value: 40, suffix: "%", label: "Reducción en tiempo operativo" },
  { value: 12, suffix: "+", label: "Módulos en JTM OS" },
];

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

// Border-right logic for a 4-col (lg) / 2-col (sm) grid
function getBorderClass(i: number): string {
  if (i === 3) return ""; // last in both layouts
  if (i === 1) return "lg:border-r lg:border-white/[0.08]"; // last in sm row, 2nd in lg row
  return "sm:border-r sm:border-white/[0.08]"; // items 0 and 2: border in sm and lg
}

export default function SocialProof() {
  const [counts, setCounts] = useState<number[]>(METRICS.map(() => 0));
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const duration = 2000;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutCubic(progress);

            setCounts(METRICS.map((m) => Math.round(m.value * eased)));

            if (progress < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="social-proof"
      className="relative overflow-hidden bg-black px-6 py-28"
    >
      {/* Subtle green radial — signals success/validation */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(10,50,30,0.15) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Part 1 — Eyebrow + Titular + Subtítulo */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-20 text-center"
        >
          <p className="mb-6 text-sm tracking-[0.35em] text-white/40 uppercase">
            Resultados Reales
          </p>
          <h2 className="mx-auto max-w-3xl font-serif text-5xl font-semibold tracking-tight md:text-7xl">
            Números que hablan por sí solos.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/55">
            Empresas reales. Operaciones reales. Resultados medibles.
          </p>
        </motion.div>

        {/* Part 2 — Metrics grid (4 columns) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          {METRICS.map((metric, i) => (
            <motion.div
              key={metric.label}
              variants={fadeUp}
              className={`px-8 py-12 text-center ${getBorderClass(i)}`}
            >
              <div className="flex items-baseline justify-center gap-1">
                {metric.prefix && (
                  <span className="text-3xl font-bold text-white/55 md:text-4xl">
                    {metric.prefix}
                  </span>
                )}
                <span className="tabular-nums text-5xl font-bold text-white md:text-6xl">
                  {counts[i]}
                </span>
                {metric.suffix && (
                  <span className="text-3xl font-bold text-white/55 md:text-4xl">
                    {metric.suffix}
                  </span>
                )}
              </div>
              <p className="mx-auto mt-3 max-w-[140px] text-sm leading-snug text-white/45">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Part 3 — Clientes */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-20 border-y border-white/[0.06] bg-white/[0.02] py-14"
        >
          <p className="mb-12 text-center text-xs tracking-[0.35em] text-white/40 uppercase">
            Confían en JTM
          </p>
          <div className="flex flex-col items-center gap-10 md:flex-row md:justify-center md:gap-16">
            <Image
              src="/logos/ysique-logo.png"
              alt="YSIQUE"
              width={320}
              height={160}
              className="h-40 w-auto object-contain brightness-0 invert opacity-50 transition-opacity duration-300 hover:opacity-90"
            />
            <Image
              src="/logos/kinjo-logo.png"
              alt="KINJO"
              width={320}
              height={160}
              className="h-40 w-auto object-contain brightness-0 invert opacity-50 transition-opacity duration-300 hover:opacity-90"
            />
            <Image
              src="/logos/inmunimed-logo.png"
              alt="Grupo Inmunimed"
              width={320}
              height={160}
              className="h-40 w-auto object-contain brightness-0 invert opacity-50 transition-opacity duration-300 hover:opacity-90"
            />
          </div>
        </motion.div>

        {/* Part 4 — Testimonio */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          className="text-center"
        >
          <div className="mx-auto mb-8 h-px w-10 bg-white/20" />
          <p className="mx-auto max-w-xl font-serif italic text-xl leading-relaxed text-white/75 md:text-2xl">
            "JTM transformó completamente la forma en que gestionamos nuestros
            procesos. Lo que antes tomaba horas, ahora es automático."
          </p>
          <p className="mt-5 text-xs tracking-[0.25em] text-white/40">
            — Grupo Inmunimed · Lima, Perú
          </p>
        </motion.div>
      </div>
    </section>
  );
}
