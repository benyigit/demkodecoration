'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '#hizmetler', label: 'Hizmetler' },
        { href: '#hakkimizda', label: 'Hakkımızda' },
        { href: '#galeri', label: 'Galeri' },
        { href: '#referanslar', label: 'Referanslar' },
        { href: '#iletisim', label: 'İletişim' },
    ];

    return (
        <>
            <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
                <div className="container">
                    <div className={styles.navInner}>
                        {/* Logo */}
                        <Link href="/" className={styles.logo}>
                            <svg width="180" height="56" viewBox="0 0 240 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20 50 L45 25" stroke={scrolled ? '#64748b' : '#cbd5e1'} strokeWidth="4" strokeLinecap="round" />
                                <path d="M40 30 L50 20 L60 30 L50 40 Z" stroke="#f97316" strokeWidth="4" />
                                <path d="M30 20 L55 45" stroke={scrolled ? '#64748b' : '#cbd5e1'} strokeWidth="4" strokeLinecap="round" />
                                <circle cx="55" cy="45" r="4" fill="#f97316" />
                                <text x="80" y="52" fontFamily="Outfit, sans-serif" fontSize="38" fontWeight="300" fill={scrolled ? '#0f172a' : '#ffffff'}>dem<tspan fontWeight="900" fill="#f97316">ko</tspan></text>
                            </svg>
                        </Link>

                        {/* Desktop Nav */}
                        <ul className={styles.navLinks}>
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} className={styles.navLink}>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        {/* CTA */}
                        <a href="tel:+905372184638" className={styles.ctaBtn} id="navbar-cta">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                            <span>Bizi Arayın</span>
                        </a>

                        {/* Hamburger */}
                        <button
                            className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Menü"
                            id="hamburger-btn"
                        >
                            <span />
                            <span />
                            <span />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
                <ul>
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href="tel:+905372184638" className={`btn-primary ${styles.mobileCta}`}>
                            Bizi Arayın
                        </a>
                    </li>
                </ul>
            </div>

            {menuOpen && <div className={styles.overlay} onClick={() => setMenuOpen(false)} />}
        </>
    );
}
