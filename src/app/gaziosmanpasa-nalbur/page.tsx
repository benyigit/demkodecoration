import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import JsonLd from '@/components/JsonLd';
import { PageHero, Faq, CtaBox, styles } from '@/components/seo/parts';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';
import { NEIGHBORHOODS } from '@/lib/site';
import { serviceContent } from '@/lib/seo-content';

const PATH = '/gaziosmanpasa-nalbur';
const TITLE = 'Gaziosmanpaşa Nalbur, Hırdavat & Yapı Malzemeleri | OZC (OZCA) Dekorasyon';
const DESC = 'Gaziosmanpaşa nalbur ve yapı malzemeleri: boya, rulo, alçı, PPRC su tesisatı borusu, elektrik kablo-priz, silikon, derz, kapı kilidi, menteşe ve usta desteği. 0537 218 4638.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESC,
    keywords: [
        'gaziosmanpaşa nalbur', 'gaziosmanpaşa hırdavat', 'yapı malzemeleri gaziosmanpaşa',
        'boya malzemeleri gaziosmanpaşa', 'tesisat malzemeleri gaziosmanpaşa', 'elektrik malzemeleri gaziosmanpaşa',
        'en yakın nalbur gaziosmanpaşa', 'küçükköy nalbur', 'karadeniz mahallesi nalbur', 'ozc dekorasyon', 'ozca dekorasyon',
    ],
    alternates: { canonical: PATH },
    openGraph: { title: TITLE, description: DESC, url: PATH, type: 'website', locale: 'tr_TR', siteName: 'OZC Dekorasyon' },
};

const groups = [
    {
        title: 'Boya, Alçı ve Yüzey Malzemeleri',
        items: 'İç ve dış cephe silikonlu boyalar, tavan boyası, dönüşüm astarı, saten alçı, sıva alçısı, derz bandı, zımpara, maskeleme bandı, rulo, fırça ve koruyucu örtüler.',
    },
    {
        title: 'Su Tesisatı ve Banyo Malzemeleri',
        items: 'PPRC temiz su boru ve ek parçaları, PVC pis su hatları, küresel vanalar, flex hortumlar, lavabo/mutfak bataryaları, taharet musluğu, klozet iç takımları, sifon ve giderler.',
    },
    {
        title: 'Elektrik ve Aydınlatma Malzemeleri',
        items: 'NYM ve TTR kablolar, sigortalar, kaçak akım röleleri, priz ve anahtar serileri, buat, klemens, LED spotlar, şerit LED ve trafolar.',
    },
    {
        title: 'Yalıtım, Yapıştırıcı ve Kimyasallar',
        items: 'Banyo sürme su yalıtımı, fayans yapıştırıcısı (kalekim), silikonlu derz dolgu, küf önleyici banyo silikonu, mastik, poliüretan köpük ve tamir harçları.',
    },
    {
        title: 'Hırdavat, Kapı ve Marangoz Aksesuarları',
        items: 'Kapı kolları, silindir kilit (barel), dolap menteşesi, frenli çekmece rayları, dübel, vida çeşitleri, silikon tabancası ve el aletleri.',
    },
    {
        title: 'Malzeme + Usta Tek Noktadan Çözüm',
        items: 'Hangi malzemenin kaç adet/m² gerektiğini bilmiyorsanız sorun değil: ücretsiz keşif yapıyor, eksiksiz malzeme tedariği ve temiz işçilikle anahtar teslim bitiriyoruz.',
    },
];

const nalburFaqs = [
    {
        q: 'Gaziosmanpaşa\'da hem nalbur malzemesi hem usta desteği alabilir miyim?',
        a: 'Evet. OZC (OZCA) Dekorasyon olarak boya, tesisat, elektrik, fayans ve hırdavat malzemelerinin doğru seçiminden tedariğine ve uygulamasına kadar tek noktadan hizmet veriyoruz.',
    },
    {
        q: 'Ev tadilatında malzemeyi kendim mi almalıyım?',
        a: 'İsteğinize bağlı. Malzeme dahil anahtar teslim çalıştığımızda eksik parça veya yanlış çap sorunu yaşanmaz. Kendi malzemenizi almak isterseniz keşifte ücretsiz metraj listesi veriyoruz.',
    },
    {
        q: 'Küçük tamiratlar (musluk, kilit, silikon, priz) için hizmet veriyor musunuz?',
        a: 'Evet. Gaziosmanpaşa\'nın tüm mahallelerinde küçük parça değişimleri ve acil tamiratlar için de geliyoruz.',
    },
];

export default function NalburPage() {
    return (
        <>
            <JsonLd
                data={[
                    serviceSchema('Gaziosmanpaşa Nalbur ve Yapı Malzemeleri', DESC, PATH),
                    faqSchema(nalburFaqs),
                    breadcrumbSchema([{ name: 'Ana Sayfa', path: '/' }, { name: 'Gaziosmanpaşa Nalbur', path: PATH }]),
                ]}
            />
            <PageHero
                crumbs={[{ name: 'Ana Sayfa', href: '/' }, { name: 'Gaziosmanpaşa Nalbur & Yapı Malzemeleri' }]}
                h1="Gaziosmanpaşa Nalbur, Hırdavat ve Yapı Malzemeleri"
                lead="OZC (OZCA) Dekorasyon ile boya, tesisat, elektrik, yalıtım ve hırdavat malzemelerinde doğru ürün + profesyonel işçilik tek noktada. Malzeme hesabı, tedarik ve anahtar teslim uygulama için yanınızdayız."
            />
            <div className={styles.body}>
                <div className={styles.wrap}>
                    <div style={{ borderRadius: 14, overflow: 'hidden', marginBottom: 36, border: '1px solid var(--border)' }}>
                        <Image
                            src="/images/project-nalbur.jpg"
                            alt="Gaziosmanpaşa nalbur, boya, tesisat, elektrik ve yapı malzemeleri - OZC Dekorasyon"
                            width={1152}
                            height={864}
                            style={{ width: '100%', height: 'auto', display: 'block' }}
                            priority
                        />
                    </div>

                    <h2 className={styles.h2}>Nalbur ve Yapı Malzemesi Gruplarımız</h2>
                    <div className={styles.cards}>
                        {groups.map((g) => (
                            <div key={g.title} className={styles.card}>
                                <strong>{g.title}</strong>
                                <span>{g.items}</span>
                            </div>
                        ))}
                    </div>

                    <h2 className={styles.h2}>Gaziosmanpaşa&apos;da Hizmet Verdiğimiz Mahalleler</h2>
                    <p className={styles.p}>
                        Gaziosmanpaşa nalbur ve tadilat desteği arayan müşterilerimize tüm mahallelerde hızlı servis veriyoruz:
                    </p>
                    <div className={styles.chips}>
                        {NEIGHBORHOODS.map((n) => (
                            <span key={n.slug} className={styles.chip}>{n.name}</span>
                        ))}
                    </div>

                    <Faq faqs={nalburFaqs} title="Nalbur ve Malzeme Hakkında Sık Sorulan Sorular" />

                    <h2 className={styles.h2}>İlgili Hizmetler</h2>
                    <div className={styles.cards}>
                        {serviceContent.slice(0, 6).map((s) => (
                            <Link key={s.id} href={`/hizmetler/${s.slug}`} className={styles.card}>
                                <strong>{s.h1}</strong>
                                <span>{s.intro.slice(0, 95)}…</span>
                            </Link>
                        ))}
                    </div>

                    <CtaBox title="Malzeme Listesi ve Keşif İçin Hemen Ulaşın" />
                </div>
            </div>
        </>
    );
}
