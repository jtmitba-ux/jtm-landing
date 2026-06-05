"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { works } from "@/lib/constants";

export default function Works() {
  return (
    <section className="min-h-screen bg-black px-6 py-28">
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
            Collabs
          </p>
          <h2 className="max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
            Construido con empresas listas para moverse diferente.
          </h2>
        </motion.div>

        {/* Cards — staggered */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-2"
        >
          {works.map((work) => (
            <motion.article
              key={work.title}
              id={work.anchorId}
              variants={fadeUp}
              whileHover={{
                y: -8,
                transition: { duration: 0.35, ease: "easeOut" },
              }}
              className="group relative min-h-[580px] overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#050505] transition-colors duration-500 hover:border-white/[0.22]"
            >
              {/* ── Background: giant ghosted partner logo ── */}
              <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
                aria-hidden="true"
              >
                <Image
                  src={work.logo}
                  alt=""
                  width={640}
                  height={360}
                  className="w-[78%] h-auto object-contain opacity-[0.11] transition-transform duration-700 ease-out group-hover:scale-110 select-none"
                />
              </div>

              {/* ── Gradient overlays — preserve text readability ── */}
              <div
                className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/20 to-black/88"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,#0A1628_0%,transparent_60%)] opacity-75"
                aria-hidden="true"
              />

              {/* ── Foreground content ── */}
              <div className="relative z-10 flex min-h-[580px] flex-col justify-between p-8 md:p-10">
                <div>
                  {/* Logo composition: Partner × JTM */}
                  <div className="mb-8 flex items-center gap-4">
                    <Image
                      src={work.logo}
                      alt={work.partner}
                      width={120}
                      height={54}
                      className="h-10 w-auto max-w-[120px] object-contain"
                    />
                    <span
                      className="select-none text-lg text-white/20"
                      aria-hidden="true"
                    >
                      ×
                    </span>
                    <Image
                      src="/logos/jtm-logo.png"
                      alt="JTM"
                      width={90}
                      height={41}
                      className="h-8 w-auto max-w-[90px] object-contain"
                    />
                  </div>

                  {/* Eyebrow label */}
                  <p className="mb-3 text-xs tracking-[0.35em] text-white/40 uppercase">
                    Collab
                  </p>

                  {/* Title — small, secondary to logos */}
                  <p className="mb-6 text-xs font-medium uppercase tracking-[0.18em] text-white/35">
                    {work.title}
                  </p>

                  {/* Description */}
                  <p className="max-w-md text-base leading-relaxed text-white/58 md:text-lg">
                    {work.description}
                  </p>
                </div>

                {/* CTA */}
                <a
                  href={work.href}
                  className="mt-12 inline-flex w-fit rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition-colors duration-200 hover:bg-white/90"
                >
                  Conocer más
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
