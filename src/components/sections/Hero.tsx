"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ParticleField } from "@/components/canvas/ParticleField";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Particle Canvas Background */}
      <ParticleField />

      {/* Decorative gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, var(--color-primary-300) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.15, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, var(--color-accent-200) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.2, 1], x: [0, -20, 0], y: [0, 20, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Content */}
      <div className="container-wide relative z-10 flex flex-col items-center text-center pt-32 pb-24">
        {/* Subtle badge */}
        <motion.div
          className="inline-flex items-center gap-2 rounded-full glass px-5 py-2 text-xs font-medium tracking-widest uppercase text-[var(--color-primary-600)] mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent-400)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent-500)]" />
          </span>
          Butik Psikoloji Kliniği — İstanbul
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          className="max-w-5xl mx-auto text-[clamp(2.8rem,5.5vw,5.5rem)] leading-[1.08] tracking-[-0.025em] text-[var(--color-neutral-900)] mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          Zihninizdeki{" "}
          <span className="gradient-text font-semibold">Dengeyi</span>
          <br />
          Birlikte Keşfedelim
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-lg md:text-xl text-[var(--color-neutral-600)] max-w-2xl mx-auto leading-relaxed mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          Uzman psikolog kadromuzla, bilimsel temelli terapi yaklaşımlarımızla
          ve şefkatli yaklaşımımızla yaşam yolculuğunuzda yanınızdayız.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <MagneticButton
            href="#iletisim"
            dataCursorText="Randevu Al"
            className="rounded-full bg-[var(--color-primary-500)] px-8 py-4 text-base font-semibold text-white shadow-xl shadow-[var(--color-primary-300)]/40 hover:bg-[var(--color-primary-600)] hover:shadow-2xl hover:shadow-[var(--color-primary-400)]/50 transition-all duration-300"
          >
            <span className="mr-2">✨</span> Ücretsiz Ön Görüşme
          </MagneticButton>

          <MagneticButton
            href="#hizmetler"
            dataCursorText="Keşfet"
            className="rounded-full border-2 border-[var(--color-primary-200)] px-8 py-4 text-base font-medium text-[var(--color-primary-700)] hover:bg-[var(--color-primary-50)] hover:border-[var(--color-primary-300)] transition-all duration-300"
          >
            Hizmetlerimizi Keşfedin
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.5, duration: 0.5 },
          y: { delay: 1.5, duration: 2, repeat: Infinity },
        }}
      >
        <div className="flex flex-col items-center gap-2 text-[var(--color-neutral-400)]">
          <span className="text-[10px] tracking-[0.35em] uppercase font-medium">Aşağı Kaydır</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 3v12M5 10l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
