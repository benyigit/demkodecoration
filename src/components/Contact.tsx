'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './Contact.module.css';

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

const services = [
    'Boya Badana', 'Alçı / Sıva', 'Duvar Kırma / Örme',
    'Banyo / Mutfak Fayansı', 'Duşakabin Montajı', 'Kompak Sistem',
    'Laminant Parke', 'Mutfak Dolabı', 'Su Tesisatı',
    'Çatı Tamirat', 'Kapı Sistemleri', 'Elektrik Tesisatı',
    'Pimapen Pencere', 'Demir Kaynak',
];

const contactItems = [
    {
        icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
        label: 'Telefon',
        value: '0537 218 4638',
        href: 'tel:+905372184638',
    },
    {
        icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>,
        label: 'WhatsApp',
        value: '0537 218 4638',
        href: 'https://wa.me/905372184638',
    },
    {
        icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
        label: 'E-posta',
        value: 'info@powdekorasyon.com',
        href: 'mailto:info@powdekorasyon.com',
    },
    {
        icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>,
        label: 'Adres',
        value: 'Gaziosmanpaşa, İstanbul (tüm mahallelere hizmet)',
        href: '#',
    },
];

export default function Contact() {
    const { ref, visible } = useIntersection(0.1);
    const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const msg = `Merhaba! OZCA Dekorasyon web sitesinden iletişim formu:\n\nAd: ${form.name}\nTelefon: ${form.phone}\nE-posta: ${form.email}\nHizmet: ${form.service}\nMesaj: ${form.message}`;
        const waUrl = `https://wa.me/905372184638?text=${encodeURIComponent(msg)}`;
        window.open(waUrl, '_blank');
        setSubmitted(true);
    };

    return (
        <section className={`${styles.contact} section`} id="iletisim">
            <div className="container">
                <div ref={ref} className={`${styles.inner} ${visible ? styles.visible : ''}`}>
                    {/* Info */}
                    <div className={styles.infoSide}>
                        <div className="tag">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                            İletişim
                        </div>
                        <h2 className="section-title" style={{ marginTop: 16 }}>
                            Bizimle<br />
                            <span className="gradient-text">İletişime Geçin</span>
                        </h2>
                        <p className="section-desc" style={{ marginTop: 16 }}>
                            Projeniz hakkında ücretsiz keşif ve detaylı teklif almak için hemen iletişime geçin.
                        </p>

                        <div className={styles.contactItems}>
                            {contactItems.map((item, i) => (
                                <a key={i} href={item.href} className={styles.contactItem} id={`contact-item-${i}`}>
                                    <div className={styles.contactIcon}>{item.icon}</div>
                                    <div>
                                        <div className={styles.contactLabel}>{item.label}</div>
                                        <div className={styles.contactValue}>{item.value}</div>
                                    </div>
                                    <div className={styles.contactArrow}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                                    </div>
                                </a>
                            ))}
                        </div>

                        {/* Working hours */}
                        <div className={styles.hoursCard}>
                            <div className={styles.hoursTitle}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: '-2px', marginRight: 6 }}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                                Çalışma Saatleri
                            </div>
                            <div className={styles.hoursRow}>
                                <span>Pazartesi - Cumartesi</span>
                                <span className={styles.hoursTime}>08:00 - 20:00</span>
                            </div>
                            <div className={styles.hoursRow}>
                                <span>Pazar</span>
                                <span className={styles.hoursTime}>09:00 - 18:00</span>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className={styles.formSide}>
                        {submitted ? (
                            <div className={styles.successState}>
                                <div className={styles.successIcon}>
                                    <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                                </div>
                                <h3>Mesajınız İletildi!</h3>
                                <p>WhatsApp üzerinden mesajınız gönderildi. En kısa sürede size dönüş yapacağız.</p>
                                <button className="btn-primary" onClick={() => setSubmitted(false)} id="reset-form-btn">
                                    <span>Yeni Mesaj Gönder</span>
                                </button>
                            </div>
                        ) : (
                            <form className={styles.form} onSubmit={handleSubmit} id="contact-form">
                                <h3 className={styles.formTitle}>Ücretsiz Keşif Talep Et</h3>

                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>Ad Soyad *</label>
                                        <input
                                            className="input-field"
                                            type="text"
                                            placeholder="Adınız Soyadınız"
                                            required
                                            value={form.name}
                                            onChange={e => setForm({ ...form, name: e.target.value })}
                                            id="input-name"
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>Telefon *</label>
                                        <input
                                            className="input-field"
                                            type="tel"
                                            placeholder="05XX XXX XX XX"
                                            required
                                            value={form.phone}
                                            onChange={e => setForm({ ...form, phone: e.target.value })}
                                            id="input-phone"
                                        />
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>E-posta</label>
                                    <input
                                        className="input-field"
                                        type="email"
                                        placeholder="ornek@email.com"
                                        value={form.email}
                                        onChange={e => setForm({ ...form, email: e.target.value })}
                                        id="input-email"
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Hizmet *</label>
                                    <select
                                        className="input-field"
                                        required
                                        value={form.service}
                                        onChange={e => setForm({ ...form, service: e.target.value })}
                                        id="input-service"
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <option value="">Hizmet seçin...</option>
                                        {services.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Mesaj</label>
                                    <textarea
                                        className="input-field"
                                        rows={4}
                                        placeholder="Projeniz hakkında kısaca bilgi verin..."
                                        value={form.message}
                                        onChange={e => setForm({ ...form, message: e.target.value })}
                                        id="input-message"
                                        style={{ resize: 'vertical' }}
                                    />
                                </div>

                                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} id="submit-btn">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
                                    <span>WhatsApp ile Gönder</span>
                                </button>

                                <p className={styles.formNote}>
                                    * Formu doldurun, WhatsApp üzerinden anında ulaşın.
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
