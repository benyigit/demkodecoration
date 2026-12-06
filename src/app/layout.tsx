import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { businessSchema, websiteSchema } from "@/lib/schema";

const inter = Inter({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-outfit" });

const TITLE = "OZCA Dekorasyon | Gaziosmanpaşa Tadilat, Tesisat, Boya Badana & Dekorasyon";
const DESCRIPTION =
  "OZCA Dekorasyon: Gaziosmanpaşa tadilat, boya badana, tesisat, elektrik, parke, mutfak dolabı, kapı ve komple ev yenileme. Yeni evlenenlere özel anahtar teslim paketler. Ücretsiz keşif: 0537 218 4638.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: "%s" },
  description: DESCRIPTION,
  applicationName: SITE.name,
  keywords: [
    "ozca dekorasyon", "OZCA DEKORASYON", "dekorasyon gaziosmanpaşa", "gaziosmanpaşa tadilat", "gaziosmanpaşa boya badana",
    "gaziosmanpaşa tesisatçı", "gaziosmanpaşa elektrikçi", "gaziosmanpaşa parke", "gaziosmanpaşa mutfak dolabı",
    "gaziosmanpaşa ev yenileme", "yeni evlenenlere tadilat", "tadilat ustası gaziosmanpaşa", "komple ev tadilat istanbul",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  category: "Home Improvement",
  formatDetection: { telephone: true, address: false, email: false },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE.url,
    siteName: SITE.name,
    locale: "tr_TR",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  other: { "geo.region": "TR-34", "geo.placename": "Gaziosmanpaşa, İstanbul", "geo.position": `${SITE.geo.lat};${SITE.geo.lng}`, ICBM: `${SITE.geo.lat}, ${SITE.geo.lng}` },
  // Google Search Console doğrulaması için: verification: { google: "KODUNUZ" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f97316",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body>
        <JsonLd data={[businessSchema(), websiteSchema()]} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
