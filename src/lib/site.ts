// Tek noktadan site bilgileri. Domain değişirse sadece NEXT_PUBLIC_SITE_URL ortam değişkenini güncelleyin.
export const SITE = {
    name: 'OZCA Dekorasyon',
    legalName: 'OZCA DEKORASYON',
    url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://demkodecoration.com').replace(/\/$/, ''),
    phone: '+905372184638',
    phoneDisplay: '0537 218 4638',
    email: 'info@powdekorasyon.com', // TODO: gerçek e-posta ile değiştirin
    district: 'Gaziosmanpaşa',
    city: 'İstanbul',
    postalCode: '34245',
    geo: { lat: 41.0645, lng: 28.9122 },
    // Google İşletme Profili, Instagram vb. gerçek profil linklerini ekleyin (schema sameAs).
    sameAs: [] as string[],
    tagline: 'Gaziosmanpaşa Tadilat, Tesisat, Boya Badana ve Dekorasyon Ustası',
};

export const WHATSAPP_URL = `https://wa.me/${SITE.phone.replace('+', '')}`;

// Gaziosmanpaşa mahalleleri (yerel SEO sayfaları için)
export const NEIGHBORHOODS = [
    { slug: 'karadeniz', name: 'Karadeniz' },
    { slug: 'karayollari', name: 'Karayolları' },
    { slug: 'yenidogan', name: 'Yenidoğan' },
    { slug: 'yildiztabya', name: 'Yıldıztabya' },
    { slug: 'sarigol', name: 'Sarıgöl' },
    { slug: 'kucukkoy', name: 'Küçükköy' },
    { slug: 'baglarbasi', name: 'Bağlarbaşı' },
    { slug: 'barbaros-hayrettin-pasa', name: 'Barbaros Hayrettin Paşa' },
    { slug: 'fevzi-cakmak', name: 'Fevzi Çakmak' },
    { slug: 'hurriyet', name: 'Hürriyet' },
    { slug: 'kazim-karabekir', name: 'Kazım Karabekir' },
    { slug: 'mevlana', name: 'Mevlana' },
    { slug: 'merkez', name: 'Merkez' },
    { slug: 'pazarici', name: 'Pazariçi' },
    { slug: 'semsipasa', name: 'Şemsipaşa' },
    { slug: 'yeni-mahalle', name: 'Yeni Mahalle' },
    { slug: 'karlitepe', name: 'Karlıtepe' },
];

export const NEARBY_DISTRICTS = ['Sultangazi', 'Eyüpsultan', 'Bayrampaşa', 'Esenler', 'Kağıthane', 'Arnavutköy', 'Bağcılar'];
