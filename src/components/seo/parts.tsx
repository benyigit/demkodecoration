import Link from 'next/link';
import styles from './Seo.module.css';
import { SITE, whatsappLink } from '@/lib/site';

export function PageHero({ crumbs, h1, lead }: { crumbs: { name: string; href?: string }[]; h1: string; lead: string }) {
    return (
        <header className={styles.hero}>
            <div className="container">
                <nav className={styles.crumbs} aria-label="Breadcrumb">
                    {crumbs.map((c, i) => (
                        <span key={i}>
                            {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                            {i < crumbs.length - 1 ? ' › ' : ''}
                        </span>
                    ))}
                </nav>
                <h1 className={styles.h1}>{h1}</h1>
                <p className={styles.lead}>{lead}</p>
                <div className={styles.ctas}>
                    <a href={`tel:${SITE.phone}`} className="btn-gold">
                        <span>Hemen Ara: {SITE.phoneDisplay}</span>
                    </a>
                    <a
                        href={whatsappLink(`Merhaba OZC Dekorasyon, "${h1}" hakkında bilgi ve ücretsiz keşif almak istiyorum.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp"
                    >
                        <span>WhatsApp&apos;tan Fotoğraf Gönder</span>
                    </a>
                </div>
            </div>
        </header>
    );
}

export function Faq({ faqs, title = 'Sık Sorulan Sorular' }: { faqs: { q: string; a: string }[]; title?: string }) {
    return (
        <section className={styles.faq}>
            <h2 className={styles.h2}>{title}</h2>
            {faqs.map((f, i) => (
                <details key={i}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                </details>
            ))}
        </section>
    );
}

export function CtaBox({ title = 'Ücretsiz Keşif ve Net Fiyat Alın' }: { title?: string }) {
    return (
        <aside className={styles.cta}>
            <h2>{title}</h2>
            <p>Gaziosmanpaşa ve çevresinde keşif ücretsiz. WhatsApp&apos;tan fotoğraf gönderin veya hemen arayın.</p>
            <div className={styles.ctaBtns}>
                <a href={`tel:${SITE.phone}`} className={styles.ctaBtn}>Ara: {SITE.phoneDisplay}</a>
                <a
                    href={whatsappLink('Merhaba OZC Dekorasyon, ücretsiz keşif ve fiyat teklifi almak istiyorum.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.ctaBtn} ${styles.ctaBtnAlt}`}
                >
                    WhatsApp&apos;tan Yaz
                </a>
            </div>
        </aside>
    );
}

export { styles };
