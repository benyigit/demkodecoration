import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Packages from "@/components/Packages";
import Services from "@/components/Services";
import NalburBanner from "@/components/NalburBanner";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { Faq, styles } from "@/components/seo/parts";
import { generalFaqs } from "@/lib/seo-content";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(generalFaqs)} />
      <Hero />
      <Packages />
      <Services />
      <NalburBanner />
      <Gallery />
      <About />
      <section className="section section-white" id="sss">
        <div className={styles.wrap}>
          <Faq faqs={generalFaqs} title="Sık Sorulan Sorular" />
        </div>
      </section>
      <Contact />
    </>
  );
}
