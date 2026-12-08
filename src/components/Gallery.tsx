'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { whatsappLink } from '@/lib/site';
import styles from './Gallery.module.css';

const items = [
    {
        src: '/images/hero-living.jpg',
        cat: 'Komple Yenileme',
        title: 'Salon Boya, Gizli LED Tavan & Parke',
        sub: 'Saten alçı, silikonlu boya, meşe laminat parke ve lake iç kapı',
        alt: 'OZC Dekorasyon Gaziosmanpaşa salon boya, gizli LED tavan, laminat parke ve lake kapı yenileme',
    },
    {
        src: '/images/project-bathroom.jpg',
        cat: 'Banyo & Fayans',
        title: 'Komple Banyo Yenileme & Duşakabin',
        sub: 'Su yalıtımı, büyük ebat seramik, cam duşakabin ve banyo dolabı',
        alt: 'OZC Dekorasyon Gaziosmanpaşa komple banyo tadilatı, fayans döşeme ve cam duşakabin montajı',
    },
    {
        src: '/images/project-kitchen.jpg',
        cat: 'Mutfak & Marangoz',
        title: 'Ölçüye Özel Mutfak Dolabı & Tezgah',
        sub: 'Ankastre uyumlu dolap, kuvars tezgah ve tezgah altı LED',
        alt: 'OZC Dekorasyon Gaziosmanpaşa ölçüye özel modern mutfak dolabı ve kuvars tezgah uygulaması',
    },
    {
        src: '/images/project-painting.jpg',
        cat: 'Boya, Parke & Kapı',
        title: 'Daire Boya Badana, Parke & Lake Kapı',
        sub: 'Pürüzsüz duvar yüzeyi, süpürgelik ve iç kapı montajı',
        alt: 'OZC Dekorasyon Gaziosmanpaşa iç cephe boya badana, laminat parke ve lake kapı montajı',
    },
    {
        src: '/images/project-hallway.jpg',
        cat: 'Marangoz & Aydınlatma',
        title: 'Özel Ölçü Vestiyer, Portmanto & Spot',
        sub: 'Antre dolabı, ahşap çıta detayları ve tavan spot aydınlatma',
        alt: 'OZC Dekorasyon Gaziosmanpaşa özel ölçü vestiyer, portmanto, kapı ve spot aydınlatma',
    },
    {
        src: '/images/project-nalbur.jpg',
        cat: 'Nalbur & Malzeme',
        title: 'Boya, Tesisat & Yapı Malzemeleri',
        sub: 'Doğru malzeme seçimi, metraj hesabı ve anahtar teslim uygulama',
        alt: 'OZC Dekorasyon Gaziosmanpaşa nalbur, boya, su tesisatı ve elektrik yapı malzemeleri',
    },
];

export default function Gallery() {
    const [selected, setSelected] = useState<number | null>(null);

    return (
        <section className="section" id="galeri">
            <div className="container">
                <div className={styles.header}>
                    <div>
                        <div className="eyebrow">Uygulama Örnekleri</div>
                        <h2 className="section-title">Temiz İşçilik, Modern Detaylar</h2>
                        <p className="section-desc">
                            Banyo, mutfak, salon, parke, kapı ve marangoz uygulamalarımızda odaklandığımız işçilik standardı.
                        </p>
                    </div>
                </div>

                <div className={styles.grid}>
                    {items.map((item, idx) => (
                        <button
                            key={item.title}
                            type="button"
                            className={styles.card}
                            onClick={() => setSelected(idx)}
                            id={`gallery-item-${idx}`}
                        >
                            <div className={styles.imgWrap}>
                                <Image
                                    src={item.src}
                                    alt={item.alt}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 380px"
                                    className={styles.img}
                                />
                            </div>
                            <div className={styles.meta}>
                                <div className={styles.cat}>{item.cat}</div>
                                <div className={styles.title}>{item.title}</div>
                                <div className={styles.sub}>{item.sub}</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {selected !== null && (
                <div className={styles.lightbox} onClick={() => setSelected(null)} role="dialog" aria-modal="true">
                    <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
                        <button
                            type="button"
                            className={styles.closeBtn}
                            onClick={() => setSelected(null)}
                            aria-label="Kapat"
                        >
                            <X size={20} />
                        </button>
                        <div className={styles.lightboxImgWrap}>
                            <Image
                                src={items[selected].src}
                                alt={items[selected].alt}
                                fill
                                sizes="920px"
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                        <div className={styles.lightboxFoot}>
                            <div>
                                <div className={styles.cat}>{items[selected].cat}</div>
                                <div className={styles.title}>{items[selected].title}</div>
                            </div>
                            <a
                                href={whatsappLink(`Merhaba OZC Dekorasyon, "${items[selected].title}" benzeri bir çalışma için fiyat almak istiyorum.`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-whatsapp"
                            >
                                Benzer İş İçin Fiyat Al
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
