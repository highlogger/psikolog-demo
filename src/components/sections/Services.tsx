"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { MindIcon, HeartIcon, GrowthIcon, ShieldIcon, StarIcon, ChatIcon } from "@/components/visuals/TherapeuticIcons";

const SERVICES = [
  {
    Icon: MindIcon,
    title: "Bireysel Terapi",
    description:
      "Depresyon, anksiyete, stres, travma ve kişisel gelişim alanlarında BDT, EMDR ve şema terapi yaklaşımlarıyla bireysel destek.",
    gradient: "from-emerald-50/80 to-green-50/40",
    border: "border-emerald-200/60",
    iconBg: "bg-emerald-50",
  },
  {
    Icon: HeartIcon,
    title: "Çift & Aile Terapisi",
    description:
      "İlişki sorunları, iletişim problemleri, boşanma süreci ve aile içi dinamiklerde profesyonel arabuluculuk ve terapi desteği.",
    gradient: "from-amber-50/80 to-yellow-50/40",
    border: "border-amber-200/60",
    iconBg: "bg-amber-50",
  },
  {
    Icon: StarIcon,
    title: "Çocuk & Ergen Terapisi",
    description:
      "Oyun terapisi, dikkat eksikliği, okul sorunları, sınav kaygısı ve ergenlik dönemi zorluklarında uzman çocuk psikoloğu desteği.",
    gradient: "from-sky-50/80 to-blue-50/40",
    border: "border-sky-200/60",
    iconBg: "bg-sky-50",
  },
  {
    Icon: ChatIcon,
    title: "Online Terapi",
    description:
      "Nerede olursanız olun, güvenli ve gizli online platformlar üzerinden profesyonel psikolojik danışmanlık hizmeti.",
    gradient: "from-violet-50/80 to-purple-50/40",
    border: "border-violet-200/60",
    iconBg: "bg-violet-50",
  },
  {
    Icon: GrowthIcon,
    title: "Mindfulness & Meditasyon",
    description:
      "Stres yönetimi, farkındalık temelli stres azaltma (MBSR) ve nefes çalışmaları ile zihinsel dinginlik kazanın.",
    gradient: "from-teal-50/80 to-cyan-50/40",
    border: "border-teal-200/60",
    iconBg: "bg-teal-50",
  },
  {
    Icon: ShieldIcon,
    title: "Psikolojik Değerlendirme",
    description:
      "MMPI, zeka testleri, dikkat testleri ve nöropsikolojik değerlendirme bataryaları ile kapsamlı tanı ve raporlama.",
    gradient: "from-rose-50/80 to-pink-50/40",
    border: "border-rose-200/60",
    iconBg: "bg-rose-50",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });
  const { Icon } = service;

  return (
    <motion.div
      ref={cardRef}
      className={`group relative overflow-hidden rounded-2xl bg-white p-8 border ${service.border} transition-all duration-500 hover:shadow-2xl hover:shadow-[var(--color-primary-100)]/30 hover:-translate-y-1 hover:border-[var(--color-primary-200)]`}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      data-cursor-hover
      data-cursor-text="Detay"
    >
      {/* Gradient overlay on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />

      <div className="relative z-10">
        {/* Custom SVG Icon */}
        <motion.div
          className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${service.iconBg} mb-5`}
          whileHover={{ scale: 1.1, rotate: -3 }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
        >
          <div className="w-9 h-9">
            <Icon />
          </div>
        </motion.div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-[var(--color-neutral-900)] mb-3 group-hover:text-[var(--color-primary-700)] transition-colors">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-[var(--color-neutral-600)] leading-relaxed text-[0.9375rem]">
          {service.description}
        </p>

        {/* Arrow */}
        <div className="mt-5 flex items-center gap-1.5 text-[var(--color-primary-500)] text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
          <span>Detaylı Bilgi</span>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path
              d="M6 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="hizmetler"
      ref={sectionRef}
      className="section-padding relative bg-[var(--surface-secondary)]"
    >
      <div className="container-wide">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-primary-500)] mb-4">
            Hizmetlerimiz
          </span>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] tracking-[-0.02em] text-[var(--color-neutral-900)] mb-5">
            Size Nasıl{" "}
            <span className="gradient-text font-semibold">Yardımcı</span>{" "}
            Olabiliriz?
          </h2>
          <p className="text-[var(--color-neutral-600)] max-w-2xl mx-auto text-lg leading-relaxed">
            Her bireyin ihtiyacına özel, bilimsel temelli ve etik değerlere
            bağlı terapi hizmetleri sunuyoruz.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>
      </div>

      {/* Decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-primary-200)] to-transparent opacity-40" />
    </section>
  );
}
