import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { PageHero, Faq, CtaBox, styles } from '@/components/seo/parts';
import { seoGuides, getGuideBySlug } from '@/lib/seo-guides';
import { getServiceById } from '@/lib/seo-content';
import { articleSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';

export const dynamicParams = false;

export function generateStaticParams() {
    return seoGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const g = getGuideBySlug(slug);
    if (!g) return {};
    const url = `/rehber/${g.slug}`;
    return {
        title: g.metaTitle,
        description: g.metaDescription,
        keywords: g.keywords,
        alternates: { canonical: url },
        openGraph: { title: g.metaTitle, description: g.metaDescription, url, type: 'article', locale: 'tr_TR', siteName: 'OZC Dekorasyon' },
    };
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const g = getGuideBySlug(slug);
    if (!g) notFound();
    const path = `/rehber/${g.slug}`;
    const relatedServices = g.relatedServiceIds.map(getServiceById).filter(Boolean);
    const otherGuides = seoGuides.filter((o) => o.slug !== g.slug).slice(0, 3);

    return (
        <>
            <JsonLd
                data={[
                    articleSchema(g.h1, g.metaDescription, path),
                    faqSchema(g.faqs),
                    breadcrumbSchema([
                        { name: 'Ana Sayfa', path: '/' },
                        { name: 'Rehber', path: '/rehber' },
                        { name: g.h1, path },
                    ]),
                ]}
            />
            <PageHero
                crumbs={[{ name: 'Ana Sayfa', href: '/' }, { name: 'Rehber', href: '/rehber' }, { name: g.category }]}
                h1={g.h1}
                lead={g.summary}
            />
            <div className={styles.body}>
                <div className={styles.wrap}>
                    {g.sections.map((sec) => (
                        <section key={sec.heading}>
                            <h2 className={styles.h2}>{sec.heading}</h2>
                            <p className={styles.p}>{sec.body}</p>
                            {sec.bullets && (
                                <ul className={styles.list}>
                                    {sec.bullets.map((b) => <li key={b}>{b}</li>)}
                                </ul>
                            )}
                        </section>
                    ))}

                    <Faq faqs={g.faqs} title="Sık Sorulan Sorular" />

                    <h2 className={styles.h2}>İlgili Hizmetler</h2>
                    <div className={styles.cards}>
                        {relatedServices.map((s) => s && (
                            <Link key={s.id} href={`/hizmetler/${s.slug}`} className={styles.card}>
                                <strong>{s.h1}</strong>
                                <span>{s.intro.slice(0, 100)}…</span>
                            </Link>
                        ))}
                    </div>

                    <h2 className={styles.h2}>Diğer Rehberler</h2>
                    <div className={styles.cards}>
                        {otherGuides.map((o) => (
                            <Link key={o.slug} href={`/rehber/${o.slug}`} className={styles.card}>
                                <div className={styles.tagCat}>{o.category}</div>
                                <strong>{o.h1}</strong>
                            </Link>
                        ))}
                    </div>

                    <CtaBox />
                </div>
            </div>
        </>
    );
}
