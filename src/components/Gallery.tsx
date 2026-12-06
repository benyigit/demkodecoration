'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './Gallery.module.css';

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

// Gerçek Unsplash görselleri - yüksek kalite tadilat fotoğrafları
const galleryItems = [
    {
        label: 'Banyo Yenileme',
        category: 'banyo',
        color: '#06b6d4',
        img: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80',
        tag: 'Banyo & Mutfak',
    },
    {
        label: 'İç Mekan Boyası',
        category: 'boya',
        color: '#f97316',
        img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&q=80',
        tag: 'Boya & Sıva',
    },
    {
        label: 'Mutfak Tadilat',
        category: 'mutfak',
        color: '#8b5cf6',
        img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
        tag: 'Banyo & Mutfak',
    },
    {
        label: 'Laminant Parke',
        category: 'zemin',
        color: '#d97706',
        img: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=600&q=80',
        tag: 'Zemin',
    },
    {
        label: 'Fayans Döşeme',
        category: 'fayans',
        color: '#10b981',
        img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80',
        tag: 'Banyo & Mutfak',
    },
    {
        label: 'Duşakabin Montaj',
        category: 'dusakabin',
        color: '#3b82f6',
        img: 'https://images.unsplash.com/photo-1564540586988-aa4e53c3d799?w=600&q=80',
        tag: 'Banyo & Mutfak',
    },
    {
        label: 'Alçı / Sıva',
        category: 'alcı',
        color: '#ec4899',
        img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
        tag: 'Boya & Sıva',
    },
    {
        label: 'Elektrik Tesisatı',
        category: 'elektrik',
        color: '#eab308',
        img: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80',
        tag: 'Tesisat',
    },
    {
        label: 'Genel Tadilat',
        category: 'diger',
        color: '#84cc16',
        img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
        tag: 'Diğer',
    },
];

const filterTabs = ['Tümü', 'Boya & Sıva', 'Banyo & Mutfak', 'Zemin', 'Tesisat', 'Diğer'];

export default function Gallery() {
    const { ref: headRef, visible: headVisible } = useIntersection(0.2);
    const [activeTab, setActiveTab] = useState('Tümü');
    const [lightbox, setLightbox] = useState<number | null>(null);

    const filtered = activeTab === 'Tümü'
        ? galleryItems
        : galleryItems.filter(item => item.tag === activeTab);

    return (
        <section className={`${styles.gallery} section`} id="galeri">
            <div className="container">
                {/* Header */}
                <div ref={headRef} className={`${styles.head} ${headVisible ? styles.headVisible : ''}`}>
                    <div className="tag"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg> Galeri</div>
                    <h2 className="section-title" style={{ marginTop: 16 }}>
                        Tamamlanan
                        <br />
                        <span className="gradient-text">Projelerimiz</span>
                    </h2>
                    <p className="section-desc" style={{ marginTop: 16 }}>
                        Gerçekleştirdiğimiz projelerden seçmeler. Her proje titizlik ve özenle tamamlanmıştır.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className={styles.filterRow}>
                    {filterTabs.map((tab) => (
                        <button
                            key={tab}
                            className={`${styles.filterBtn} ${activeTab === tab ? styles.filterActive : ''}`}
                            onClick={() => setActiveTab(tab)}
                            id={`filter-${tab}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className={styles.grid}>
                    {filtered.map((item, i) => (
                        <div
                            key={item.category + i}
                            className={styles.gridItem}
                            style={{ '--item-color': item.color } as React.CSSProperties}
                            onClick={() => setLightbox(galleryItems.indexOf(item))}
                            id={`gallery-item-${i}`}
                        >
                            <div className={styles.imgWrapper}>
                                <Image
                                    src={item.img}
                                    alt={`${item.label} - OZCA Dekorasyon Gaziosmanpaşa tadilat çalışması`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    style={{ objectFit: 'cover' }}
                                    unoptimized
                                />
                            </div>
                            <div className={styles.itemOverlay}>
                                <span className={styles.itemLabel}>{item.label}</span>
                                <span className={styles.itemTag}>{item.tag}</span>
                            </div>
                            <div className={styles.itemHoverOverlay}>
                                <span className={styles.zoomIcon}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /><line x1="11" y1="8" x2="11" y2="14" /><line x1="8" y1="11" x2="14" y2="11" /></svg></span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Banner */}
                <div className={styles.ctaBanner}>
                    <div className={styles.ctaBannerText}>
                        <h3>Projeniz İçin Ücretsiz Keşif Talep Edin</h3>
                        <p>Ustalarımız yerinde inceleme yaparak size en uygun teklifi sunar.</p>
                    </div>
                    <a href="#iletisim" className="btn-primary" id="gallery-cta">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                        <span>Hemen İletişime Geçin</span>
                    </a>
                </div>
            </div>

            {/* Lightbox */}
            {lightbox !== null && (
                <div className={styles.lightbox} onClick={() => setLightbox(null)}>
                    <button className={styles.lightboxClose} onClick={() => setLightbox(null)}>✕</button>
                    <div className={styles.lightboxInner} onClick={e => e.stopPropagation()}>
                        <div className={styles.lightboxImgWrap}>
                            <Image
                                src={galleryItems[lightbox].img}
                                alt={`${galleryItems[lightbox].label} - OZCA Dekorasyon Gaziosmanpaşa tadilat çalışması`}
                                fill
                                style={{ objectFit: 'contain' }}
                                unoptimized
                            />
                        </div>
                        <div className={styles.lightboxCaption}>
                            <span>{galleryItems[lightbox].label}</span>
                            <span className={styles.lightboxTag}>{galleryItems[lightbox].tag}</span>
                        </div>
                        <div className={styles.lightboxNav}>
                            <button
                                className={styles.lightboxBtn}
                                onClick={() => setLightbox((lightbox - 1 + galleryItems.length) % galleryItems.length)}
                            >← Önceki</button>
                            <span>{lightbox + 1} / {galleryItems.length}</span>
                            <button
                                className={styles.lightboxBtn}
                                onClick={() => setLightbox((lightbox + 1) % galleryItems.length)}
                            >Sonraki →</button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
