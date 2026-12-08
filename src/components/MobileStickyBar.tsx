import { Phone, MessageCircle } from 'lucide-react';
import { SITE, whatsappLink } from '@/lib/site';
import styles from './MobileStickyBar.module.css';

export default function MobileStickyBar() {
    return (
        <div className={styles.bar} role="region" aria-label="Hızlı iletişim">
            <a href={`tel:${SITE.phone}`} className={`${styles.btn} ${styles.call}`} id="mobile-sticky-call">
                <Phone size={16} />
                <span>Hemen Ara</span>
            </a>
            <a
                href={whatsappLink('Merhaba OZC Dekorasyon, fotoğraf gönderip fiyat/keşif bilgisi almak istiyorum.')}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btn} ${styles.wa}`}
                id="mobile-sticky-whatsapp"
            >
                <MessageCircle size={16} />
                <span>WhatsApp Fiyat Al</span>
            </a>
        </div>
    );
}
