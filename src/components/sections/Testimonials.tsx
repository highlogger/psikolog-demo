"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

const TESTIMONIALS = [
  {
    text: "Yıllardır çözemediğim kaygı problemlerim, Dr. Ayşe Hanım'ın EMDR terapisi sayesinde büyük ölçüde azaldı. Kendimi çok daha güçlü ve huzurlu hissediyorum. İyi ki bu kliniği tercih etmişim.",
    author: "Selin K.",
    info: "Bireysel Terapi Danışanı",
    rating: 5,
  },
  {
    text: "Eşimle aramızdaki iletişim problemleri neredeyse boşanma noktasına gelmişti. Çift terapisi sayesinde birbirimizi yeniden anlamaya başladık. Şimdi ilişkimiz hiç olmadığı kadar güçlü.",
    author: "Can & Elif M.",
    info: "Çift Terapisi Danışanları",
    rating: 5,
  },
  {
    text: "Oğlumun dikkat eksikliği ve okul sorunları için Zeynep Hanım'dan destek aldık. Oyun terapisi ile 6 ay içinde inanılmaz bir gelişme gösterdi. Öğretmenleri bile farkı hemen anladı.",
    author: "Merve T.",
    info: "Çocuk Terapisi - Ebeveyn",
    rating: 5,
  },
  {
    text: "Online terapi başlangıçta tereddütle yaklaştığım bir şeydi ama yoğun iş tempomda hayat kurtarıcı oldu. Seanslar yüz yüze terapi kadar etkili ve çok daha pratik.",
    author: "Burak A.",
    info: "Online Terapi Danışanı",
    rating: 5,
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextTestimonial = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 6000);
    return () => clearInterval(timer);
  }, [nextTestimonial]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <section id="yorumlar" className="section-padding relative bg-white overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[var(--color-primary-50)] opacity-20 -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[var(--color-accent-50)] opacity-20 translate-y-1/2 -translate-x-1/4" />

      <div className="container-narrow relative z-10 text-center">
        {/* Section Header */}
        <div className="mb-14">
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[var(--color-primary-100)] text-3xl mb-6 mx-auto"
            whileHover={{ rotate: -8, scale: 1.08 }}
          >
            💬
          </motion.div>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] tracking-[-0.02em] text-[var(--color-neutral-900)] mb-4">
            Danışanlarımızın{" "}
            <span className="gradient-text font-semibold">Deneyimleri</span>
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative min-h-[320px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex flex-col items-center"
            >
              {/* Quote icon */}
              <svg
                width="40"
                height="40"
                viewBox="0 0 48 48"
                fill="none"
                className="text-[var(--color-primary-200)] mb-7"
              >
                <path
                  d="M14 20h8L18 8h-8l4 12zm16 0h8L34 8h-8l4 12zM12 28c0 8 4 12 12 12-4-2-6-6-6-12h-6zm16 0c0 8 4 12 12 12-4-2-6-6-6-12h-6z"
                  fill="currentColor"
                />
              </svg>

              {/* Text */}
              <blockquote className="text-lg md:text-xl text-[var(--color-neutral-700)] leading-relaxed max-w-2xl mb-8 italic">
                &ldquo;{TESTIMONIALS[current].text}&rdquo;
              </blockquote>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: TESTIMONIALS[current].rating }).map((_, i) => (
                  <svg
                    key={i}
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="text-[var(--color-accent-400)]"
                  >
                    <path d="M8 1l1.88 4.77L15 6.35l-3.5 3.07.98 5.08L8 12.2l-4.48 2.3.98-5.08L1 6.35l5.12-.58L8 1z" />
                  </svg>
                ))}
              </div>

              {/* Author */}
              <p className="text-lg font-semibold text-[var(--color-neutral-900)]">
                {TESTIMONIALS[current].author}
              </p>
              <p className="text-sm text-[var(--color-neutral-500)]">
                {TESTIMONIALS[current].info}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-5 mt-10">
          <button
            onClick={prevTestimonial}
            className="w-11 h-11 rounded-full border border-[var(--color-neutral-200)] flex items-center justify-center text-[var(--color-neutral-400)] hover:text-[var(--color-primary-500)] hover:border-[var(--color-primary-300)] transition-all"
            aria-label="Önceki yorum"
            data-cursor-hover
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M12 5l-5 5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                aria-label={`${i + 1}. yorum`}
                data-cursor-hover
              >
                <motion.div
                  className="rounded-full"
                  animate={{
                    width: i === current ? 24 : 8,
                    height: 8,
                    backgroundColor: i === current ? "var(--color-primary-400)" : "var(--color-neutral-300)",
                  }}
                  transition={{ duration: 0.3 }}
                />
              </button>
            ))}
          </div>

          <button
            onClick={nextTestimonial}
            className="w-11 h-11 rounded-full border border-[var(--color-neutral-200)] flex items-center justify-center text-[var(--color-neutral-400)] hover:text-[var(--color-primary-500)] hover:border-[var(--color-primary-300)] transition-all"
            aria-label="Sonraki yorum"
            data-cursor-hover
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M8 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
