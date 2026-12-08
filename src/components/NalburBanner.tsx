import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/lib/site';
import styles from './NalburBanner.module.css';

const materialTags = [
    'İç & Dış Cephe Boya',
    'Saten Alçı & Sıva',
    'PPRC Su Tesisatı',
    'Elektrik Kablo & Priz',
    'Banyo Su Yalıtımı',
    'Silikon, Derz & Yapıştırıcı',
    'Kapı Kilidi & Menteşe',
    'Hırdavat & Montaj',
];

export default function NalburBanner() {
    return (
        <section className={styles.banner} id="nalbur">
            <div className="container">
                <div className={styles.grid}>
                    <div>
                        <div className="eyebrow" style={{ color: 'var(--gold)' }}>
                            Gaziosmanpaşa Nalbur &amp; Yapı Malzemeleri
                        </div>
                        <h2 className={styles.title}>
                            Doğru Malzeme ve Usta Desteği Tek Noktada
                        </h2>
                        <p className={styles.desc}>
                            Tadilat yaparken eksik parça, uyumsuz boru çapı veya yanlış boya seçimi hem zaman hem bütçe
                            kaybettirir. OZC (OZCA) Dekorasyon olarak boya, tesisat, elektrik ve hırdavat malzemelerinde
                            doğru ürün tedariği ve işçiliği bir arada sunuyoruz.
                        </p>
                        <div className={styles.tags}>
                            {materialTags.map((t) => (
                                <span key={t} className={styles.tag}>{t}</span>
                            ))}
                        </div>
                        <div className={styles.actions}>
                            <Link href="/gaziosmanpasa-nalbur" className="btn-gold" id="nalbur-detail-btn">
                                <span>Nalbur &amp; Malzeme Detayları</span>
                                <ArrowRight size={16} />
                            </Link>
                            <a
                                href={whatsappLink('Merhaba OZC Dekorasyon, nalbur/yapı malzemesi ve tadilat hakkında bilgi almak istiyorum.')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-whatsapp"
                            >
                                <MessageCircle size={16} />
                                <span>WhatsApp&apos;tan Sor</span>
                            </a>
                        </div>
                    </div>

                    <div className={styles.photoWrap}>
                        <Image
                            src="/images/project-nalbur.jpg"
                            alt="Gaziosmanpaşa nalbur, boya, su tesisatı, elektrik ve hırdavat yapı malzemeleri"
                            fill
                            sizes="(max-width: 900px) 100vw, 560px"
                            className={styles.photo}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
