import Link from 'next/link';
import Image from 'next/image';
import { categories } from '@/lib/data';
import { getServiceById } from '@/lib/seo-content';
import { seoGuides } from '@/lib/seo-guides';
import { districts } from '@/lib/districts';
import { SITE } from '@/lib/site';
import styles from './Footer.module.css';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div>
                        <div className={styles.brandWrap}>
                            <Image src="/logo-light.png" alt="OZC Dekorasyon" width={48} height={53} />
                            <div>
                                <div className={styles.brandName}>OZC DEKORASYON</div>
                                <div className={styles.brandSub}>OZCA · Gaziosmanpaşa</div>
                            </div>
                        </div>
                        <p className={styles.desc}>
                            Gaziosmanpaşa ve çevresinde boya badana, su ve elektrik tesisatı, banyo-mutfak tadilatı,
                            laminat parke, mutfak dolabı, kapı ve nalbur yapı malzemeleri tek ekipte.
                        </p>
                        <div className={styles.contactBlock}>
                            <a href={`tel:${SITE.phone}`} className={styles.contactLink}>Tel: {SITE.phoneDisplay}</a>
                            <span style={{ fontSize: 13.5, color: '#a6a096' }}>Baharlı Yol Sk., 34240 Gaziosmanpaşa / İstanbul</span>
                        </div>
                    </div>

                    <div>
                        <h4 className={styles.colTitle}>Hizmetlerimiz</h4>
                        <ul className={styles.list}>
                            {categories.slice(0, 7).map((cat) => (
                                <li key={cat.id}>
                                    <Link href={`/hizmetler/${getServiceById(cat.id)?.slug}`} className={styles.link}>
                                        {cat.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className={styles.colTitle}>Diğer Hizmetler</h4>
                        <ul className={styles.list}>
                            {categories.slice(7).map((cat) => (
                                <li key={cat.id}>
                                    <Link href={`/hizmetler/${getServiceById(cat.id)?.slug}`} className={styles.link}>
                                        {cat.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className={styles.colTitle}>Nalbur &amp; Kurumsal</h4>
                        <ul className={styles.list}>
                            <li><Link href="/gaziosmanpasa-nalbur" className={styles.link}>Gaziosmanpaşa Nalbur &amp; Hırdavat</Link></li>
                            <li><Link href="/yeni-evlenenlere-ev-tadilati" className={styles.link}>Yeni Evlenenlere Ev Tadilatı</Link></li>
                            <li><Link href="/hizmet-bolgeleri" className={styles.link}>Hizmet Bölgeleri (17 Mahalle)</Link></li>
                            <li><Link href="/rehber" className={styles.link}>Tadilat &amp; Fiyat Rehberi</Link></li>
                            <li><Link href="/sss" className={styles.link}>Sık Sorulan Sorular</Link></li>
                        </ul>
                    </div>
                </div>

                <div className={styles.guidesBar}>
                    <div className={styles.colTitle}>İstanbul Tadilat &amp; Tesisat Bölgeleri</div>
                    <div className={styles.guidesList}>
                        {districts.map((d) => (
                            <Link key={d.slug} href={`/bolgeler/${d.slug}`} className={styles.guideLink}>
                                {d.name} Tadilat
                            </Link>
                        ))}
                    </div>
                </div>

                {/* SEO & GEO rehber iç bağlantıları */}
                <div className={styles.guidesBar}>
                    <div className={styles.colTitle}>Gaziosmanpaşa Tadilat, Nalbur ve Bölge Rehberleri</div>
                    <div className={styles.guidesList}>
                        {seoGuides.map((g) => (
                            <Link key={g.slug} href={`/rehber/${g.slug}`} className={styles.guideLink}>
                                {g.h1}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className={styles.bottom}>
                    <span>© {year} OZC Dekorasyon (OZCA Dekorasyon). Tüm hakları saklıdır.</span>
                    <span>Gaziosmanpaşa Tadilat · Tesisat · Dekorasyon · Nalbur</span>
                </div>
            </div>
        </footer>
    );
}
