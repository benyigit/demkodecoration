'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Phone, MessageCircle, CheckCircle2 } from 'lucide-react';
import { SITE, NEIGHBORHOODS, whatsappLink } from '@/lib/site';
import { categories } from '@/lib/data';
import styles from './Hero.module.css';

const processSteps = [
    { num: '01', title: 'Fotoğraf Atın veya Arayın', desc: 'WhatsApp\'tan odanın fotoğrafını gönderin, aynı gün ön bilgi alın.' },
    { num: '02', title: 'Ücretsiz Keşif', desc: 'Gaziosmanpaşa ve çevresinde yerinde ölçü ve inceleme ücretsizdir.' },
    { num: '03', title: 'Net Yazılı Fiyat', desc: 'Malzeme ve işçilik kalemleri baştan konuşulur, sürpriz masraf çıkmaz.' },
    { num: '04', title: 'Temiz & Zamanında Teslim', desc: 'Eşyalar korunur, iş söz verilen günde temizlenip teslim edilir.' },
];

export default function Hero() {
    const [service, setService] = useState('Komple Ev Tadilatı');
    const [neighborhood, setNeighborhood] = useState('Gaziosmanpaşa Merkez');

    const handleQuickQuote = (e: React.FormEvent) => {
        e.preventDefault();
        const url = whatsappLink(
            `Merhaba OZC Dekorasyon, ${neighborhood} bölgesinde "${service}" için ücretsiz keşif ve fiyat bilgisi almak istiyorum.`
        );
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <section className={styles.hero} id="anasayfa">
            <div className="container">
                <div className={styles.grid}>
                    <div>
                        <div className="eyebrow">Gaziosmanpaşa · Tadilat, Dekorasyon &amp; Nalbur</div>
                        <h1 className={styles.h1}>
                            Evinizi Tek Ekiple, <span className={styles.accent}>Temiz ve Net Fiyatla</span> Yeniliyoruz
                        </h1>
                        <p className={styles.lead}>
                            <strong>OZC (OZCA) Dekorasyon</strong> olarak Gaziosmanpaşa&apos;da boya badana, su ve elektrik
                            tesisatı, banyo-mutfak yenileme, parke, kapı, mutfak dolabı ve nalbur malzeme tedariğini tek çatı
                            altında yapıyoruz. Yeni evlenenlere bütçeye uygun anahtar teslim paketler.
                        </p>

                        <div className={styles.actions}>
                            <a href={`tel:${SITE.phone}`} className="btn-primary" id="hero-cta-call">
                                <Phone size={17} />
                                <span>Hemen Ara: {SITE.phoneDisplay}</span>
                            </a>
                            <a
                                href={whatsappLink('Merhaba OZC Dekorasyon, fotoğraf gönderip ön fiyat almak istiyorum.')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-whatsapp"
                                id="hero-cta-whatsapp"
                            >
                                <MessageCircle size={17} />
                                <span>WhatsApp&apos;tan Fotoğraf At</span>
                            </a>
                        </div>

                        <div className={styles.points}>
                            <div className={styles.point}>
                                <CheckCircle2 size={16} className={styles.pointIcon} />
                                <span>Gaziosmanpaşa&apos;da ücretsiz keşif</span>
                            </div>
                            <div className={styles.point}>
                                <CheckCircle2 size={16} className={styles.pointIcon} />
                                <span>Malzeme + işçilik tek noktadan</span>
                            </div>
                            <div className={styles.point}>
                                <CheckCircle2 size={16} className={styles.pointIcon} />
                                <span>Yeni evlenenlere özel paketler</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.visualCol}>
                        <div className={styles.photoFrame}>
                            <Image
                                src="/images/hero-living.jpg"
                                alt="OZC Dekorasyon Gaziosmanpaşa yenilenmiş salon, parke, boya ve lake kapı uygulaması"
                                fill
                                sizes="(max-width: 980px) 100vw, 560px"
                                className={styles.photo}
                                priority
                            />
                        </div>

                        <div className={styles.quickBox}>
                            <div className={styles.quickTitle}>30 Saniyede Hızlı Keşif / Fiyat İste</div>
                            <div className={styles.quickSub}>İşinizi ve mahallenizi seçin, WhatsApp&apos;tan hemen fiyat konuşalım.</div>
                            <form className={styles.quickForm} onSubmit={handleQuickQuote} id="hero-quick-form">
                                <select
                                    aria-label="Hizmet seçin"
                                    className={styles.input}
                                    value={service}
                                    onChange={(e) => setService(e.target.value)}
                                    id="hero-select-service"
                                >
                                    <option value="Komple Ev Tadilatı">Komple Ev Tadilatı</option>
                                    <option value="Yeni Evlenenlere Yenileme Paketi">Yeni Evlenenlere Paket</option>
                                    <option value="Nalbur & Malzeme Tedariği">Nalbur &amp; Yapı Malzemesi</option>
                                    {categories.map((c) => (
                                        <option key={c.id} value={c.name}>{c.name}</option>
                                    ))}
                                </select>
                                <select
                                    aria-label="Mahalle seçin"
                                    className={styles.input}
                                    value={neighborhood}
                                    onChange={(e) => setNeighborhood(e.target.value)}
                                    id="hero-select-neighborhood"
                                >
                                    <option value="Gaziosmanpaşa Merkez">Gaziosmanpaşa Merkez</option>
                                    {NEIGHBORHOODS.map((n) => (
                                        <option key={n.slug} value={`${n.name} Mahallesi`}>{n.name} Mahallesi</option>
                                    ))}
                                    <option value="Çevre İlçe (İstanbul)">Çevre İlçe (İstanbul)</option>
                                </select>
                                <button type="submit" className={styles.submitBtn} id="hero-quick-submit">
                                    Fiyat Al
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className={styles.processBar}>
                    {processSteps.map((step) => (
                        <div key={step.num} className={styles.stepCard}>
                            <div className={styles.stepNum}>ADIM {step.num}</div>
                            <div className={styles.stepTitle}>{step.title}</div>
                            <p className={styles.stepDesc}>{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
