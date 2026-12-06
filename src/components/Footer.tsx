import styles from './Footer.module.css';
import { categories } from '@/lib/data';
import { getServiceById } from '@/lib/seo-content';
import Link from 'next/link';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    {/* Brand */}
                    <div className={styles.brandCol}>
                        <svg width="200" height="47" viewBox="0 0 340 80" role="img" aria-label="OZCA Dekorasyon" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20 50 L45 25" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
                            <path d="M40 30 L50 20 L60 30 L50 40 Z" stroke="#f97316" strokeWidth="4" />
                            <path d="M30 20 L55 45" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
                            <circle cx="55" cy="45" r="4" fill="#f97316" />
                            <text x="80" y="52" style={{ fontFamily: "var(--font-outfit), sans-serif" }} fontSize="38" fontWeight="300" fill="#334155">ozc<tspan fontWeight="900" fill="#f97316">a</tspan><tspan fontSize="14" fontWeight="600" letterSpacing="3" dx="6">DEKORASYON</tspan></text>
                        </svg>

                        <p className={styles.brandDesc}>
                            Gaziosmanpaşa ve çevresinde tadilat, tesisat, boya badana, parke,
                            mutfak dolabı ve komple ev yenileme hizmetleri. Yeni evlenenlere özel paketler.
                        </p>
                    </div>

                    {/* Services */}
                    <div className={styles.col}>
                        <h4 className={styles.colTitle}>Hizmetlerimiz</h4>
                        <ul className={styles.linkList}>
                            {categories.slice(0, 7).map(cat => (
                                <li key={cat.id}>
                                    <Link href={`/hizmetler/${getServiceById(cat.id)?.slug}`} className={styles.link}>{cat.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.col}>
                        <h4 className={styles.colTitle}>Diğer Hizmetler</h4>
                        <ul className={styles.linkList}>
                            {categories.slice(7).map(cat => (
                                <li key={cat.id}>
                                    <Link href={`/hizmetler/${getServiceById(cat.id)?.slug}`} className={styles.link}>{cat.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className={styles.col}>
                        <h4 className={styles.colTitle}>İletişim</h4>
                        <div className={styles.contactList}>
                            <a href="tel:+905372184638" className={styles.contactItem}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                <span>0537 218 4638</span>
                            </a>
                            <a href="mailto:info@powdekorasyon.com" className={styles.contactItem}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                                <span>info@powdekorasyon.com</span>
                            </a>
                            <a href="#" className={styles.contactItem}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                                <span>Gaziosmanpaşa, İstanbul</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className={styles.divider} />

                <div className={styles.bottom}>
                    <p className={styles.copyright}>© {year} OZCA Dekorasyon. Tüm hakları saklıdır.</p>
                    <p className={styles.credits}>Kaliteli Hizmet · Güvenilir İşçilik · Zamanında Teslimat</p>
                </div>
            </div>
        </footer>
    );
}
