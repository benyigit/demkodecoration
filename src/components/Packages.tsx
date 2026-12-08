import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { whatsappLink } from '@/lib/site';
import styles from './Packages.module.css';

const packages = [
    {
        tag: 'Ekonomik Başlangıç',
        title: 'Boya, Parke & Kapı Paketi',
        desc: 'Yeni taşınanlar ve bütçesini koruyarak evi ferahlatmak isteyenler için hızlı yenileme.',
        items: [
            'Tavan + tüm duvarlar silikonlu boya badana',
            'Duvar çatlak ve saten alçı rötuşları',
            'Laminat parke ve süpürgelik yenileme',
            'İç kapı montajı veya lake boya yenileme',
            'Priz-anahtar kontrolü ve iş sonu temizlik',
        ],
        featured: false,
    },
    {
        tag: 'Yeni Evlenenlere En Çok Tercih Edilen',
        title: 'Komple Anahtar Teslim Ev Yenileme',
        desc: 'Düğün veya taşınma tarihine yetişen, tek ekip ve tek fiyatla baştan sona daire yenileme.',
        items: [
            'Banyo & mutfak komple kırım, yalıtım, fayans',
            'Temiz su, pis su ve elektrik tesisatı yenileme',
            'Ölçüye özel mutfak dolabı ve vestiyer',
            'Alçı-sıva, gizli LED tavan ve komple boya',
            'Parke, iç kapılar, duşakabin ve tüm montajlar',
        ],
        featured: true,
    },
    {
        tag: 'Islak Hacim Odaklı',
        title: 'Banyo & Mutfak Yenileme Paketi',
        desc: 'Evin en çok yıpranan iki alanını tek seferde, su sızıntısı riski olmadan modernleştirin.',
        items: [
            'Eski seramik kırımı ve moloz taşıma',
            'PPRC temiz su + PVC pis su hat yenileme',
            'Çift kat sürme su yalıtımı',
            'Büyük ebat fayans ve duşakabin montajı',
            'Mutfak dolabı veya kapak + tezgah yenileme',
        ],
        featured: false,
    },
];

export default function Packages() {
    return (
        <section className="section section-warm" id="paketler">
            <div className="container">
                <div className={styles.header}>
                    <div>
                        <div className="eyebrow">Yeni Evlenenlere &amp; Ev Yenileyenlere</div>
                        <h2 className="section-title">Bütçenize Göre Net Tadilat Paketleri</h2>
                        <p className="section-desc">
                            Ayrı ayrı usta aramak yerine tüm işleri doğru sırayla tek ekipte topluyoruz. Ücretsiz keşif
                            sonrası her kalem yazılı teklif olarak sunulur.
                        </p>
                    </div>
                    <Link href="/yeni-evlenenlere-ev-tadilati" className="btn-outline">
                        <span>Yeni Evlenenler Rehberi</span>
                        <ArrowRight size={16} />
                    </Link>
                </div>

                <div className={styles.grid}>
                    {packages.map((pkg) => (
                        <article key={pkg.title} className={`${styles.card} ${pkg.featured ? styles.featured : ''}`}>
                            <div>
                                <div className={styles.cardTag}>{pkg.tag}</div>
                                <h3 className={styles.cardTitle}>{pkg.title}</h3>
                                <p className={styles.cardDesc}>{pkg.desc}</p>
                                <ul className={styles.list}>
                                    {pkg.items.map((it) => (
                                        <li key={it} className={styles.item}>
                                            <Check size={15} className={styles.check} />
                                            <span>{it}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <a
                                href={whatsappLink(`Merhaba OZC Dekorasyon, "${pkg.title}" için ücretsiz keşif ve fiyat bilgisi almak istiyorum.`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={pkg.featured ? 'btn-gold' : 'btn-primary'}
                                style={{ width: '100%' }}
                            >
                                <span>Bu Paket İçin Fiyat Al</span>
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
