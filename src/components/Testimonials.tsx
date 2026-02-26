'use client';

import { useEffect, useRef, useState } from 'react';
import { testimonials } from '@/lib/data';
import styles from './Testimonials.module.css';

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

const StarIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#f97316" stroke="#f97316" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
);

export default function Testimonials() {
    const { ref: headRef, visible: headVisible } = useIntersection(0.2);
    const [active, setActive] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActive(prev => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className={`${styles.section} section`} id="referanslar">
            <div className="container">
                {/* Header */}
                <div ref={headRef} className={`${styles.head} ${headVisible ? styles.headVisible : ''}`}>
                    <div className="tag">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="#f97316" stroke="#f97316" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                        Müşteri Yorumları
                    </div>
                    <h2 className="section-title" style={{ marginTop: 16 }}>
                        Müşterilerimiz<br />
                        <span className="gradient-text">Ne Diyor?</span>
                    </h2>
                </div>

                {/* Carousel */}
                <div className={styles.carousel}>
                    <div className={styles.cards} style={{ transform: `translateX(-${active * 100}%)` }}>
                        {testimonials.map((t, i) => (
                            <div key={i} className={styles.card}>
                                <div className={styles.quoteIcon}>&ldquo;</div>

                                <div className={styles.stars}>
                                    {Array(5).fill(null).map((_, si) => <StarIcon key={si} />)}
                                </div>

                                <p className={styles.text}>{t.text}</p>

                                <div className={styles.author}>
                                    <div className={styles.avatar}>{t.avatar}</div>
                                    <div>
                                        <div className={styles.authorName}>{t.name}</div>
                                        <div className={styles.authorTitle}>{t.title}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.dots}>
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                                onClick={() => setActive(i)}
                                id={`testimonial-dot-${i}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Trust badges */}
                <div className={styles.trustRow}>
                    {[
                        { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>, text: 'Sigortalı Çalışma' },
                        { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>, text: 'Sözleşmeli Hizmet' },
                        { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" /></svg>, text: 'Anahtar Teslim' },
                        { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>, text: 'Memnuniyet Garantisi' },
                    ].map((b, i) => (
                        <div key={i} className={styles.trustBadge}>
                            <span className={styles.trustIcon}>{b.icon}</span>
                            <span className={styles.trustText}>{b.text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
