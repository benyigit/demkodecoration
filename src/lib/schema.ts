import { SITE, WHATSAPP_URL, NEIGHBORHOODS, NEARBY_DISTRICTS } from './site';
import { categories } from './data';
import { serviceContent } from './seo-content';

const BUSINESS_ID = `${SITE.url}/#business`;

export const abs = (path: string) => `${SITE.url}${path}`;

export function businessSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': ['HomeAndConstructionBusiness', 'LocalBusiness'],
        '@id': BUSINESS_ID,
        name: SITE.name,
        legalName: SITE.legalName,
        alternateName: ['OZCA DEKORASYON', 'Ozca Dekorasyon Gaziosmanpaşa', 'Ozca Tadilat'],
        description:
            'OZCA Dekorasyon, İstanbul Gaziosmanpaşa merkezli tadilat, tesisat, boya badana, alçı, parke, mutfak dolabı, kapı, elektrik ve komple ev yenileme ustasıdır. Yeni evlenenlere uygun anahtar teslim paketler sunar.',
        url: SITE.url,
        logo: abs('/logo.png'),
        image: abs('/opengraph-image'),
        telephone: SITE.phone,
        email: SITE.email,
        priceRange: '₺₺',
        currenciesAccepted: 'TRY',
        address: {
            '@type': 'PostalAddress',
            addressLocality: SITE.district,
            addressRegion: SITE.city,
            postalCode: SITE.postalCode,
            addressCountry: 'TR',
        },
        geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
        areaServed: [
            { '@type': 'AdministrativeArea', name: `${SITE.district}, ${SITE.city}` },
            ...NEIGHBORHOODS.map((n) => ({ '@type': 'Place', name: `${n.name} Mahallesi, ${SITE.district}` })),
            ...NEARBY_DISTRICTS.map((d) => ({ '@type': 'AdministrativeArea', name: `${d}, ${SITE.city}` })),
        ],
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '08:00',
            closes: '20:00',
        },
        contactPoint: {
            '@type': 'ContactPoint',
            telephone: SITE.phone,
            contactType: 'customer service',
            areaServed: 'TR',
            availableLanguage: 'Turkish',
        },
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Tadilat ve Dekorasyon Hizmetleri',
            itemListElement: categories.map((c) => {
                const sc = serviceContent.find((s) => s.id === c.id);
                return {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: sc ? sc.h1 : c.name,
                        description: c.description,
                        url: sc ? abs(`/hizmetler/${sc.slug}`) : SITE.url,
                    },
                };
            }),
        },
        knowsAbout: ['Tadilat', 'Boya badana', 'Tesisat', 'Elektrik tesisatı', 'Parke', 'Mutfak dolabı', 'Banyo yenileme', 'Dekorasyon'],
        ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
    };
}

export function websiteSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        inLanguage: 'tr-TR',
        publisher: { '@id': BUSINESS_ID },
    };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((it, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: it.name,
            item: abs(it.path),
        })),
    };
}

export function serviceSchema(name: string, description: string, path: string) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name,
        description,
        url: abs(path),
        serviceType: name,
        provider: { '@id': BUSINESS_ID },
        areaServed: { '@type': 'AdministrativeArea', name: `${SITE.district}, ${SITE.city}` },
    };
}

export { WHATSAPP_URL };
