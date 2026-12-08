'use client';

import { useState } from 'react';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { SITE, whatsappLink } from '@/lib/site';
import { categories } from '@/lib/data';
import styles from './Contact.module.css';

export default function Contact() {
    const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const msg = `Merhaba OZC Dekorasyon,\n\nAd: ${form.name}\nTelefon: ${form.phone}\nHizmet: ${form.service || 'Belirtilmedi'}\nNot: ${form.message}`;
        window.open(whatsappLink(msg), '_blank', 'noopener,noreferrer');
    };

    return (
        <section className="section section-white" id="iletisim">
            <div className="container">
                <div className={styles.grid}>
                    <div>
                        <div className="eyebrow">İletişim &amp; Ücretsiz Keşif</div>
                        <h2 className="section-title">Hemen Arayın veya WhatsApp&apos;tan Yazın</h2>
                        <p className="section-desc">
                            Gaziosmanpaşa ve çevre ilçelerde keşif ücretsizdir. Yapılacak alanın birkaç fotoğrafını
                            WhatsApp&apos;tan gönderirseniz aynı gün ön fiyat verebiliriz.
                        </p>

                        <div className={styles.infoList}>
                            <a href={`tel:${SITE.phone}`} className={styles.infoCard} id="contact-call">
                                <span className={styles.infoIcon}><Phone size={18} /></span>
                                <div>
                                    <div className={styles.infoLabel}>Telefon</div>
                                    <div className={styles.infoValue}>{SITE.phoneDisplay}</div>
                                </div>
                            </a>
                            <a
                                href={whatsappLink('Merhaba OZC Dekorasyon, ücretsiz keşif ve fiyat teklifi almak istiyorum.')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.infoCard}
                                id="contact-whatsapp"
                            >
                                <span className={styles.infoIcon}><MessageCircle size={18} /></span>
                                <div>
                                    <div className={styles.infoLabel}>WhatsApp (Fotoğraf &amp; Fiyat)</div>
                                    <div className={styles.infoValue}>{SITE.phoneDisplay}</div>
                                </div>
                            </a>
                            <div className={styles.infoCard}>
                                <span className={styles.infoIcon}><MapPin size={18} /></span>
                                <div>
                                    <div className={styles.infoLabel}>Hizmet Bölgesi</div>
                                    <div className={styles.infoValue}>Baharlı Yol Sk., 34240 Gaziosmanpaşa / İstanbul</div>
                                </div>
                            </div>
                            <div className={styles.infoCard}>
                                <span className={styles.infoIcon}><Clock size={18} /></span>
                                <div>
                                    <div className={styles.infoLabel}>Çalışma Saatleri</div>
                                    <div className={styles.infoValue}>7/24 Ulaşılabilir · Acil Servis & Ücretsiz Keşif</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.formCard}>
                        <h3 className={styles.formTitle}>Ücretsiz Keşif Formu</h3>
                        <p className={styles.formSub}>Bilgilerinizi doldurun, mesajınız WhatsApp&apos;ta hazır açılsın.</p>

                        <form className={styles.form} onSubmit={handleSubmit} id="contact-form">
                            <div className={styles.row}>
                                <div>
                                    <label className={styles.label} htmlFor="input-name">Ad Soyad *</label>
                                    <input
                                        id="input-name"
                                        type="text"
                                        required
                                        className={styles.input}
                                        placeholder="Örn. Ahmet Yılmaz"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className={styles.label} htmlFor="input-phone">Telefon *</label>
                                    <input
                                        id="input-phone"
                                        type="tel"
                                        required
                                        className={styles.input}
                                        placeholder="05XX XXX XX XX"
                                        value={form.phone}
                                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className={styles.label} htmlFor="input-service">Hizmet Türü</label>
                                <select
                                    id="input-service"
                                    className={styles.input}
                                    value={form.service}
                                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                                >
                                    <option value="">Seçiniz</option>
                                    <option value="Komple Ev Tadilatı">Komple Ev Tadilatı</option>
                                    <option value="Yeni Evlenenlere Yenileme Paketi">Yeni Evlenenlere Yenileme Paketi</option>
                                    <option value="Nalbur & Yapı Malzemeleri">Nalbur &amp; Yapı Malzemeleri</option>
                                    {categories.map((c) => (
                                        <option key={c.id} value={c.name}>{c.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className={styles.label} htmlFor="input-message">Mahalle &amp; İş Detayı</label>
                                <textarea
                                    id="input-message"
                                    className={styles.textarea}
                                    placeholder="Örn. Küçükköy'de 2+1 daire boya badana ve parke yenileme için keşif istiyorum."
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                />
                            </div>

                            <button type="submit" className="btn-whatsapp" style={{ width: '100%' }} id="contact-submit">
                                <MessageCircle size={17} />
                                <span>WhatsApp ile Keşif İste</span>
                            </button>
                            <p className={styles.note}>Keşif ve ön fiyatlandırma için herhangi bir ücret alınmaz.</p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
