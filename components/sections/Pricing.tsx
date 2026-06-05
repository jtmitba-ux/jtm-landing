"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { plans, DEMO_LINK } from "@/lib/constants";

export default function Pricing() {
  return (
    <section
      id="plans"
      className="min-h-screen bg-[#030303] px-6 py-28 text-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="mb-16 text-center"
        >
          <p className="mb-5 text-sm tracking-[0.35em] text-white/40 uppercase">
            Planes
          </p>
          <h2 className="text-5xl font-semibold tracking-tight md:text-7xl">
            Elige tu nivel de operación.
          </h2>
        </motion.div>

        {/* Cards — staggered */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {plans.map((plan) => (
            <motion.article
              key={plan.name}
              variants={fadeUp}
              className={`flex flex-col rounded-[2rem] border p-8 ${
                plan.recommended
                  ? "border-white bg-white text-black"
                  : "border-white/10 bg-white/[0.03] text-white"
              }`}
            >
              {plan.recommended && (
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em]">
                  Recomendado
                </p>
              )}

              <h3 className="text-3xl font-semibold">{plan.name}</h3>
              <p className="mt-4 text-5xl font-semibold">{plan.price}</p>
              <p
                className={`mt-2 text-sm ${
                  plan.recommended ? "text-black/50" : "text-white/40"
                }`}
              >
                Desde / mes
              </p>

              <div className="mt-8 flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className={`border-t pt-4 text-sm ${
                      plan.recommended
                        ? "border-black/10 text-black/70"
                        : "border-white/10 text-white/60"
                    }`}
                  >
                    {feature}
                  </div>
                ))}
              </div>

              <a
                href={DEMO_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-10 inline-flex w-full items-center justify-center rounded-full py-3 text-sm font-medium transition-colors duration-200 ${
                  plan.recommended
                    ? "bg-black text-white hover:bg-black/80"
                    : "border border-white/20 text-white/80 hover:bg-white hover:text-black"
                }`}
              >
                Solicitar demo
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
