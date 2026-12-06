import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { Faq, styles } from "@/components/seo/parts";
import { generalFaqs } from "@/lib/seo-content";
import { faqSchema } from "@/lib/schema";
import { NEIGHBORHOODS } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(generalFaqs)} />
      <Hero />
      <Services />
      <section className="section">
        <div className={styles.wrap}>
          <h2 className={styles.h2}>Gaziosmanpaşa&apos;da Tadilat ve Dekorasyon: OZCA Dekorasyon</h2>
          <p className={styles.p}>
            OZCA Dekorasyon, Gaziosmanpaşa&apos;da boya badana, alçı-sıva, banyo ve mutfak tadilatı, laminat parke,
            mutfak dolabı, kapı montajı, su ve elektrik tesisatı, çatı tamiri, pimapen ve demir kaynak işlerini
            tek ekip olarak yapan bir tadilat ve dekorasyon firmasıdır.
          </p>
          <p className={styles.p}>
            <Link href="/yeni-evlenenlere-ev-tadilati" style={{ color: "#ea580c", fontWeight: 600 }}>Yeni evlenenler</Link> için
            komple ev yenileme paketleri hazırlıyor, ücretsiz keşifle net fiyat veriyoruz. Gaziosmanpaşa&apos;nın{" "}
            {NEIGHBORHOODS.slice(0, 8).map((n) => n.name).join(", ")} ve diğer tüm mahallelerine hizmet veriyoruz.{" "}
            <Link href="/hizmet-bolgeleri" style={{ color: "#ea580c" }}>Tüm hizmet bölgeleri</Link>.
          </p>
        </div>
      </section>
      <About />
      <Gallery />
      <Testimonials />
      <section className="section" style={{ background: "#f8fafc" }}>
        <div className={styles.wrap}>
          <Faq faqs={generalFaqs} title="Sık Sorulan Sorular" />
        </div>
      </section>
      <Contact />
    </>
  );
}
