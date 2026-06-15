"use client";

import { useState } from "react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { motion } from "motion/react";
import { ParticleField } from "@/components/canvas/ParticleField";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function IletisimPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: "", email: "", phone: "", service: "", message: "" });
  };

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[40vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[var(--color-primary-50)] to-white">
          <ParticleField />
          <div className="container-narrow relative z-10 text-center pt-32 pb-12">
            <motion.span
              className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-[var(--color-primary-500)] mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              İletişim
            </motion.span>
            <motion.h1
              className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-[-0.03em] text-[var(--color-neutral-900)] mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Bize{" "}
              <span className="gradient-text font-semibold">Ulaşın</span>
            </motion.h1>
            <motion.p
              className="text-[var(--color-neutral-600)] text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              İlk adımı atmak için bize yazın veya arayın.
            </motion.p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              {/* Form Side */}
              <div className="lg:col-span-3">
                <motion.div
                  className="rounded-3xl border border-[var(--color-neutral-100)] p-8 md:p-12 shadow-xl"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                >
                  {submitted ? (
                    <motion.div
                      className="text-center py-12"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                    >
                      <span className="text-6xl mb-4 block">✨</span>
                      <h3 className="font-serif text-2xl text-[var(--color-primary-600)] mb-2">
                        Mesajınız Alındı!
                      </h3>
                      <p className="text-[var(--color-neutral-500)]">
                        En kısa sürede size dönüş yapacağız.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <h3 className="font-serif text-2xl text-[var(--color-neutral-900)] mb-6">
                        Randevu & Bilgi Formu
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-[var(--color-neutral-700)] mb-1.5">
                            Ad Soyad *
                          </label>
                          <input
                            type="text"
                            required
                            value={formState.name}
                            onChange={(e) =>
                              setFormState({ ...formState, name: e.target.value })
                            }
                            className="w-full rounded-xl border border-[var(--color-neutral-200)] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-300)] focus:border-transparent transition-all"
                            placeholder="Adınız Soyadınız"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[var(--color-neutral-700)] mb-1.5">
                            E-posta *
                          </label>
                          <input
                            type="email"
                            required
                            value={formState.email}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                email: e.target.value,
                              })
                            }
                            className="w-full rounded-xl border border-[var(--color-neutral-200)] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-300)] focus:border-transparent transition-all"
                            placeholder="ornek@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-[var(--color-neutral-700)] mb-1.5">
                            Telefon
                          </label>
                          <input
                            type="tel"
                            value={formState.phone}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                phone: e.target.value,
                              })
                            }
                            className="w-full rounded-xl border border-[var(--color-neutral-200)] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-300)] focus:border-transparent transition-all"
                            placeholder="05XX XXX XX XX"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[var(--color-neutral-700)] mb-1.5">
                            Hizmet Türü
                          </label>
                          <select
                            value={formState.service}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                service: e.target.value,
                              })
                            }
                            className="w-full rounded-xl border border-[var(--color-neutral-200)] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-300)] focus:border-transparent transition-all bg-white"
                          >
                            <option value="">Seçiniz</option>
                            <option>Bireysel Terapi</option>
                            <option>Çift & Aile Terapisi</option>
                            <option>Çocuk & Ergen Terapisi</option>
                            <option>Online Terapi</option>
                            <option>Mindfulness</option>
                            <option>Psikolojik Değerlendirme</option>
                            <option>Diğer</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-[var(--color-neutral-700)] mb-1.5">
                          Mesajınız *
                        </label>
                        <textarea
                          required
                          rows={5}
                          value={formState.message}
                          onChange={(e) =>
                            setFormState({ ...formState, message: e.target.value })
                          }
                          className="w-full rounded-xl border border-[var(--color-neutral-200)] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-300)] focus:border-transparent transition-all resize-none"
                          placeholder="Bize kısaca ihtiyacınızdan bahsedin..."
                        />
                      </div>

                      <MagneticButton
                        type="submit"
                        dataCursorText="Gönder"
                        className="w-full rounded-xl bg-[var(--color-primary-500)] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[var(--color-primary-200)]/40 hover:bg-[var(--color-primary-600)] hover:shadow-xl transition-all"
                      >
                        <span className="mr-2">📩</span> Mesajı Gönder
                      </MagneticButton>
                    </form>
                  )}
                </motion.div>
              </div>

              {/* Info Side */}
              <div className="lg:col-span-2 space-y-6">
                {[
                  {
                    icon: "📍",
                    title: "Adresimiz",
                    lines: [
                      "Bağdat Caddesi No:123",
                      "Kat: 4, Daire: 12",
                      "Kadıköy, İstanbul",
                    ],
                  },
                  {
                    icon: "📞",
                    title: "Telefon",
                    lines: ["0212 555 00 00", "0544 555 00 00"],
                  },
                  {
                    icon: "📧",
                    title: "E-posta",
                    lines: ["info@icdenge.com", "randevu@icdenge.com"],
                  },
                  {
                    icon: "🕐",
                    title: "Çalışma Saatleri",
                    lines: [
                      "Pazartesi - Cumartesi",
                      "09:00 - 20:00",
                      "Pazar: Kapalı",
                    ],
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="rounded-2xl border border-[var(--color-neutral-100)] p-6 hover:shadow-lg transition-all duration-300"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    data-cursor-hover
                  >
                    <span className="text-2xl mb-3 block">{item.icon}</span>
                    <h4 className="font-serif text-lg font-semibold text-[var(--color-neutral-900)] mb-2">
                      {item.title}
                    </h4>
                    {item.lines.map((line, j) => (
                      <p
                        key={j}
                        className="text-sm text-[var(--color-neutral-600)]"
                      >
                        {line}
                      </p>
                    ))}
                  </motion.div>
                ))}

                {/* Map placeholder */}
                <motion.div
                  className="rounded-2xl overflow-hidden border border-[var(--color-neutral-100)] aspect-[4/3] bg-[var(--color-neutral-100)] flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-center text-[var(--color-neutral-400)]">
                    <span className="text-4xl block mb-2">🗺️</span>
                    <p className="text-sm">Harita</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
