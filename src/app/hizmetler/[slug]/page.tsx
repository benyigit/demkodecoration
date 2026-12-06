import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { PageHero, Faq, CtaBox, styles } from '@/components/seo/parts';
import { serviceContent, getServiceBySlug, getServiceById } from '@/lib/seo-content';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';
import { NEIGHBORHOODS } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
    return serviceContent.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const s = getServiceBySlug(slug);
    if (!s) return {};
    const url = `/hizmetler/${s.slug}`;
    return {
        title: s.metaTitle,
        description: s.metaDescription,
        keywords: [s.keyword, `${s.keyword} fiyatları`, 'ozca dekorasyon', 'dekorasyon gaziosmanpaşa'],
        alternates: { canonical: url },
        openGraph: { title: s.metaTitle, description: s.metaDescription, url, type: 'website', locale: 'tr_TR', siteName: 'OZCA Dekorasyon' },
    };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const s = getServiceBySlug(slug);
    if (!s) notFound();
    const path = `/hizmetler/${s.slug}`;
    const related = s.related.map(getServiceById).filter(Boolean);

    return (
        <>
            <JsonLd
                data={[
                    serviceSchema(s.h1, s.metaDescription, path),
                    faqSchema(s.faqs),
                    breadcrumbSchema([
                        { name: 'Ana Sayfa', path: '/' },
                        { name: 'Hizmetler', path: '/#hizmetler' },
                        { name: s.h1, path },
                    ]),
                ]}
            />
            <PageHero
                crumbs={[{ name: 'Ana Sayfa', href: '/' }, { name: 'Hizmetler', href: '/#hizmetler' }, { name: s.h1 }]}
                h1={s.h1}
                lead={s.intro}
            />
            <div className={styles.body}>
                <div className={styles.wrap}>
                    <h2 className={styles.h2}>{s.h1} Kapsamında Neler Yapıyoruz?</h2>
                    <ul className={styles.list}>
                        {s.includes.map((i) => <li key={i}>{i}</li>)}
                    </ul>

                    <h2 className={styles.h2}>Nasıl Çalışıyoruz?</h2>
                    <ol className={styles.steps}>
                        {s.process.map((i) => <li key={i}>{i}</li>)}
                    </ol>

                    <h2 className={styles.h2}>Hizmet Verdiğimiz Bölgeler</h2>
                    <p className={styles.p}>
                        {s.keyword.charAt(0).toUpperCase() + s.keyword.slice(1)} arayanlara Gaziosmanpaşa&apos;nın tüm mahallelerinde hizmet veriyoruz:
                    </p>
                    <div className={styles.chips}>
                        {NEIGHBORHOODS.map((n) => <span key={n.slug} className={styles.chip}>{n.name}</span>)}
                    </div>
                    <p className={styles.p} style={{ marginTop: 14 }}>
                        Ayrıca <Link href="/hizmet-bolgeleri" style={{ color: '#ea580c' }}>çevre ilçeler</Link> için de randevu alabilirsiniz.
                    </p>

                    <Faq faqs={s.faqs} title={`${s.h1} - Sık Sorulan Sorular`} />

                    <h2 className={styles.h2}>İlgili Hizmetler</h2>
                    <div className={styles.cards}>
                        {related.map((r) => r && (
                            <Link key={r.id} href={`/hizmetler/${r.slug}`} className={styles.card}>
                                <strong>{r.h1}</strong>
                                <span>{r.intro.slice(0, 110)}…</span>
                            </Link>
                        ))}
                        <Link href="/yeni-evlenenlere-ev-tadilati" className={styles.card}>
                            <strong>Yeni Evlenenlere Ev Tadilatı</strong>
                            <span>Evlilik öncesi komple ev yenileme paketleri.</span>
                        </Link>
                    </div>

                    <CtaBox />
                </div>
            </div>
        </>
    );
}
