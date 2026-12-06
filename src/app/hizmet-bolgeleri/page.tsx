import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { PageHero, CtaBox, styles } from '@/components/seo/parts';
import { serviceContent } from '@/lib/seo-content';
import { breadcrumbSchema } from '@/lib/schema';
import { NEIGHBORHOODS, NEARBY_DISTRICTS } from '@/lib/site';

const PATH = '/hizmet-bolgeleri';
const TITLE = 'Gaziosmanpaşa Hizmet Bölgeleri | Mahalle Mahalle Tadilat – OZCA Dekorasyon';
const DESC = 'OZCA Dekorasyon Gaziosmanpaşa\'nın tüm mahallelerine ve çevre ilçelere tadilat, tesisat, boya ve dekorasyon hizmeti verir. Karadeniz, Karayolları, Küçükköy, Yenidoğan ve daha fazlası.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESC,
    alternates: { canonical: PATH },
    openGraph: { title: TITLE, description: DESC, url: PATH, type: 'website', locale: 'tr_TR', siteName: 'OZCA Dekorasyon' },
};

export default function AreasPage() {
    return (
        <>
            <JsonLd data={breadcrumbSchema([{ name: 'Ana Sayfa', path: '/' }, { name: 'Hizmet Bölgeleri', path: PATH }])} />
            <PageHero
                crumbs={[{ name: 'Ana Sayfa', href: '/' }, { name: 'Hizmet Bölgeleri' }]}
                h1="Gaziosmanpaşa Tadilat ve Dekorasyon Hizmet Bölgeleri"
                lead="Merkezimiz Gaziosmanpaşa. Mahalle farkı gözetmeksizin ücretsiz keşfe geliyor, işi yerinde ölçüp net fiyat veriyoruz."
            />
            <div className={styles.body}>
                <div className={styles.wrap}>
                    <h2 className={styles.h2}>Gaziosmanpaşa Mahalleleri</h2>
                    <p className={styles.p}>
                        Aşağıdaki mahallelerin hepsinde boya badana, tesisat, elektrik, parke, mutfak dolabı, banyo yenileme ve komple ev tadilatı hizmeti veriyoruz:
                    </p>
                    <div className={styles.chips}>
                        {NEIGHBORHOODS.map((n) => <span key={n.slug} className={styles.chip}>{n.name} Mahallesi</span>)}
                    </div>

                    <h2 className={styles.h2}>Çevre İlçeler</h2>
                    <p className={styles.p}>Randevuya göre şu ilçelerde de çalışıyoruz:</p>
                    <div className={styles.chips}>
                        {NEARBY_DISTRICTS.map((d) => <span key={d} className={styles.chip}>{d}</span>)}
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
