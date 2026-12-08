'use client';

import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/lib/site';

export default function WhatsAppFloat() {
    return (
        <>
            <a
                href={whatsappLink('Merhaba OZC Dekorasyon, tadilat ve keşif için bilgi almak istiyorum.')}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-desktop-float"
                aria-label="WhatsApp ile iletişime geç"
                id="whatsapp-float-btn"
            >
                <MessageCircle size={20} />
                <span>WhatsApp Fiyat Al</span>
            </a>
            <style jsx>{`
                .wa-desktop-float {
                    position: fixed;
                    right: 24px;
                    bottom: 24px;
                    z-index: 85;
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 13px 20px;
                    border-radius: 999px;
                    background: #1c7c47;
                    color: #ffffff;
                    font-family: var(--font-heading), sans-serif;
                    font-size: 14px;
                    font-weight: 700;
                    text-decoration: none;
                    box-shadow: 0 10px 28px rgba(28, 124, 71, 0.32);
                    transition: transform 0.2s ease, background 0.2s ease;
                }
                .wa-desktop-float:hover {
                    background: #156237;
                    transform: translateY(-2px);
                }
                @media (max-width: 768px) {
                    .wa-desktop-float {
                        display: none;
                    }
                }
            `}</style>
        </>
    );
}
