"use client";

import { motion } from "motion/react";

const FOOTER_LINKS = {
  Hizmetler: ["Bireysel Terapi", "Çift Terapisi", "Çocuk & Ergen", "Online Terapi", "Mindfulness"],
  Kurumsal: ["Hakkımızda", "Uzman Kadromuz", "KVKK & Gizlilik", "Çerez Politikası", "İletişim"],
  Kaynaklar: ["Blog", "SSS", "Psikoloji Sözlüğü", "Online Testler", "Kariyer"],
};

export function Footer() {
  return (
    <footer className="relative bg-[var(--color-neutral-950)] text-white overflow-hidden">
      {/* Top decorative line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--color-primary-500)]/30 to-transparent" />

      <div className="container-wide py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#hero" className="inline-flex items-center gap-2.5 mb-5 group" data-cursor-hover>
              <span className="text-2xl font-semibold tracking-tight text-white">
                İçDenge
              </span>
              <span className="w-1 h-1 rounded-full bg-[var(--color-accent-400)]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-white/35 font-medium">
                Psikoloji
              </span>
            </a>

            <p className="text-white/45 text-sm leading-relaxed mb-6 max-w-sm">
              İçDenge Psikoloji Kliniği olarak 15 yılı aşkın süredir
              danışanlarımıza bilimsel temelli, etik ve şefkatli psikolojik
              danışmanlık hizmetleri sunuyoruz.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {["İn", "Li", "X", "Yt"].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/35 hover:text-[var(--color-primary-300)] hover:bg-white/10 hover:border-white/20 transition-all"
                  whileHover={{ y: -2 }}
                  data-cursor-hover
                  aria-label={social}
                >
                  <span className="text-xs font-semibold">{social}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links], colIndex) => (
            <div key={title}>
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/25 mb-6">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link, i) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + colIndex * 0.1 + i * 0.05 }}
                  >
                    <a
                      href="#"
                      className="text-sm text-white/45 hover:text-[var(--color-primary-300)] transition-colors relative group"
                      data-cursor-hover
                    >
                      {link}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[var(--color-primary-400)]/50 transition-all duration-300 group-hover:w-full" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} İçDenge Psikoloji Kliniği. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/25 text-xs hover:text-white/45 transition-colors" data-cursor-hover>
              KVKK & Gizlilik
            </a>
            <a href="#" className="text-white/25 text-xs hover:text-white/45 transition-colors" data-cursor-hover>
              Çerez Politikası
            </a>
            <a href="#" className="text-white/25 text-xs hover:text-white/45 transition-colors" data-cursor-hover>
              Aydınlatma Metni
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
