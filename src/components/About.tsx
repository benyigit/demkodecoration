'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './About.module.css';

function useIntersection(threshold = 0.1) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold]);
    return { ref, visible };
}

const features = [
    {
        title: 'Uzman Kadro',
        desc: '15 yılı aşkın deneyimli ustalar ve teknisyenler',
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
    },
    {
        title: 'Hızlı Teslimat',
        desc: 'Söz verilen sürede, eksiksiz teslim garantisi',
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
    },
    {
        title: 'Kaliteli Malzeme',
        desc: 'Önde gelen markaların garanti belgeli ürünleri',
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>,
    },
    {
        title: 'Güvenilir Hizmet',
        desc: 'Sözleşmeli çalışma, şeffaf fiyat politikası',
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
    },
    {
        title: 'Temiz İş',
        desc: 'İşin ardında mükemmel temizlik ve düzen',
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>,
    },
    {
        title: '7/24 Destek',
        desc: 'Acil durumlar için her zaman ulaşılabilir',
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
    },
];

export default function About() {
    const { ref: leftRef, visible: leftVisible } = useIntersection(0.2);
    const { ref: rightRef, visible: rightVisible } = useIntersection(0.2);

    return (
        <section className={`${styles.about} section`} id="hakkimizda">
            <div className="container">
                <div className={styles.inner}>
                    {/* Left: Features grid */}
                    <div ref={leftRef} className={`${styles.visual} ${leftVisible ? styles.visible : ''}`}>
                        <div className={styles.visualCard}>
                            <div className={styles.visualGrid}>
                                {features.map((f, i) => (
                                    <div key={i} className={styles.featureItem}>
                                        <div className={styles.featureIcon}>{f.icon}</div>
                                        <div>
                                            <div className={styles.featureTitle}>{f.title}</div>
                                            <div className={styles.featureDesc}>{f.desc}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.floatingBadge}>
                            <div className={styles.floatingNum}>15+</div>
                            <div className={styles.floatingLabel}>Yıllık<br />Deneyim</div>
                        </div>
                    </div>

                    {/* Right: Text */}
                    <div ref={rightRef} className={`${styles.textSide} ${rightVisible ? styles.visible : ''}`}>
                        <div className="tag">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                            Hakkımızda
                        </div>

                        <h2 className="section-title" style={{ marginTop: 16, marginBottom: 16 }}>
                            Kaliteli İşçilik,<br />
                            <span className="gradient-text">Güvenilir Hizmet</span>
                        </h2>

                        <p className={styles.desc}>
                            <strong style={{ color: '#f97316' }}>OZCA Dekorasyon</strong> olarak 15 yılı aşkın deneyimimizle
                            Gaziosmanpaşa ve İstanbul&apos;da evleri ve işyerini yeniliyoruz. Boya badanadan elektrik tesisatına,
                            fayans döşemeden çatı tamirine kadar geniş hizmet yelpazemizle tüm tadilat ihtiyaçlarınızı
                            tek adımda çözüyoruz.
                        </p>

                        {/* Stats */}
                        <div className={styles.statsBar}>
                            {[
                                { val: '500+', lbl: 'Tamamlanan Proje' },
                                { val: '200+', lbl: 'Mutlu Müşteri' },
                                { val: '%98', lbl: 'Memnuniyet' },
                            ].map((s, i) => (
                                <div key={i} className={styles.statBox}>
                                    <div className={styles.statVal}>{s.val}</div>
                                    <div className={styles.statLbl}>{s.lbl}</div>
                                </div>
                            ))}
                        </div>

                        <a href="#iletisim" className="btn-primary" style={{ marginTop: 28 }} id="about-cta">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                            <span>Teklif Al</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
