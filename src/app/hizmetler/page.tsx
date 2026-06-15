"use client";

import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { motion } from "motion/react";
import { ParticleField } from "@/components/canvas/ParticleField";

const ALL_SERVICES = [
  {
    icon: "🧠", title: "Bireysel Terapi",
    description: "Depresyon, anksiyete, panik atak, obsesif-kompulsif bozukluk, travma sonrası stres bozukluğu ve kişilik bozuklukları gibi konularda bilimsel temelli terapi yaklaşımları.",
    approaches: ["BDT", "EMDR", "Şema Terapi", "Dinamik Terapi"],
    sessions: "50 dakika / seans",
  },
  {
    icon: "💑", title: "Çift & Aile Terapisi",
    description: "İlişki çatışmaları, iletişim sorunları, aldatma, boşanma süreci ve aile içi dinamiklerde profesyonel destek.",
    approaches: ["EFT", "Gottman Metodu", "Sistemik Aile Terapisi"],
    sessions: "75 dakika / seans",
  },
  {
    icon: "👶", title: "Çocuk & Ergen Terapisi",
    description: "3-18 yaş arası çocuk ve ergenler için oyun terapisi, dikkat eksikliği, öğrenme güçlükleri, sınav kaygısı ve davranış sorunları.",
    approaches: ["Oyun Terapisi", "Çocuk Merkezli", "Ergen Danışmanlığı"],
    sessions: "45-50 dakika / seans",
  },
  {
    icon: "💻", title: "Online Terapi",
    description: "Güvenli video konferans platformları üzerinden, yüz yüze terapi kalitesinde psikolojik destek.",
    approaches: ["Görüntülü Terapi", "Telefonla Danışmanlık", "Hibrit Model"],
    sessions: "50 dakika / seans",
  },
  {
    icon: "🌿", title: "Mindfulness & Meditasyon",
    description: "Farkındalık temelli stres azaltma, nefes çalışmaları ve meditasyon ile zihinsel dinginlik ve duygusal denge.",
    approaches: ["MBSR", "Nefes Terapisi", "Beden Farkındalığı"],
    sessions: "60 dakika / seans",
  },
  {
    icon: "📋", title: "Psikolojik Değerlendirme",
    description: "Kapsamlı psikolojik test bataryaları ile tanı, değerlendirme ve raporlama hizmetleri.",
    approaches: ["MMPI", "Zeka Testleri", "Nöropsikolojik Testler"],
    sessions: "90-120 dakika / seans",
  },
];

export default function HizmetlerPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[var(--color-primary-50)] to-white">
          <ParticleField />
          <div className="container-narrow relative z-10 text-center pt-32 pb-16">
            <motion.span
              className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-primary-500)] mb-4"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            >
              Hizmetlerimiz
            </motion.span>
            <motion.h1
              className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] tracking-[-0.03em] text-[var(--color-neutral-900)] mb-6"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
            >
              Size Özel <span className="gradient-text font-semibold">Terapi</span> Çözümleri
            </motion.h1>
            <motion.p
              className="text-[var(--color-neutral-600)] text-lg max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            >
              Her birey benzersizdir. İhtiyaçlarınıza en uygun terapi yaklaşımını birlikte belirliyoruz.
            </motion.p>
          </div>
        </section>

        {/* Service Details */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {ALL_SERVICES.map((service, i) => (
                <motion.div
                  key={i}
                  className="group rounded-2xl border border-[var(--color-neutral-100)] p-8 hover:shadow-2xl hover:shadow-[var(--color-primary-100)]/30 hover:border-[var(--color-primary-200)] transition-all duration-500"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  data-cursor-hover data-cursor-text="Detay"
                >
                  <span className="text-4xl mb-4 block">{service.icon}</span>
                  <h3 className="text-xl font-semibold text-[var(--color-neutral-900)] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[var(--color-neutral-600)] text-[0.9375rem] mb-5 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.approaches.map((a) => (
                      <span key={a} className="text-xs px-2.5 py-1 rounded-full bg-[var(--color-primary-50)] text-[var(--color-primary-600)] font-medium">
                        {a}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-[var(--color-neutral-400)]">⏱ {service.sessions}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
