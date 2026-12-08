import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { PageHero, CtaBox, styles } from '@/components/seo/parts';
import { seoGuides } from '@/lib/seo-guides';
import { breadcrumbSchema } from '@/lib/schema';

const PATH = '/rehber';
const TITLE = 'Gaziosmanpaşa Tadilat, Dekorasyon ve Nalbur Rehberi | OZC (OZCA) Dekorasyon';
const DESC = 'Gaziosmanpaşa ev tadilatı fiyatları, boya badana, banyo yenileme, mutfak dolabı, nalbur malzemeleri ve acil usta rehberleri.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESC,
    alternates: { canonical: PATH },
    openGraph: { title: TITLE, description: DESC, url: PATH, type: 'website', locale: 'tr_TR', siteName: 'OZC Dekorasyon' },
};

export default function RehberIndexPage() {
    return (
        <>
            <JsonLd data={breadcrumbSchema([{ name: 'Ana Sayfa', path: '/' }, { name: 'Rehber', path: PATH }])} />
            <PageHero
                crumbs={[{ name: 'Ana Sayfa', href: '/' }, { name: 'Tadilat & Nalbur Rehberi' }]}
                h1="Gaziosmanpaşa Tadilat, Dekorasyon ve Nalbur Rehberi"
                lead="Ev yenileme fiyatları, doğru malzeme seçimi, iş sırası ve mahalle bazlı usta hizmetleri hakkında pratik rehberler."
            />
            <div className={styles.body}>
                <div className={styles.wrap}>
                    <div className={styles.cards}>
                        {seoGuides.map((g) => (
                            <Link key={g.slug} href={`/rehber/${g.slug}`} className={styles.card}>
                                <div className={styles.tagCat}>{g.category}</div>
                                <strong>{g.h1}</strong>
                                <span>{g.summary.slice(0, 125)}…</span>
                            </Link>
                        ))}
                    </div>
                    <CtaBox />
                </div>
            </div>
        </>
    );
}
