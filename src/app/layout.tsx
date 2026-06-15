import type { Metadata } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "İçDenge Psikoloji Kliniği | Profesyonel Terapi & Danışmanlık",
  description:
    "Uzman psikolog kadromuzla bireysel terapi, çift terapisi, çocuk ve ergen danışmanlığı alanlarında profesyonel psikolojik destek hizmetleri sunuyoruz.",
  keywords:
    "psikolog, terapi, psikolojik danışmanlık, bireysel terapi, çift terapisi, çocuk psikolog, ergen terapisi, online terapi, İstanbul",
  openGraph: {
    title: "İçDenge Psikoloji Kliniği | Profesyonel Terapi & Danışmanlık",
    description:
      "Uzman psikolog kadromuzla yanınızdayız. Bireysel terapi, çift terapisi, çocuk ve ergen danışmanlığı.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} ${playfair.variable} ${cormorant.variable} noise-overlay antialiased`}
      suppressHydrationWarning
    >
      <body>
        <CustomCursor />
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
