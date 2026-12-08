'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Menu, X } from 'lucide-react';
import { SITE } from '@/lib/site';
import styles from './Navbar.module.css';

const navLinks = [
    { href: '/#hizmetler', label: 'Hizmetler' },
    { href: '/gaziosmanpasa-nalbur', label: 'Nalbur & Malzeme' },
    { href: '/yeni-evlenenlere-ev-tadilati', label: 'Yeni Evlenenlere' },
    { href: '/#galeri', label: 'Çalışmalarımız' },
    { href: '/#iletisim', label: 'İletişim' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} aria-label="Ana menü">
            <div className="container">
                <div className={styles.inner}>
                    <Link href="/" className={styles.brand} id="nav-logo">
                        <Image
                            src="/logo.png"
                            alt="OZC Dekorasyon Logo"
                            width={50}
                            height={55}
                            className={styles.logoImg}
                            priority
                        />
                        <div className={styles.brandText}>
                            <span className={styles.brandTitle}>OZC DEKORASYON</span>
                            <span className={styles.brandSub}>Gaziosmanpaşa · Tadilat &amp; Nalbur</span>
                        </div>
                    </Link>

                    <ul className={styles.links}>
                        {navLinks.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href} className={styles.link}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className={styles.actions}>
                        <a href={`tel:${SITE.phone}`} className={styles.phoneBtn} id="navbar-cta">
                            <Phone size={15} />
                            <span>{SITE.phoneDisplay}</span>
                        </a>
                        <button
                            type="button"
                            className={styles.burger}
                            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
                            aria-expanded={open}
                            onClick={() => setOpen((v) => !v)}
                            id="navbar-menu-toggle"
                        >
                            {open ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </div>

            <div className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ''}`}>
                <ul className={styles.mobileList}>
                    {navLinks.map((item) => (
                        <li key={item.href}>
                            <Link href={item.href} className={styles.mobileLink} onClick={() => setOpen(false)}>
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <a href={`tel:${SITE.phone}`} className="btn-primary" style={{ width: '100%' }}>
                    <Phone size={16} />
                    <span>Hemen Ara: {SITE.phoneDisplay}</span>
                </a>
            </div>
        </nav>
    );
}
