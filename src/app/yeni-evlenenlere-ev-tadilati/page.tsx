import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { PageHero, Faq, CtaBox, styles } from '@/components/seo/parts';
import { couplesFaqs, serviceContent } from '@/lib/seo-content';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';

const PATH = '/yeni-evlenenlere-ev-tadilati';
const TITLE = 'Yeni Evlenenlere Ev Tadilatı & Yenileme Paketi | Gaziosmanpaşa – OZCA Dekorasyon';
const DESC = 'Yeni evlenenler için Gaziosmanpaşa komple ev tadilatı: boya, parke, mutfak dolabı, kapı, elektrik, tesisat tek pakette. Bütçeye uygun, zamanında teslim. 0537 218 4638.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESC,
    keywords: ['yeni evlenenlere tadilat', 'evlilik öncesi ev yenileme', 'gaziosmanpaşa komple ev tadilat', 'ucuz ev tadilatı', 'evlenecek çiftlere ev yenileme'],
    alternates: { canonical: PATH },
    openGraph: { title: TITLE, description: DESC, url: PATH, type: 'website', locale: 'tr_TR', siteName: 'OZCA Dekorasyon' },
};

const steps = [
    ['Keşif ve bütçe planı', 'Evi birlikte geziyor, öncelikleri ve bütçeyi konuşuyoruz. Ücretsiz keşifle yazılı teklif hazırlıyoruz.'],
    ['Kırım, tesisat ve elektrik', 'Gerekliyse banyo/mutfak kırımı, su ve elektrik hatları. Bu işler her zaman en başta yapılır.'],
    ['Alçı, sıva ve boya', 'Duvarlar düzeltilir, tavanlar ve duvarlar boyanır.'],
    ['Zemin: parke ve fayans', 'Laminat parke, seramik ve süpürgelikler döşenir.'],
    ['Kapı ve dolap montajı', 'Amerikan/lake kapılar, mutfak dolabı, vestiyer ve gömme dolaplar monte edilir.'],
    ['Temizlik ve anahtar teslim', 'Son temizlik yapılır; eşyalarınızı rahatça yerleştirirsiniz.'],
];

export default function CouplesPage() {
    return (
        <>
            <JsonLd
                data={[
                    serviceSchema('Yeni Evlenenlere Ev Tadilatı', DESC, PATH),
                    faqSchema(couplesFaqs),
                    breadcrumbSchema([{ name: 'Ana Sayfa', path: '/' }, { name: 'Yeni Evlenenlere Ev Tadilatı', path: PATH }]),
                ]}
            />
            <PageHero
                crumbs={[{ name: 'Ana Sayfa', href: '/' }, { name: 'Yeni Evlenenlere Ev Tadilatı' }]}
                h1="Yeni Evlenenlere Ev Tadilatı – Gaziosmanpaşa"
                lead="Evlenmeden önce yuvanızı hazırlamak stresli olabilir. OZCA Dekorasyon, Gaziosmanpaşa'da boyadan parkeye, mutfak dolabından elektriğe kadar tüm işleri tek ekip, tek plan ve bütçenize uygun fiyatla teslim eder."
            />
            <div className={styles.body}>
                <div className={styles.wrap}>
                    <h2 className={styles.h2}>Neden Tek Ekiple Çalışmalısınız?</h2>
                    <p className={styles.p}>
                        Her iş için ayrı usta aramak zaman kaybıdır; ustalar arası koordinasyon eksikliği ise gecikme ve ek maliyet yaratır. Biz tüm işleri doğru sırayla planlar, evlilik tarihinize göre takvim çıkarırız.
                    </p>

                    <h2 className={styles.h2}>Evlilik Öncesi Tadilat Adımları</h2>
                    <ol className={styles.steps}>
                        {steps.map(([t, d]) => <li key={t}><strong>{t}.</strong> {d}</li>)}
                    </ol>

                    <h2 className={styles.h2}>Yeni Evlenenlerin En Çok İstediği İşler</h2>
                    <div className={styles.cards}>
                        {serviceContent.filter((s) => ['boya-badana', 'laminant-parke', 'mutfak-dolabi', 'kapi-sistemleri', 'elektrik-tesisati', 'banyo-mutfak', 'su-tesisati', 'alci-siva'].includes(s.id)).map((s) => (
                            <Link key={s.id} href={`/hizmetler/${s.slug}`} className={styles.card}>
                                <strong>{s.h1}</strong>
                                <span>{s.intro.slice(0, 100)}…</span>
                            </Link>
                        ))}
                    </div>

                    <h2 className={styles.h2}>Bütçeyi Doğru Yönetmek İçin İpuçları</h2>
                    <ul className={styles.list}>
                        <li>Önce tesisat, elektrik ve zemin gibi görünmeyen işlere bütçe ayırın.</li>
                        <li>Eski mutfak dolabının gövdesi sağlamsa sadece kapakları yenileyin.</li>
                        <li>Tüm tadilatı eşyalar gelmeden önce bitirin; sonradan yapılan iş hem zor hem pahalıdır.</li>
                        <li>Malzemeyi toplu planlayın; ekip olarak ürün seçiminde de yönlendirme yapıyoruz.</li>
                    </ul>

                    <Faq faqs={couplesFaqs} title="Yeni Evlenenler İçin Sık Sorulan Sorular" />
                    <CtaBox title="Evinizi Birlikte Planlayalım" />
                </div>
            </div>
        </>
    );
}
