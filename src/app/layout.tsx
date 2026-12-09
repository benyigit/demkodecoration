import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MobileStickyBar from "@/components/MobileStickyBar";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { businessSchema, websiteSchema, siteNavigationSchema } from "@/lib/schema";

const inter = Inter({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-inter" });
const heading = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-heading" });

const TITLE = "OZC Dekorasyon (OZCA) | Gaziosmanpaşa Tadilat, Tesisat, Boya & Nalbur";
const DESCRIPTION =
  "OZC (OZCA) Dekorasyon: Gaziosmanpaşa tadilat, boya badana, su ve elektrik tesisatı, parke, mutfak dolabı, kapı, banyo yenileme ve nalbur yapı malzemeleri. Yeni evlenenlere özel anahtar teslim paketler. Ücretsiz keşif: 0537 218 4638.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: "%s" },
  description: DESCRIPTION,
  applicationName: SITE.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  keywords: [
    "ozc dekorasyon", "ozca dekorasyon", "OZCA DEKORASYON", "dekorasyon gaziosmanpaşa",
    "gaziosmanpaşa tadilat", "gaziosmanpaşa nalbur", "gaziosmanpaşa hırdavat", "yapı malzemeleri gaziosmanpaşa",
    "gaziosmanpaşa boya badana", "gaziosmanpaşa tesisatçı", "gaziosmanpaşa elektrikçi",
    "gaziosmanpaşa parke", "gaziosmanpaşa mutfak dolabı", "gaziosmanpaşa banyo yenileme",
    "gaziosmanpaşa ev yenileme", "yeni evlenenlere tadilat", "anahtar teslim ev tadilatı gaziosmanpaşa",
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
  other: {
    "geo.region": "TR-34",
    "geo.placename": "Gaziosmanpaşa, İstanbul",
    "geo.position": `${SITE.geo.lat};${SITE.geo.lng}`,
    ICBM: `${SITE.geo.lat}, ${SITE.geo.lng}`,
  },
  // Google Search Console doğrulaması için: verification: { google: "KODUNUZ" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1b1a18",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${heading.variable}`} suppressHydrationWarning>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MDMPRLX9"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </head>
      <body>
        <JsonLd data={[businessSchema(), websiteSchema(), siteNavigationSchema()]} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <MobileStickyBar />
      </body>
    </html>
  );
}
