'use client';

import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero} id="anasayfa">
            <div className={styles.heroBg} />
            <div className={styles.overlay} />

            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <div className={styles.heroContent}>
                    {/* Badge */}
                    <div className={styles.badge}>
                        <span className={styles.badgeDot} />
                        <span>Güvenilir Tadilat &amp; Tesisat Hizmetleri</span>
                    </div>

                    {/* Title */}
                    <h1 className={styles.title}>
                        Gaziosmanpaşa&apos;da Evinizi{' '}
                        <span className={styles.titleHighlight}>Baştan</span>
                        {' '}Yaratıyoruz
                    </h1>

                    {/* Subtitle */}
                    <p className={styles.subtitle}>
                        Boya badana, tesisat, elektrik, parke, mutfak dolabı ve banyo yenilemeden komple ev tadilatına kadar
                        tüm ihtiyaçlarınız için <strong style={{ color: '#f97316' }}>OZCA Dekorasyon</strong> yanınızda.
                    </p>

                    {/* CTA */}
                    <div className={styles.ctaGroup}>
                        <a href="#iletisim" className="btn-primary" id="hero-cta-primary">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><polyline points="10 17 15 12 10 7" /><line x1="15" y1="12" x2="3" y2="12" /></svg>
                            <span>Ücretsiz Keşif</span>
                        </a>
                        <a href="#hizmetler" className="btn-outline" style={{ borderColor: 'rgba(255,255,255,0.25)', color: '#fff' }} id="hero-cta-services">
                            <span>Hizmetlerimiz</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                        </a>
                    </div>

                    {/* Stats */}
                    <div className={styles.statsRow}>
                        {[
                            { value: '500+', label: 'Proje' },
                            { value: '15+', label: 'Yıl Deneyim' },
                            { value: '200+', label: 'Müşteri' },
                            { value: '14', label: 'Kategori' },
                        ].map((stat, i) => (
                            <div key={i} className={styles.statItem}>
                                <div className={styles.statValue}>{stat.value}</div>
                                <div className={styles.statLabel}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom curve */}
            <div className={styles.bottomCurve}>
                <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path d="M0 80L1440 80L1440 40C1440 40 1200 0 720 0C240 0 0 40 0 40L0 80Z" fill="#ffffff" />
                </svg>
            </div>
        </section>
    );
}
