"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CalmGeometry } from "@/components/three/CalmGeometry";

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);

  return (
    <section
      id="iletisim"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-[var(--color-primary-900)]"
    >
      {/* 3D Background */}
      <CalmGeometry />

      {/* Gradient overlays */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-[var(--color-primary-900)] via-[var(--color-primary-900)]/95 to-[var(--color-primary-800)]"
        style={{ scale: bgScale }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.06),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.04),transparent_60%)]" />

      {/* Content */}
      <div className="container-narrow relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-5 py-2 text-xs font-medium tracking-[0.2em] uppercase text-[var(--color-accent-300)] mb-8 border border-white/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent-400)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent-300)]" />
            </span>
            İlk Adımı Atın
          </div>

          {/* Headline */}
          <h2 className="text-[clamp(2rem,4.5vw,3.8rem)] tracking-[-0.02em] text-white mb-6 leading-[1.08]">
            Daha İyi Bir Yaşam{" "}
            <span className="text-[var(--color-accent-300)]">Bir Adım Uzakta</span>
          </h2>

          <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Ücretsiz 15 dakikalık ön görüşme ile ihtiyaçlarınızı konuşalım ve
            size en uygun terapi planını birlikte oluşturalım.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <MagneticButton
              dataCursorText="Hemen Ara"
              className="rounded-full bg-[var(--color-accent-500)] px-8 py-4 text-base font-semibold text-[var(--color-neutral-950)] shadow-xl shadow-[var(--color-accent-500)]/25 hover:bg-[var(--color-accent-400)] hover:shadow-2xl hover:shadow-[var(--color-accent-400)]/40 transition-all duration-300"
            >
              <span className="mr-2">📞</span> Hemen Ara: 0212 555 00 00
            </MagneticButton>

            <MagneticButton
              dataCursorText="WhatsApp"
              className="rounded-full border-2 border-white/20 px-8 py-4 text-base font-medium text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
            >
              <span className="mr-2">💬</span> WhatsApp&apos;tan Yazın
            </MagneticButton>
          </div>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: "📍", title: "Adres", text: "Bağdat Caddesi No:123\nKadıköy, İstanbul" },
              { icon: "🕐", title: "Çalışma Saatleri", text: "Pazartesi - Cumartesi\n09:00 - 20:00" },
              { icon: "📧", title: "E-posta", text: "info@icdenge.com\nrandevu@icdenge.com" },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                whileHover={{ backgroundColor: "rgba(255,255,255,0.1)", scale: 1.02 }}
                data-cursor-hover
              >
                <span className="text-2xl mb-3 block">{item.icon}</span>
                <p className="text-white/60 text-[10px] tracking-[0.2em] uppercase mb-2 font-medium">
                  {item.title}
                </p>
                <p className="text-white/85 text-sm whitespace-pre-line leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
