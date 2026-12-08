import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'OZC Dekorasyon – Gaziosmanpaşa Tadilat & Nalbur',
        short_name: 'OZC Dekorasyon',
        description: 'Gaziosmanpaşa tadilat, tesisat, boya badana, dekorasyon ve nalbur.',
        start_url: '/',
        display: 'standalone',
        background_color: '#faf8f5',
        theme_color: '#1b1a18',
        lang: 'tr',
        icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }],
    };
}
