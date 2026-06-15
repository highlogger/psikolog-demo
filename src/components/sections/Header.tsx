"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MagneticButton } from "@/components/ui/MagneticButton";

const NAV_ITEMS = [
  { label: "Anasayfa", href: "#hero" },
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Hakkımızda", href: "#hakkimizda" },
  { label: "Uzmanlar", href: "#uzmanlar" },
  { label: "Yorumlar", href: "#yorumlar" },
  { label: "İletişim", href: "#iletisim" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/85 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.04)] border-b border-[var(--color-neutral-100)]"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav className="container-wide flex items-center justify-between py-4">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group flex-shrink-0"
            data-cursor-text="Ana Sayfa"
          >
            <span className="font-display text-2xl font-semibold tracking-tight text-[var(--color-primary-700)] transition-colors group-hover:text-[var(--color-primary-500)]">
              İçDenge
            </span>
            <span className="hidden sm:block w-1 h-1 rounded-full bg-[var(--color-accent-400)]" />
            <span className="hidden md:inline text-[10px] tracking-[0.25em] uppercase text-[var(--color-neutral-400)] font-medium">
              Psikoloji Kliniği
            </span>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item, i) => (
              <motion.li
                key={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                <a
                  href={item.href}
                  className="relative text-sm font-medium tracking-wide text-[var(--color-neutral-600)] hover:text-[var(--color-primary-600)] transition-colors py-2 group"
                  data-cursor-hover
                >
                  {item.label}
                  <span className="absolute bottom-1 left-0 w-0 h-[1.5px] bg-[var(--color-primary-400)] transition-all duration-300 group-hover:w-full" />
                </a>
              </motion.li>
            ))}
          </ul>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block flex-shrink-0"
          >
            <MagneticButton
              href="#iletisim"
              dataCursorText="Randevu"
              className="rounded-full bg-[var(--color-primary-500)] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[var(--color-primary-200)]/40 transition-all hover:bg-[var(--color-primary-600)] hover:shadow-xl hover:shadow-[var(--color-primary-300)]/50"
            >
              Randevu Al
            </MagneticButton>
          </motion.div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden relative z-50 flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menüyü aç/kapat"
            data-cursor-hover
          >
            <motion.span
              className="block w-6 h-[1.5px] bg-[var(--color-neutral-800)]"
              animate={mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
            />
            <motion.span
              className="block w-6 h-[1.5px] bg-[var(--color-neutral-800)]"
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            />
            <motion.span
              className="block w-6 h-[1.5px] bg-[var(--color-neutral-800)]"
              animate={mobileOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
            />
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-white/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="flex flex-col items-center gap-6">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={item.href}
                    className="text-2xl font-display text-[var(--color-neutral-800)] hover:text-[var(--color-primary-500)] transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.35 }}
              >
                <a
                  href="#iletisim"
                  className="inline-block mt-4 rounded-full bg-[var(--color-primary-500)] px-8 py-3 text-lg font-semibold text-white shadow-lg"
                  onClick={() => setMobileOpen(false)}
                >
                  Randevu Al
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
