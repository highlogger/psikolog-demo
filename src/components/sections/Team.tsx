"use client";

import { motion } from "motion/react";
import { TeamAvatar } from "@/components/visuals/TeamAvatars";

const TEAM = [
  {
    name: "Dr. Ayşe Yılmaz",
    title: "Klinik Psikolog, PhD",
    specialty: "Bireysel Terapi & EMDR",
    avatarKey: "ayse" as const,
    textColor: "text-[var(--color-primary-600)]",
    gradient: "from-[var(--color-primary-100)] to-[var(--color-primary-50)]",
  },
  {
    name: "Dr. Mehmet Kaya",
    title: "Psikiyatrist",
    specialty: "Erişkin Psikiyatrisi",
    avatarKey: "mehmet" as const,
    textColor: "text-[var(--color-accent-600)]",
    gradient: "from-[var(--color-accent-100)] to-[var(--color-accent-50)]",
  },
  {
    name: "Zeynep Demir",
    title: "Uzman Psikolog",
    specialty: "Çocuk & Ergen Terapisi",
    avatarKey: "zeynep" as const,
    textColor: "text-sky-600",
    gradient: "from-sky-100 to-sky-50",
  },
  {
    name: "Ali Öztürk",
    title: "Uzman Psikolog",
    specialty: "Çift & Aile Terapisi",
    avatarKey: "ali" as const,
    textColor: "text-violet-600",
    gradient: "from-violet-100 to-violet-50",
  },
];

function TeamCard({ member, index }: { member: (typeof TEAM)[0]; index: number }) {
  return (
    <motion.div
      className="group cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      data-cursor-hover
      data-cursor-text="Profil"
    >
      <div className="relative rounded-2xl overflow-hidden bg-white border border-[var(--color-neutral-100)] transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2">
        {/* Avatar Area with custom illustration */}
        <div className={`relative aspect-[3/4] bg-gradient-to-br ${member.gradient} overflow-hidden`}>
          <TeamAvatar name={member.avatarKey} size="lg" />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-neutral-950)]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-6 z-10">
            <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
              <p className="text-white text-sm font-medium">{member.name} ile tanışın</p>
              <p className="text-white/60 text-xs mt-1">Detaylı profil →</p>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="p-6 text-center">
          <h3 className="text-lg font-semibold text-[var(--color-neutral-900)] mb-1 group-hover:text-[var(--color-primary-600)] transition-colors">
            {member.name}
          </h3>
          <p className={`text-sm font-medium mb-1 ${member.textColor}`}>
            {member.title}
          </p>
          <p className="text-xs text-[var(--color-neutral-500)]">
            {member.specialty}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function Team() {
  return (
    <section id="uzmanlar" className="section-padding relative bg-[var(--surface-secondary)]">
      <div className="container-wide">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-primary-500)] mb-4">
            Uzman Kadromuz
          </span>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] tracking-[-0.02em] text-[var(--color-neutral-900)] mb-5">
            Alanında{" "}
            <span className="gradient-text font-semibold">Uzman</span>{" "}
            Psikologlar
          </h2>
          <p className="text-[var(--color-neutral-600)] max-w-2xl mx-auto text-lg leading-relaxed">
            Her biri kendi alanında en az 10 yıl deneyime sahip, sürekli eğitim
            alan ve etik değerlere bağlı uzman kadromuzla tanışın.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {TEAM.map((member, i) => (
            <TeamCard key={i} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
