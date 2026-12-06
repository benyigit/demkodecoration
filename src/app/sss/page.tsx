import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { PageHero, Faq, CtaBox, styles } from '@/components/seo/parts';
import { generalFaqs, couplesFaqs, serviceContent } from '@/lib/seo-content';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';

const PATH = '/sss';
const TITLE = 'Sık Sorulan Sorular | Gaziosmanpaşa Tadilat & Dekorasyon – OZCA Dekorasyon';
const DESC = 'Gaziosmanpaşa tadilat, boya badana, tesisat, parke ve ev yenileme hakkında sık sorulan sorular ve cevapları. OZCA Dekorasyon.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESC,
    alternates: { canonical: PATH },
    openGraph: { title: TITLE, description: DESC, url: PATH, type: 'website', locale: 'tr_TR', siteName: 'OZCA Dekorasyon' },
};

export default function FaqPage() {
    const all = [...generalFaqs, ...couplesFaqs, ...serviceContent.flatMap((s) => s.faqs.slice(0, 1))];
    return (
        <>
            <JsonLd data={[faqSchema(all), breadcrumbSchema([{ name: 'Ana Sayfa', path: '/' }, { name: 'SSS', path: PATH }])]} />
            <PageHero
                crumbs={[{ name: 'Ana Sayfa', href: '/' }, { name: 'SSS' }]}
                h1="Sık Sorulan Sorular"
                lead="Gaziosmanpaşa'da tadilat, tesisat ve dekorasyon işleri hakkında en çok merak edilenler."
            />
            <div className={styles.body}>
                <div className={styles.wrap}>
                    <Faq faqs={generalFaqs} title="Genel Sorular" />
                    <Faq faqs={couplesFaqs} title="Yeni Evlenenler" />
                    <Faq faqs={serviceContent.flatMap((s) => s.faqs.slice(0, 1))} title="Hizmetlere Göre" />
                    <CtaBox />
                </div>
            </div>
        </>
    );
}
