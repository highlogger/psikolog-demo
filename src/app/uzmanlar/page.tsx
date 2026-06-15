"use client";

import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { motion } from "motion/react";
import { ParticleField } from "@/components/canvas/ParticleField";
import { TeamAvatar } from "@/components/visuals/TeamAvatars";
import { TherapyRoomIllustration } from "@/components/visuals/ClinicIllustration";

const TEAM_DETAILED = [
  {
    name: "Dr. Ayşe Yılmaz",
    title: "Klinik Psikolog, PhD",
    specialty: "Bireysel Terapi & EMDR",
    education: "Boğaziçi Üniversitesi - Klinik Psikoloji Doktora",
    experience: "15 yıl",
    approaches: ["BDT", "EMDR", "Şema Terapi", "Dinamik Psikoterapi"],
    bio: "Yetişkin bireysel terapi alanında 15 yıllık deneyime sahip olan Dr. Yılmaz, özellikle travma, anksiyete bozuklukları ve depresyon konularında uzmanlaşmıştır.",
    avatarKey: "ayse" as const,
  },
  {
    name: "Dr. Mehmet Kaya",
    title: "Psikiyatrist",
    specialty: "Erişkin Psikiyatrisi",
    education: "İstanbul Üniversitesi - Tıp Fakültesi",
    experience: "18 yıl",
    approaches: ["İlaç Tedavisi", "Psikoterapi", "Bütüncül Yaklaşım"],
    bio: "Erişkin psikiyatrisi alanında geniş deneyime sahip olan Dr. Kaya, ilaç tedavisi ve psikoterapiyi bütüncül bir yaklaşımla sunmaktadır.",
    avatarKey: "mehmet" as const,
  },
  {
    name: "Zeynep Demir",
    title: "Uzman Psikolog",
    specialty: "Çocuk & Ergen Terapisi",
    education: "ODTÜ - Gelişim Psikolojisi Yüksek Lisans",
    experience: "12 yıl",
    approaches: ["Oyun Terapisi", "Çocuk Merkezli", "Aile Danışmanlığı"],
    bio: "Çocuk ve ergen psikolojisi alanında uzmanlaşan Zeynep Demir, oyun terapisi ve aile danışmanlığı konularında derin bilgi birikimine sahiptir.",
    avatarKey: "zeynep" as const,
  },
  {
    name: "Ali Öztürk",
    title: "Uzman Psikolog",
    specialty: "Çift & Aile Terapisi",
    education: "Hacettepe Üniversitesi - Aile Danışmanlığı",
    experience: "14 yıl",
    approaches: ["EFT", "Gottman Metodu", "Sistemik Terapi"],
    bio: "Çift ve aile terapisi alanında EFT ve Gottman Metodu sertifikalarına sahip olan Ali Öztürk, ilişki sorunlarında çözüm odaklı yaklaşımıyla tanınmaktadır.",
    avatarKey: "ali" as const,
  },
];

export default function UzmanlarPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[var(--color-accent-50)] to-white">
          <ParticleField />
          <div className="container-narrow relative z-10 text-center pt-32 pb-16">
            <motion.span
              className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-primary-500)] mb-4"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            >
              Uzman Kadromuz
            </motion.span>
            <motion.h1
              className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] tracking-[-0.03em] text-[var(--color-neutral-900)] mb-6"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
            >
              Deneyimli & <span className="gradient-text font-semibold">Uzman</span> Ekip
            </motion.h1>
          </div>
        </section>

        {/* Team Detailed Grid */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {TEAM_DETAILED.map((member, i) => (
                <motion.div
                  key={i}
                  className="group flex flex-col md:flex-row gap-8 rounded-2xl border border-[var(--color-neutral-100)] p-8 hover:shadow-2xl transition-all duration-500"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  data-cursor-hover
                >
                  {/* Avatar */}
                  <div className="flex-shrink-0 w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden bg-gradient-to-br from-[var(--color-primary-100)] to-[var(--color-primary-50)]">
                    <TeamAvatar name={member.avatarKey} />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-[var(--color-neutral-900)] mb-1">
                      {member.name}
                    </h3>
                    <p className="text-[var(--color-primary-500)] font-medium text-sm mb-2">
                      {member.title}
                    </p>
                    <p className="text-[var(--color-accent-600)] text-xs font-medium mb-3">
                      {member.specialty}
                    </p>
                    <p className="text-[var(--color-neutral-600)] text-sm mb-3 leading-relaxed">
                      {member.bio}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {member.approaches.map((a) => (
                        <span key={a} className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                          {a}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4 text-xs text-[var(--color-neutral-400)]">
                      <span>🎓 {member.education}</span>
                      <span>⏱ {member.experience} deneyim</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Therapy Room Visual */}
        <section className="section-padding bg-[var(--surface-secondary)]">
          <div className="container-wide">
            <div className="max-w-2xl mx-auto">
              <TherapyRoomIllustration />
              <p className="text-center text-[var(--color-neutral-500)] text-sm mt-6">
                Kliniğimizde güvenli, konforlu ve profesyonel bir ortamda hizmet vermekteyiz.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
