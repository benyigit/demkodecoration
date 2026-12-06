import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'OZCA Dekorasyon – Gaziosmanpaşa Tadilat',
        short_name: 'OZCA Dekorasyon',
        description: 'Gaziosmanpaşa tadilat, tesisat, boya badana ve dekorasyon.',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#f97316',
        lang: 'tr',
        icons: [{ src: '/logo.png', sizes: 'any', type: 'image/png' }],
    };
}
