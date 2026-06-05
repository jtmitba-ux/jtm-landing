"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { services } from "@/lib/constants";

// Presentation-only config — keyed by service.id from constants.ts
const SERVICE_CONFIG: Record<
  string,
  { logo: string; borderTop: string; radial: string }
> = {
  "jtm-os-card": {
    logo: "/logos/os-logo.png",
    borderTop:
      "linear-gradient(to right, transparent, rgba(30,58,95,0.95) 25%, rgba(30,58,95,0.95) 75%, transparent)",
    radial:
      "radial-gradient(ellipse at top left, rgba(30,58,95,0.40) 0%, transparent 65%)",
  },
  "jtm-ws": {
    logo: "/logos/ws-logo.png",
    borderTop:
      "linear-gradient(to right, transparent, rgba(255,255,255,0.22) 25%, rgba(255,255,255,0.22) 75%, transparent)",
    radial:
      "radial-gradient(ellipse at top left, rgba(255,255,255,0.07) 0%, transparent 65%)",
  },
  "jtm-creators": {
    logo: "/logos/creators-logo.png",
    borderTop:
      "linear-gradient(to right, transparent, rgba(139,105,20,0.85) 25%, rgba(139,105,20,0.85) 75%, transparent)",
    radial:
      "radial-gradient(ellipse at top left, rgba(139,105,20,0.18) 0%, transparent 65%)",
  },
};

export default function Services() {
  return (
    <section className="relative min-h-screen px-6 py-28 bg-[#030303]">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="mb-16"
        >
          <p className="mb-5 text-sm tracking-[0.35em] text-white/40 uppercase">
            Nuestros Servicios
          </p>
          <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-7xl">
            Tres divisiones. Una sola visión.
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
          {services.map((service) => {
            const config = SERVICE_CONFIG[service.id];
            return (
              <motion.article
                key={service.id}
                id={service.id}
                variants={fadeUp}
                whileHover={{ y: -8, transition: { duration: 0.3, ease: "easeOut" } }}
                className="group relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 transition-colors duration-300 hover:bg-white/[0.055]"
              >
                {/* Subtle radial accent */}
                {config && (
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{ background: config.radial }}
                    aria-hidden="true"
                  />
                )}

                {/* Top border accent — brightens on hover */}
                {config && (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: config.borderTop }}
                    aria-hidden="true"
                  />
                )}

                {/* Content */}
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    {/* Logo */}
                    {config && (
                      <div className="mb-6">
                        <Image
                          src={config.logo}
                          alt={service.title}
                          width={120}
                          height={54}
                          className="h-12 w-auto max-w-[120px] object-contain mix-blend-screen transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}

                    <h3 className="font-serif text-4xl">{service.title}</h3>
                    <p className="mt-4 text-sm uppercase tracking-[0.25em] text-white/40">
                      {service.subtitle}
                    </p>
                  </div>
                  <p className="mt-16 text-lg leading-relaxed text-white/60">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
