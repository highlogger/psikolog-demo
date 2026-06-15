"use client";

import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { motion } from "motion/react";
import { ParticleField } from "@/components/canvas/ParticleField";
import { ClinicIllustration, TherapyRoomIllustration } from "@/components/visuals/ClinicIllustration";

const VALUES = [
  { icon: "🤝", title: "Güven & Gizlilik", description: "Danışan bilgilerinin gizliliği en temel etik prensibimizdir. Tüm görüşmeler yasal gizlilik çerçevesinde korunur." },
  { icon: "🔬", title: "Bilimsel Yaklaşım", description: "Kanıta dayalı terapi yöntemleri kullanır, güncel bilimsel gelişmeleri yakından takip ederiz." },
  { icon: "💚", title: "Şefkatli Ortam", description: "Yargılayıcı olmayan, empatik ve destekleyici bir terapi ortamı sunarız." },
  { icon: "🎯", title: "Bireye Özel Tedavi", description: "Her danışanın benzersiz olduğuna inanır, kişiye özel tedavi planları oluştururuz." },
];

export default function HakkimizdaPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[var(--color-primary-50)] to-white">
          <ParticleField />
          <div className="container-narrow relative z-10 text-center pt-32 pb-16">
            <motion.span
              className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-primary-500)] mb-4"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            >
              Hakkımızda
            </motion.span>
            <motion.h1
              className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] tracking-[-0.03em] text-[var(--color-neutral-900)] mb-6"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
            >
              Kliniğimizin <span className="gradient-text font-semibold">Hikayesi</span>
            </motion.h1>
          </div>
        </section>

        {/* Story + Clinic Illustration */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              <div className="space-y-6 text-[var(--color-neutral-700)] leading-relaxed">
                <p className="text-xl text-[var(--color-neutral-900)] font-semibold">
                  İçDenge Psikoloji Kliniği, 2010 yılında Dr. Ayşe Yılmaz
                  tarafından, danışanlarına bilimsel temelli, etik ve şefkatli
                  psikolojik hizmet sunma vizyonuyla kuruldu.
                </p>
                <p>
                  Kurulduğu günden bu yana binlerce danışana hizmet veren
                  kliniğimiz, alanında uzman kadrosuyla İstanbul&apos;un en
                  güvenilir psikolojik danışmanlık merkezlerinden biri haline
                  geldi. Bilişsel Davranışçı Terapi (BDT), EMDR, Şema Terapi
                  ve Mindfulness temelli yaklaşımları bütüncül bir anlayışla
                  sunuyoruz.
                </p>
                <p>
                  Modern yaşamın getirdiği zorluklarla baş etmenize yardımcı
                  olmak, duygusal iyilik halinizi güçlendirmek ve potansiyelinizi
                  gerçekleştirmenize destek olmak için buradayız.
                </p>
              </div>
              <ClinicIllustration />
            </div>

            {/* Values */}
            <div className="mt-20">
              <h2 className="text-[clamp(2rem,4vw,3rem)] text-center text-[var(--color-neutral-900)] mb-12">
                Değerlerimiz
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {VALUES.map((v, i) => (
                  <motion.div
                    key={i}
                    className="rounded-2xl border border-[var(--color-neutral-100)] p-6 hover:shadow-lg transition-all duration-300"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    data-cursor-hover
                  >
                    <span className="text-3xl mb-3 block">{v.icon}</span>
                    <h3 className="text-lg font-semibold text-[var(--color-neutral-900)] mb-2">{v.title}</h3>
                    <p className="text-sm text-[var(--color-neutral-600)]">{v.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Therapy Room */}
            <div className="mt-20 max-w-2xl mx-auto">
              <TherapyRoomIllustration />
              <p className="text-center text-[var(--color-neutral-500)] text-sm mt-6">
                Sıcak ve profesyonel terapi ortamımızda kendinizi evinizde hissedin.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
