import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { PageHero, CtaBox, styles } from '@/components/seo/parts';
import { serviceContent } from '@/lib/seo-content';
import { districts } from '@/lib/districts';
import { breadcrumbSchema } from '@/lib/schema';
import { NEIGHBORHOODS } from '@/lib/site';

const PATH = '/hizmet-bolgeleri';
const TITLE = 'İstanbul Tadilat & Tesisat Hizmet Bölgeleri (20 İlçe) | OZC (OZCA) Dekorasyon';
const DESC = 'Gaziosmanpaşa merkezli OZC (OZCA) Dekorasyon: Bayrampaşa, Eyüpsultan, Sultangazi, Sarıyer, Şişli, Fatih, Beşiktaş, Taksim, Bakırköy, Başakşehir, Beylikdüzü, Esenler, Esenyurt, Silivri ve tüm Avrupa Yakası tadilat ve tesisat.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESC,
    alternates: { canonical: PATH },
    openGraph: { title: TITLE, description: DESC, url: PATH, type: 'website', locale: 'tr_TR', siteName: 'OZC Dekorasyon' },
};

export default function AreasPage() {
    return (
        <>
            <JsonLd data={breadcrumbSchema([{ name: 'Ana Sayfa', path: '/' }, { name: 'Hizmet Bölgeleri', path: PATH }])} />
            <PageHero
                crumbs={[{ name: 'Ana Sayfa', href: '/' }, { name: 'Hizmet Bölgeleri' }]}
                h1="İstanbul Tadilat, Tesisat ve Dekorasyon Hizmet Bölgeleri"
                lead="Gaziosmanpaşa Baharlı Yol Sk. merkezli ekibimizle İstanbul Avrupa Yakası'nın 20 ilçesinde boya badana, su ve elektrik tesisatı, banyo-mutfak yenileme, parke, marangoz ve komple ev tadilatı yapıyoruz."
            />
            <div className={styles.body}>
                <div className={styles.wrap}>
                    <h2 className={styles.h2}>İstanbul Avrupa Yakası Hizmet Verdiğimiz İlçeler (20 İlçe)</h2>
                    <p className={styles.p}>
                        İlçenize özel tadilat, tesisat, boya ve keşif bilgileri için bölge sayfasını seçin:
                    </p>
                    <div className={styles.cards}>
                        {districts.map((d) => (
                            <Link key={d.slug} href={`/bolgeler/${d.slug}`} className={styles.card}>
                                <strong>{d.name} Tadilat &amp; Tesisat</strong>
                                <span>{d.neighborhoods.slice(0, 5).join(', ')} ve tüm mahalleler.</span>
                            </Link>
                        ))}
                    </div>

                    <h2 className={styles.h2}>Gaziosmanpaşa Mahalleleri (Merkez Bölgemiz)</h2>
                    <div className={styles.chips}>
                        {NEIGHBORHOODS.map((n) => (
                            <span key={n.slug} className={styles.chip}>{n.name} Mahallesi</span>
                        ))}
                    </div>

                    <h2 className={styles.h2}>Tüm Hizmetlerimiz</h2>
                    <div className={styles.cards}>
                        {serviceContent.map((s) => (
                            <Link key={s.id} href={`/hizmetler/${s.slug}`} className={styles.card}>
                                <strong>{s.h1}</strong>
                                <span>{s.metaDescription.slice(0, 90)}…</span>
                            </Link>
                        ))}
                    </div>
                    <CtaBox />
                </div>
            </div>
        </>
    );
}
