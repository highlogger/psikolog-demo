"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ClinicIllustration } from "@/components/visuals/ClinicIllustration";

const STATS = [
  { value: "15+", label: "Yıl Deneyim" },
  { value: "5000+", label: "Mutlu Danışan" },
  { value: "8", label: "Uzman Psikolog" },
  { value: "12", label: "Terapi Alanı" },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1.03, 0.97]);
  const textY = useTransform(scrollYProgress, [0, 0.4, 1], [50, 0, -30]);

  return (
    <section
      id="hakkimizda"
      ref={sectionRef}
      className="section-padding relative bg-white overflow-hidden"
    >
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side — SVGs Clinic Illustration */}
          <motion.div className="relative" style={{ scale: imageScale }}>
            <ClinicIllustration />
          </motion.div>

          {/* Text Side */}
          <motion.div style={{ y: textY }}>
            <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-primary-500)] mb-4">
              Hakkımızda
            </span>
            <h2 className="text-[clamp(2rem,4vw,3.2rem)] tracking-[-0.02em] text-[var(--color-neutral-900)] mb-6 leading-[1.1]">
              Bilimsel Temelli,{" "}
              <span className="gradient-text font-semibold">İnsan Odaklı</span>{" "}
              Yaklaşım
            </h2>

            <div className="space-y-4 text-[var(--color-neutral-700)] leading-relaxed">
              <p>
                Kliniğimiz, 2010 yılından bu yana İstanbul&apos;un en köklü
                psikolojik danışmanlık merkezlerinden biri olarak hizmet vermektedir.
                Her biri kendi alanında uzmanlaşmış psikolog kadromuzla, danışanlarımıza
                bilimsel temelli ve etik değerlere bağlı terapi hizmetleri sunuyoruz.
              </p>
              <p>
                Bilişsel Davranışçı Terapi (BDT), EMDR, Şema Terapi, Dinamik
                Psikoterapi ve Mindfulness temelli yaklaşımları kullanarak her
                bireyin kendine özgü ihtiyaçlarına uygun tedavi planları
                oluşturuyoruz.
              </p>
              <p>
                Amacımız; güvenli, yargılayıcı olmayan ve şefkatli bir ortamda
                danışanlarımızın kendi iç dengesini bulmasına rehberlik etmek.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-10 border-t border-[var(--color-neutral-100)]">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <p className="text-2xl md:text-3xl font-bold text-[var(--color-primary-600)]">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[var(--color-neutral-500)] mt-1 tracking-wide">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
