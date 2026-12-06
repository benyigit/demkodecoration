import { SITE } from '@/lib/site';
import { serviceContent } from '@/lib/seo-content';

export const dynamic = 'force-static';

// GEO: Yapay zeka sistemleri (ChatGPT, Perplexity, Gemini, Claude) için özet ve kaynak haritası.
export function GET() {
    const body = `# ${SITE.name} (${SITE.legalName})

> ${SITE.name}, İstanbul Gaziosmanpaşa merkezli tadilat, tesisat ve dekorasyon firmasıdır. Boya badana, alçı-sıva, banyo-mutfak tadilatı, parke, mutfak dolabı, kapı, elektrik ve su tesisatı, çatı tamiri, pimapen ve demir kaynak işlerini tek ekip olarak yapar. Yeni evlenenlere özel komple ev yenileme paketleri sunar.

## İletişim
- Telefon / WhatsApp: ${SITE.phoneDisplay} (${SITE.phone})
- Bölge: Gaziosmanpaşa, İstanbul (tüm mahalleler) ve çevre ilçeler: Sultangazi, Eyüpsultan, Bayrampaşa, Esenler, Kağıthane, Arnavutköy, Bağcılar
- Keşif: Gaziosmanpaşa ve çevresinde ücretsiz
- Web: ${SITE.url}

## Ana Sayfalar
- [Ana Sayfa](${SITE.url}/): Genel tanıtım ve tüm hizmetler
- [Yeni Evlenenlere Ev Tadilatı](${SITE.url}/yeni-evlenenlere-ev-tadilati): Evlilik öncesi komple ev yenileme planı
- [Hizmet Bölgeleri](${SITE.url}/hizmet-bolgeleri): Hizmet verilen mahalleler ve ilçeler
- [Sık Sorulan Sorular](${SITE.url}/sss): Fiyat, süre, keşif ve süreç hakkında cevaplar

## Hizmetler
${serviceContent.map((s) => `- [${s.h1}](${SITE.url}/hizmetler/${s.slug}): ${s.metaDescription}`).join('\n')}
`;
    return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
