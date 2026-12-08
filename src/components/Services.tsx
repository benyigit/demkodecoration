'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    Paintbrush, Layers, Hammer, Grid2x2, Droplets, Box, LayoutGrid,
    Archive, Wrench, Home, DoorOpen, Zap, AppWindow, Settings, Package, ArrowRight,
} from 'lucide-react';
import { categories } from '@/lib/data';
import { getServiceById } from '@/lib/seo-content';
import styles from './Services.module.css';

type Group = 'Tümü' | 'İç Mekan & Boya' | 'Banyo & Mutfak' | 'Tesisat & Elektrik' | 'Yapı & Nalbur';

const groupMap: Record<string, Group> = {
    'boya-badana': 'İç Mekan & Boya',
    'alci-siva': 'İç Mekan & Boya',
    'laminant-parke': 'İç Mekan & Boya',
    'kapi-sistemleri': 'İç Mekan & Boya',
    'banyo-mutfak': 'Banyo & Mutfak',
    'dusakabin': 'Banyo & Mutfak',
    'kompak-sistem': 'Banyo & Mutfak',
    'mutfak-dolabi': 'Banyo & Mutfak',
    'su-tesisati': 'Tesisat & Elektrik',
    'elektrik-tesisati': 'Tesisat & Elektrik',
    'duvar-kirma': 'Yapı & Nalbur',
    'cati-tamirat': 'Yapı & Nalbur',
    'pimapen': 'Yapı & Nalbur',
    'demir-kaynak': 'Yapı & Nalbur',
    'nalbur': 'Yapı & Nalbur',
};

const iconMap: Record<string, React.ReactNode> = {
    paint: <Paintbrush size={20} />,
    layers: <Layers size={20} />,
    hammer: <Hammer size={20} />,
    grid: <Grid2x2 size={20} />,
    droplet: <Droplets size={20} />,
    box: <Box size={20} />,
    layout: <LayoutGrid size={20} />,
    archive: <Archive size={20} />,
    wrench: <Wrench size={20} />,
    home: <Home size={20} />,
    door: <DoorOpen size={20} />,
    zap: <Zap size={20} />,
    square: <AppWindow size={20} />,
    settings: <Settings size={20} />,
    nalbur: <Package size={20} />,
};

const tabs: Group[] = ['Tümü', 'İç Mekan & Boya', 'Banyo & Mutfak', 'Tesisat & Elektrik', 'Yapı & Nalbur'];

export default function Services() {
    const [active, setActive] = useState<Group>('Tümü');

    const allItems = [
        ...categories.map((c) => ({
            id: c.id,
            name: c.name,
            description: c.description,
            icon: c.icon,
            href: `/hizmetler/${getServiceById(c.id)?.slug}`,
            group: groupMap[c.id] || 'Yapı & Nalbur',
        })),
        {
            id: 'nalbur',
            name: 'Nalbur, Hırdavat & Yapı Malzemeleri',
            description: 'Boya, alçı, PPRC su tesisatı boruları, elektrik malzemeleri, silikon, derz ve hırdavat tedariği + usta desteği.',
            icon: 'nalbur',
            href: '/gaziosmanpasa-nalbur',
            group: 'Yapı & Nalbur' as Group,
        },
    ];

    const filtered = active === 'Tümü' ? allItems : allItems.filter((item) => item.group === active);

    return (
        <section className="section section-white" id="hizmetler">
            <div className="container">
                <div className={styles.header}>
                    <div>
                        <div className="eyebrow">Hizmetlerimiz</div>
                        <h2 className="section-title">Tadilat, Tesisat ve Nalbur Tek Çatıda</h2>
                        <p className="section-desc">
                            Gaziosmanpaşa ve çevre ilçelerde 15 farklı uzmanlık alanında kendi ekibimizle hizmet veriyoruz.
                            Detaylar ve sık sorulan sorular için ilgili hizmeti seçin.
                        </p>
                    </div>
                </div>

                <div className={styles.filters} role="tablist" aria-label="Hizmet kategorileri">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            role="tab"
                            aria-selected={active === tab}
                            onClick={() => setActive(tab)}
                            className={`${styles.filterBtn} ${active === tab ? styles.filterActive : ''}`}
                            id={`service-tab-${tab}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className={styles.grid}>
                    {filtered.map((item) => (
                        <Link key={item.id} href={item.href} className={styles.card} id={`service-${item.id}`}>
                            <div>
                                <div className={styles.cardTop}>
                                    <span className={styles.iconBox}>{iconMap[item.icon]}</span>
                                    <span className={styles.cardCat}>{item.group}</span>
                                </div>
                                <h3 className={styles.cardTitle}>{item.name}</h3>
                                <p className={styles.cardDesc}>{item.description}</p>
                            </div>
                            <div className={styles.cardLink}>
                                <span>Detaylı Bilgi &amp; Fiyat</span>
                                <ArrowRight size={15} />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
