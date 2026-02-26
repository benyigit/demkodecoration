import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Pow Dekorasyon | Tadilat & Tesisat Uzmanı",
  description: "Pow Dekorasyon olarak boya, badana, alçı, fayans, banyo tadilat, elektrik tesisatı ve daha fazlası için profesyonel hizmet sunuyoruz. İstanbul genelinde kaliteli ve güvenilir tadilat çözümleri.",
  keywords: "tadilat, tesisat, boya badana, fayans, parke, mutfak dolabı, elektrik tesisatı, pow dekorasyon",
  openGraph: {
    title: "Pow Dekorasyon | Tadilat & Tesisat Uzmanı",
    description: "Profesyonel tadilat ve tesisat hizmetleri - Boya, Alçı, Fayans, Elektrik ve daha fazlası.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
