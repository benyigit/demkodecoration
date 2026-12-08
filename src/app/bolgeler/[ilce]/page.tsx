import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { PageHero, Faq, CtaBox, styles } from '@/components/seo/parts';
import { districts, getDistrictBySlug } from '@/lib/districts';
import { serviceContent } from '@/lib/seo-content';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';

export const dynamicParams = false;

export function generateStaticParams() {
    return districts.map((d) => ({ ilce: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ ilce: string }> }): Promise<Metadata> {
    const { ilce } = await params;
    const d = getDistrictBySlug(ilce);
    if (!d) return {};
    const url = `/bolgeler/${d.slug}`;
    return {
        title: d.metaTitle,
        description: d.metaDescription,
        keywords: [
            `${d.shortName.toLowerCase()} tadilat`,
            `${d.shortName.toLowerCase()} boya badana`,
            `${d.shortName.toLowerCase()} su tesisatçısı`,
            `${d.shortName.toLowerCase()} elektrikçi`,
            `${d.shortName.toLowerCase()} banyo tadilatı`,
            `${d.shortName.toLowerCase()} parke ustası`,
            `${d.shortName.toLowerCase()} mutfak dolabı`,
            `${d.shortName.toLowerCase()} dekorasyon`,
            'ozc dekorasyon',
            'ozca dekorasyon',
            'özcan dekorasyon',
        ],
        alternates: { canonical: url },
        openGraph: { title: d.metaTitle, description: d.metaDescription, url, type: 'website', locale: 'tr_TR', siteName: 'OZC Dekorasyon' },
    };
}

export default async function DistrictPage({ params }: { params: Promise<{ ilce: string }> }) {
    const { ilce } = await params;
    const d = getDistrictBySlug(ilce);
    if (!d) notFound();
    const path = `/bolgeler/${d.slug}`;
    const otherDistricts = districts.filter((o) => o.slug !== d.slug).slice(0, 8);

    return (
        <>
            <JsonLd
                data={[
                    serviceSchema(`${d.name} Tadilat, Tesisat ve Dekorasyon`, d.metaDescription, path),
                    faqSchema(d.faqs),
                    breadcrumbSchema([
                        { name: 'Ana Sayfa', path: '/' },
                        { name: 'Hizmet Bölgeleri', path: '/hizmet-bolgeleri' },
                        { name: d.name, path },
                    ]),
                ]}
            />
            <PageHero
                crumbs={[
                    { name: 'Ana Sayfa', href: '/' },
                    { name: 'Hizmet Bölgeleri', href: '/hizmet-bolgeleri' },
                    { name: `${d.name} Tadilat & Tesisat` },
                ]}
                h1={`${d.name} Tadilat, Tesisat, Boya Badana ve Dekorasyon`}
                lead={`OZC (OZCA) Dekorasyon olarak ${d.name} ve tüm mahallelerinde boya badana, su ve elektrik tesisatı, banyo-mutfak yenileme, laminat parke, mutfak dolabı, kapı ve anahtar teslim ev tadilatı hizmeti veriyoruz. ${d.responseNote}`}
            />
            <div className={styles.body}>
                <div className={styles.wrap}>
                    <h2 className={styles.h2}>{d.name} Bölgesinde Neden OZC (OZCA) Dekorasyon?</h2>
                    <p className={styles.p}>{d.buildingProfile}</p>

                    <h2 className={styles.h2}>{d.name}&apos;de En Çok Yaptığımız İşler</h2>
                    <ul className={styles.list}>
                        {d.topNeeds.map((item) => <li key={item}>{item}</li>)}
                    </ul>

                    <h2 className={styles.h2}>{d.name} Hizmet Verdiğimiz Mahalleler</h2>
                    <div className={styles.chips}>
                        {d.neighborhoods.map((n) => (
                            <span key={n} className={styles.chip}>{n}</span>
                        ))}
                    </div>

                    <h2 className={styles.h2}>{d.name} İçin Tüm Hizmetlerimiz</h2>
                    <div className={styles.cards}>
                        {serviceContent.slice(0, 8).map((s) => (
                            <Link key={s.id} href={`/hizmetler/${s.slug}`} className={styles.card}>
                                <strong>{d.shortName} {s.h1.replace('Gaziosmanpaşa ', '')}</strong>
                                <span>{s.intro.slice(0, 95)}…</span>
                            </Link>
                        ))}
                    </div>

                    <Faq faqs={d.faqs} title={`${d.name} Tadilat - Sık Sorulan Sorular`} />

                    <h2 className={styles.h2}>Diğer İstanbul Hizmet Bölgelerimiz</h2>
                    <div className={styles.chips}>
                        {otherDistricts.map((o) => (
                            <Link key={o.slug} href={`/bolgeler/${o.slug}`} className={styles.chip}>
                                {o.name} Tadilat
                            </Link>
                        ))}
                        <Link href="/hizmet-bolgeleri" className={styles.chip}>Tüm Bölgeler →</Link>
                    </div>

                    <CtaBox title={`${d.name} İçin Ücretsiz Keşif ve Net Fiyat Alın`} />
                </div>
            </div>
        </>
    );
}
