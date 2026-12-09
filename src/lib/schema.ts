import { SITE, WHATSAPP_URL, NEIGHBORHOODS, NEARBY_DISTRICTS } from './site';
import { categories } from './data';
import { serviceContent } from './seo-content';
import { districts } from './districts';

const BUSINESS_ID = `${SITE.url}/#business`;

export const abs = (path: string) => `${SITE.url}${path}`;

export function businessSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': ['HomeAndConstructionBusiness', 'HardwareStore', 'LocalBusiness'],
        '@id': BUSINESS_ID,
        name: SITE.name,
        legalName: SITE.legalName,
        alternateName: SITE.alternateNames,
        description:
            'OZC (OZCA) Dekorasyon, İstanbul Gaziosmanpaşa merkezli tadilat, tesisat, boya badana, alçı, parke, mutfak dolabı, kapı, elektrik, komple ev yenileme ve nalbur/yapı malzemeleri uzmanıdır. Yeni evlenenlere uygun anahtar teslim paketler sunar.',
        url: SITE.url,
        logo: abs('/logo.png'),
        image: [abs('/opengraph-image'), abs('/images/hero-living.jpg')],
        telephone: SITE.phone,
        email: SITE.email,
        priceRange: '₺₺',
        currenciesAccepted: 'TRY',
        address: {
            '@type': 'PostalAddress',
            streetAddress: SITE.streetAddress,
            addressLocality: SITE.district,
            addressRegion: SITE.city,
            postalCode: SITE.postalCode,
            addressCountry: 'TR',
        },
        geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
        areaServed: [
            { '@type': 'AdministrativeArea', name: `${SITE.district}, ${SITE.city}` },
            ...NEIGHBORHOODS.map((n) => ({ '@type': 'Place', name: `${n.name} Mahallesi, ${SITE.district}` })),
            ...districts.map((d) => ({ '@type': 'AdministrativeArea', name: `${d.name}, ${SITE.city}` })),
        ],
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '00:00',
            closes: '23:59',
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
            name: 'Tadilat, Dekorasyon ve Nalbur Hizmetleri',
            itemListElement: [
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'Gaziosmanpaşa Nalbur ve Yapı Malzemeleri',
                        description: 'Boya, hırdavat, tesisat, elektrik ve tadilat yapı malzemeleri tedariği ve usta desteği.',
                        url: abs('/gaziosmanpasa-nalbur'),
                    },
                },
                ...categories.map((c) => {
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
            ],
        },
        knowsAbout: [
            'Tadilat', 'Ev yenileme', 'Boya badana', 'Su tesisatı', 'Elektrik tesisatı',
            'Laminat parke', 'Mutfak dolabı', 'Marangoz', 'Banyo yenileme', 'Fayans',
            'Dekorasyon', 'Nalbur', 'Hırdavat', 'Yapı malzemeleri', 'Amerikan kapı', 'Lake kapı',
        ],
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
        alternateName: SITE.alternateNames,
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

export function articleSchema(headline: string, description: string, path: string) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline,
        description,
        url: abs(path),
        inLanguage: 'tr-TR',
        author: { '@id': BUSINESS_ID },
        publisher: { '@id': BUSINESS_ID },
        mainEntityOfPage: abs(path),
    };
}


export function siteNavigationSchema() {
    const items = [
        { name: 'Gaziosmanpaşa Boya Badana', url: abs('/hizmetler/gaziosmanpasa-boya-badana') },
        { name: 'Su Tesisatı & Kaçak Tamiri', url: abs('/hizmetler/gaziosmanpasa-su-tesisati-tesisatci') },
        { name: 'Banyo & Mutfak Tadilatı', url: abs('/hizmetler/gaziosmanpasa-banyo-mutfak-tadilati') },
        { name: 'Nalbur & Yapı Malzemeleri', url: abs('/gaziosmanpasa-nalbur') },
        { name: 'Yeni Evlenenlere Ev Tadilatı', url: abs('/yeni-evlenenlere-ev-tadilati') },
        { name: 'İstanbul Hizmet Bölgeleri', url: abs('/hizmet-bolgeleri') },
    ];
    return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: items.map((item, i) => ({
            '@type': 'SiteNavigationElement',
            position: i + 1,
            name: item.name,
            url: item.url,
        })),
    };
}

export { WHATSAPP_URL };
