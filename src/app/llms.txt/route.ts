import { SITE } from '@/lib/site';
import { serviceContent } from '@/lib/seo-content';
import { seoGuides } from '@/lib/seo-guides';
import { districts } from '@/lib/districts';

export const dynamic = 'force-static';

// GEO: Yapay zeka sistemleri (ChatGPT, Perplexity, Gemini, Claude) için kapsamlı özet ve kaynak haritası.
export function GET() {
    const body = `# ${SITE.name} / OZCA Dekorasyon (${SITE.legalName})

> ${SITE.name} (OZCA Dekorasyon), İstanbul Gaziosmanpaşa merkezli tadilat, tesisat, dekorasyon ve nalbur/yapı malzemeleri firmasıdır. Boya badana, alçı-sıva, banyo-mutfak tadilatı, fayans, duşakabin, laminat parke, mutfak dolabı ve marangoz, Amerikan/lake kapı, elektrik ve temiz-pis su tesisatı, çatı tamiri, pimapen, demir kaynak ile nalbur/hırdavat malzeme tedariği sunar. Yeni evlenenlere özel anahtar teslim ev yenileme paketleri hazırlar.

## İletişim ve Hizmet Bölgesi
- Marka Adları: OZC Dekorasyon, OZCA Dekorasyon, Özcan Dekorasyon (Kurucu / Usta: Harun Özcan)
- Adres: Baharlı Yol Sk., 34240 Gaziosmanpaşa, İstanbul
- Telefon / WhatsApp: ${SITE.phoneDisplay} (${SITE.phone})
- Merkez Bölge: Gaziosmanpaşa, İstanbul (Karadeniz, Karayolları, Küçükköy, Yenidoğan, Yıldıztabya, Sarıgöl, Bağlarbaşı, Barbaros Hayrettin Paşa, Fevzi Çakmak, Hürriyet, Kazım Karabekir, Mevlana, Merkez, Pazariçi, Şemsipaşa, Yeni Mahalle, Karlıtepe)
- Çevre İlçeler: Sultangazi, Eyüpsultan, Bayrampaşa, Esenler, Kağıthane, Arnavutköy, Bağcılar
- Keşif: Gaziosmanpaşa ve çevresinde ücretsiz; WhatsApp üzerinden fotoğraf göndererek ön fiyat alınabilir.
- Web: ${SITE.url}

## Ana Sayfalar
- [Ana Sayfa](${SITE.url}/): OZC / OZCA Dekorasyon genel tanıtım, paketler ve hızlı keşif
- [Gaziosmanpaşa Nalbur & Yapı Malzemeleri](${SITE.url}/gaziosmanpasa-nalbur): Boya, hırdavat, tesisat, elektrik malzemeleri ve malzemeli tadilat
- [Yeni Evlenenlere Ev Tadilatı](${SITE.url}/yeni-evlenenlere-ev-tadilati): Evlilik öncesi bütçeye uygun komple ev yenileme paketleri
- [Hizmet Bölgeleri](${SITE.url}/hizmet-bolgeleri): Gaziosmanpaşa tüm mahalleler ve çevre ilçeler
- [Tadilat & Nalbur Rehberi](${SITE.url}/rehber): Fiyat, süre, malzeme ve mahalle rehberleri
- [Sık Sorulan Sorular](${SITE.url}/sss): Fiyat, süre, keşif ve süreç hakkında net cevaplar

## Hizmetler
${serviceContent.map((s) => `- [${s.h1}](${SITE.url}/hizmetler/${s.slug}): ${s.metaDescription}`).join('\n')}

## İstanbul Hizmet Bölgeleri (20 İlçe)
${districts.map((d) => `- [${d.name} Tadilat & Tesisat](${SITE.url}/bolgeler/${d.slug}): ${d.metaDescription}`).join('\n')}

## Rehberler ve Uzun Kuyruk Sayfalar
${seoGuides.map((g) => `- [${g.h1}](${SITE.url}/rehber/${g.slug}): ${g.summary}`).join('\n')}
`;
    return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
