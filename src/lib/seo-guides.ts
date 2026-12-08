// SEO & GEO odaklı uzun kuyruk (long-tail) rehber ve yerel iniş sayfaları.
// Ana menüyü kalabalıklaştırmaz; sitemap.xml, llms.txt, /rehber dizini ve footer'dan erişilir.

export type SeoGuide = {
    slug: string;
    category: 'Fiyat & Planlama' | 'Nalbur & Malzeme' | 'Acil Usta' | 'Yerel Bölge';
    h1: string;
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    summary: string; // GEO için ilk paragraf net özet
    sections: { heading: string; body: string; bullets?: string[] }[];
    faqs: { q: string; a: string }[];
    relatedServiceIds: string[];
};

export const seoGuides: SeoGuide[] = [
    {
        slug: 'gaziosmanpasa-ev-tadilati-fiyatlari-2026',
        category: 'Fiyat & Planlama',
        h1: 'Gaziosmanpaşa Ev Tadilatı Fiyatları ve Anahtar Teslim Rehberi (2026)',
        metaTitle: 'Gaziosmanpaşa Ev Tadilatı Fiyatları 2026 | Anahtar Teslim – OZC / OZCA Dekorasyon',
        metaDescription: 'Gaziosmanpaşa 1+1, 2+1, 3+1 komple ev tadilatı fiyatları neye göre belirlenir? Boya, parke, banyo, mutfak, elektrik ve su tesisatı dahil net bütçe planı.',
        keywords: ['gaziosmanpaşa ev tadilatı fiyatları', 'komple daire tadilat fiyatları 2026', 'anahtar teslim ev yenileme gaziosmanpaşa', 'ozc dekorasyon', 'ozca dekorasyon'],
        summary: 'Gaziosmanpaşa\'da komple ev tadilatı fiyatı; dairenin m² büyüklüğüne, banyo-mutfak kırımı olup olmamasına, tesisat yenilemesine ve seçilen nalbur/yapı malzemesi kalitesine göre belirlenir. OZC (OZCA) Dekorasyon, ücretsiz keşif sonrası her kalemi ayrı gösteren yazılı teklif sunar.',
        sections: [
            {
                heading: 'Komple Ev Tadilatında Maliyeti Belirleyen 5 Ana Kalem',
                body: 'İnternette görülen tahmini rakamlar dairenin yaşına ve tesisat durumuna göre ciddi farklılık gösterir. Gaziosmanpaşa\'daki binalarda teklif çıkarırken şu kalemler ayrı ayrı hesaplanır:',
                bullets: [
                    'Kırım, moloz taşıma ve yeni bölme duvar / alçı sıva işleri',
                    'Temiz su (PPRC), pis su (PVC) ve komple elektrik tesisatı yenileme',
                    'Banyo ve mutfak seramik, su yalıtımı, duşakabin ve vitrifiye montajı',
                    'Laminat parke (8mm/10mm AC4), süpürgelik ve iç kapı (Amerikan / Lake)',
                    'Mutfak dolabı, vestiyer marangoz işleri ve son kat boya badana',
                ],
            },
            {
                heading: 'Bütçeyi Aşmadan Ev Yenilemenin Yolu',
                body: 'Hem nalbur/yapı malzemesi teminini hem de işçiliği tek ekipte toplamak, usta bekleme kaynaklı zaman kaybını ve yanlış malzeme alımını önler. Yeni evlenen çiftler için öncelik sırasına göre kademeli paketler hazırlıyoruz.',
            },
        ],
        faqs: [
            { q: 'Gaziosmanpaşa\'da 2+1 komple ev tadilatı kaç gün sürer?', a: 'Banyo, mutfak, tesisat, parke, kapı ve boya dahil komple 2+1 daire yenilemesi genellikle 3 ila 5 hafta sürer. Sadece boya, parke ve kapı yenilemesi 5-8 iş gününde biter.' },
            { q: 'Keşif ve fiyat teklifi ücretli mi?', a: 'Hayır, Gaziosmanpaşa ve çevre ilçelerde keşif tamamen ücretsizdir.' },
        ],
        relatedServiceIds: ['boya-badana', 'banyo-mutfak', 'laminant-parke', 'mutfak-dolabi'],
    },
    {
        slug: 'gaziosmanpasa-nalbur-hirdavat-yapi-malzemeleri',
        category: 'Nalbur & Malzeme',
        h1: 'Gaziosmanpaşa Nalbur, Hırdavat ve Yapı Malzemeleri Rehberi',
        metaTitle: 'Gaziosmanpaşa Nalbur & Hırdavat | Boya, Tesisat, Elektrik Malzemeleri – OZC',
        metaDescription: 'Gaziosmanpaşa nalbur, hırdavat ve yapı malzemeleri: boya, rulo, alçı, PPRC tesisat borusu, silikon, vida, elektrik priz-kablo ve usta desteği tek noktada.',
        keywords: ['gaziosmanpaşa nalbur', 'gaziosmanpaşa hırdavat', 'yapı malzemeleri gaziosmanpaşa', 'boya malzemeleri gaziosmanpaşa', 'tesisat malzemeleri nalbur', 'en yakın nalbur gaziosmanpaşa'],
        summary: 'OZC (OZCA) Dekorasyon, Gaziosmanpaşa\'da sadece tadilat ustalığı değil; boya, alçı, sıva, su tesisatı, elektrik, silikon, derz, kapı-pencere aksesuarları ve hırdavat gibi tüm nalbur ve yapı malzemelerinde doğru ürün seçimi ve tedarik desteği sunar.',
        sections: [
            {
                heading: 'Tadilat İçin En Çok Aranan Nalbur ve Hırdavat Ürün Grupları',
                body: 'Doğru malzeme seçimi tadilatın ömrünü iki katına çıkarır. Ev ve işyeri yenilemelerinde en sık ihtiyaç duyulan nalbur grupları şunlardır:',
                bullets: [
                    'Boya & Yüzey: Silikonlu iç cephe boyası, tavan boyası, astar, saten alçı, macun, zımpara, maskeleme bandı, rulo ve fırçalar',
                    'Su Tesisatı: PPRC temiz su boru ve ek parçaları, PVC pis su boruları, küresel vana, flex hortum, sifon, batarya, taharet musluğu',
                    'Elektrik & Aydınlatma: NYM/TTR kablolar, sigorta, kaçak akım rölesi, priz-anahtar serileri, LED spot ve şerit LED',
                    'Yalıtım & Yapıştırıcı: Banyo sürme su yalıtımı, kalekim/fayans yapıştırıcısı, silikonlu derz dolgu, küf önleyici banyo silikonu, poliüretan köpük',
                    'Hırdavat & Kapı-Dolap: Menteşe, teleskopik çekmece rayı, kapı kolu, kilit göbeği (barel), dübel, vida ve montaj ekipmanları',
                ],
            },
            {
                heading: 'Malzemeyi Ustayla Birlikte Almanın Avantajı',
                body: 'Bireysel nalbur alışverişinde eksik parça, uyumsuz boru çapı veya fazla malzeme sık yaşanır. Malzemeli tadilat tercih ettiğinizde m² hesabı net yapılır, artan veya yanlış malzeme masrafı çıkmaz.',
            },
        ],
        faqs: [
            { q: 'Tadilat malzemelerini siz mi temin ediyorsunuz?', a: 'İsterseniz tüm nalbur, boya, tesisat ve yapı malzemelerini biz temin edip anahtar teslim çalışıyoruz; isterseniz kendi aldığınız malzemelerle sadece işçilik veriyoruz.' },
            { q: 'Küçük tamirat ve parça değişimi için de geliyor musunuz?', a: 'Evet. Musluk/batarya değişimi, kapı kilidi, menteşe, silikon yenileme, priz değişimi gibi küçük işler için de Gaziosmanpaşa içinde hızlı servis veriyoruz.' },
        ],
        relatedServiceIds: ['su-tesisati', 'boya-badana', 'elektrik-tesisati', 'banyo-mutfak'],
    },
    {
        slug: 'gaziosmanpasa-boya-badana-fiyatlari',
        category: 'Fiyat & Planlama',
        h1: 'Gaziosmanpaşa Boya Badana Fiyatları ve Doğru Boya Seçimi',
        metaTitle: 'Gaziosmanpaşa Boya Badana Fiyatları | 1+1, 2+1, 3+1 Boyacı Ustası – OZC',
        metaDescription: 'Gaziosmanpaşa 1+1, 2+1, 3+1 daire boya badana fiyatları, silikonlu boya seçimi, eşyalı ev boyama ve aynı hafta teslim. Ücretsiz keşif: 0537 218 4638.',
        keywords: ['gaziosmanpaşa boya badana fiyatları', 'gaziosmanpaşa boyacı ustası', '2+1 ev boyama fiyatı', 'eşyalı ev boya badana', 'silikonlu boya ustası'],
        summary: 'Gaziosmanpaşa\'da boya badana fiyatı; evin oda sayısı, duvar yüksekliği, tavan boyası, alçı tamiratı ve seçilen boyanın (silinebilir silikonlu, plastik, ipek mat) kalitesine göre belirlenir. WhatsApp\'tan oda fotoğraflarını göndererek dakikalar içinde ön fiyat alabilirsiniz.',
        sections: [
            {
                heading: 'Hangi Boya Türünü Seçmelisiniz?',
                body: 'Gaziosmanpaşa\'daki evlerde nem, güneş ve kullanım yoğunluğuna göre doğru boya seçmek önemlidir:',
                bullets: [
                    'Silikonlu Silinebilir Boya: Salon, çocuk odası ve koridorlar için en dayanıklı ve kolay temizlenen seçenek.',
                    'İpek Mat / Yarı Mat Boya: Modern, pürüzsüz ve ışığı yumuşak yansıtan görünüm için ideal.',
                    'Plastik Tavan Boyası: Nefes alan yapısıyla tavanlarda kabarma ve sararmayı önler.',
                    'Rutubet / Küf Önleyici Astar: Kuzey cepheli veya banyo yakını duvarlarda boyadan önce mutlaka uygulanmalıdır.',
                ],
            },
            {
                heading: 'Temiz ve Eşya Koruyarak Boyama',
                body: 'Süpürgelik, priz çerçeveleri, kapı kasaları ve zemin koruyucu naylon/bant ile kapatılır. İş bitiminde bantlar sökülür ve ev temiz teslim edilir.',
            },
        ],
        faqs: [
            { q: 'Boya malzemesi dahil mi hariç mi çalışıyorsunuz?', a: 'Her iki seçenek de mevcut. Genellikle malzeme dahil anahtar teslim fiyat daha ekonomik ve zahmetsiz olur.' },
            { q: 'Koyu renk duvarı beyaza çevirmek kaç kat sürer?', a: 'Dönüşüm astarı + 2 veya 3 kat kaliteli boya ile iz kalmadan kapatılır.' },
        ],
        relatedServiceIds: ['boya-badana', 'alci-siva', 'kapi-sistemleri'],
    },
    {
        slug: 'gaziosmanpasa-banyo-yenileme-rehberi',
        category: 'Fiyat & Planlama',
        h1: 'Gaziosmanpaşa Komple Banyo Yenileme ve Fayans Tadilat Rehberi',
        metaTitle: 'Gaziosmanpaşa Banyo Yenileme & Fayans Tadilatı | OZC Dekorasyon',
        metaDescription: 'Gaziosmanpaşa banyo tadilatı aşamaları: kırım, tesisat, su yalıtımı, büyük ebat fayans, duşakabin ve banyo dolabı. Tek ekip, net fiyat.',
        keywords: ['gaziosmanpaşa banyo yenileme', 'banyo tadilatı gaziosmanpaşa', 'fayans ustası gaziosmanpaşa', 'banyo su yalıtımı', 'banyo dolabı montajı'],
        summary: 'Komple banyo yenilemesi; eski seramiklerin kırılması, temiz-pis su tesisatının yenilenmesi, çift kat su yalıtımı, fayans döşeme, duşakabin, klozet ve banyo dolabı montajını kapsar. OZC Dekorasyon tüm bu aşamaları tek ekiple 7-12 iş gününde tamamlar.',
        sections: [
            {
                heading: 'Banyo Tadilatında Asla Atlanmaması Gereken Detaylar',
                body: 'Banyo yenilemesinde görünmeyen işçilik, seramiğin kendisinden daha önemlidir:',
                bullets: [
                    'Zemin ve ıslak duvarlarda çift kat sürme su yalıtımı + köşe pah bandı',
                    'Duş giderine doğru milimetrik eğim (su birikmemesi için)',
                    'Eski demir/galvaniz boruların komple PPRC ile değiştirilmesi',
                    'Küf önleyici derz ve antibakteriyel banyo silikonu kullanımı',
                ],
            },
        ],
        faqs: [
            { q: 'Eski fayansın üstüne yeni fayans döşenir mi?', a: 'Zemin sağlamsa ve tesisat değişmeyecekse özel astarla yapılabilir; ancak uzun ömürlü ve sorunsuz sonuç için kırım + tesisat yenileme önerilir.' },
            { q: 'Küçük banyoyu daha ferah göstermek için ne önerirsiniz?', a: 'Açık ton büyük ebat seramik (60x120), şeffaf cam duşakabin, asma klozet ve duvar tipi banyo dolabı alanı belirgin şekilde büyütür.' },
        ],
        relatedServiceIds: ['banyo-mutfak', 'dusakabin', 'su-tesisati', 'kompak-sistem'],
    },
    {
        slug: 'gaziosmanpasa-mutfak-dolabi-fiyatlari',
        category: 'Fiyat & Planlama',
        h1: 'Gaziosmanpaşa Mutfak Dolabı Fiyatları, Kapak Değişimi ve Marangoz',
        metaTitle: 'Gaziosmanpaşa Mutfak Dolabı & Marangoz | Ölçüye Özel – OZC Dekorasyon',
        metaDescription: 'Gaziosmanpaşa ölçüye özel mutfak dolabı, lake/akrilik/membran kapak değişimi, kuvars tezgah, vestiyer ve portmanto. Ücretsiz ölçü: 0537 218 4638.',
        keywords: ['gaziosmanpaşa mutfak dolabı', 'mutfak dolabı fiyatları gaziosmanpaşa', 'mutfak dolabı kapağı değişimi', 'gaziosmanpaşa marangoz', 'vestiyer portmanto gaziosmanpaşa'],
        summary: 'Mutfak dolabı fiyatı metre tül uzunluğuna, kapak malzemesine (MDF-Lam, Membran, Akrilik, Lake), tezgah türüne (Laminat, Kuvars/Çimstone, Granit) ve frenli menteşe/ray donanımına göre hesaplanır. Gövdesi sağlam mutfaklarda sadece kapak değişimiyle yarı bütçeye yepyeni mutfak yapılabilir.',
        sections: [
            {
                heading: 'Mutfak Kapak Türleri Karşılaştırması',
                body: 'Kullanım alışkanlığınıza ve bütçenize göre en doğru malzemeyi keşifte numunelerle birlikte seçiyoruz:',
                bullets: [
                    'MDF-Lam / High Gloss: Ekonomik, hızlı imalat ve kolay temizlik.',
                    'Akrilik Kapak: Çizilmeye dirençli, renk solmaz, modern mat veya parlak seçenekler.',
                    'Lake Kapak: Çıtalı veya düz yüzeylerde en şık mimari görünüm, istenen renkte boyanabilir.',
                    'Frenli Menteşe ve Teleskopik Ray: Sessiz kapanma ve uzun ömür için standart önerimiz.',
                ],
            },
        ],
        faqs: [
            { q: 'Sadece mutfak dolabı kapağı ve tezgah değiştirmek mümkün mü?', a: 'Evet, dolap gövdelerinde şişme yoksa kapak, kulp, menteşe ve tezgah yenilenerek çok daha ekonomik bir dönüşüm sağlanır.' },
            { q: 'Vestiyer, gardırop ve banyo dolabı da yapıyor musunuz?', a: 'Evet, dairenizin ölçüsüne özel vestiyer, portmanto, yüklük ve banyo dolabı üretip monte ediyoruz.' },
        ],
        relatedServiceIds: ['mutfak-dolabi', 'banyo-mutfak', 'kapi-sistemleri'],
    },
    {
        slug: 'gaziosmanpasa-acil-su-tesisatcisi',
        category: 'Acil Usta',
        h1: 'Gaziosmanpaşa Acil Su Tesisatçısı: Kaçak, Tamir ve Tesisat Yenileme',
        metaTitle: 'Gaziosmanpaşa Acil Su Tesisatçısı | Su Kaçağı, Musluk, Klozet – OZC',
        metaDescription: 'Gaziosmanpaşa hızlı su tesisatçısı: su kaçağı tamiri, temiz-pis su hattı yenileme, batarya, musluk, rezervuar, klozet ve kombi bağlantısı. 0537 218 4638.',
        keywords: ['gaziosmanpaşa acil tesisatçı', 'gaziosmanpaşa su tesisatçısı', 'su kaçağı tamiri gaziosmanpaşa', 'musluk batarya değişimi', 'klozet tamiri gaziosmanpaşa'],
        summary: 'Gaziosmanpaşa\'nın tüm mahallelerinde acil su kaçağı, patlak boru, alt kata su sızıntısı, klozet iç takımı, batarya-musluk değişimi ve komple temiz/pis su tesisatı yenileme hizmeti veriyoruz.',
        sections: [
            {
                heading: 'En Sık Müdahale Ettiğimiz Tesisat Sorunları',
                body: 'Hem acil arızalarda hem de tadilat öncesi komple hat yenilemede yanınızdayız:',
                bullets: [
                    'Duvar içi veya zemin altı su kaçağı tespiti ve onarımı',
                    'Eski paslı galvaniz boruların PPRC temiz su borusuna çevrilmesi',
                    'Lavabo, mutfak, banyo bataryası, taharet musluğu ve sifon değişimi',
                    'Gömme rezervuar ve klozet montaj/tamiri',
                    'Çamaşır ve bulaşık makinesi temiz/pis su bağlantıları',
                ],
            },
        ],
        faqs: [
            { q: 'Alt komşuya su akıyor, ne yapmalıyım?', a: 'Önce daire ana vanasını kapatın ve WhatsApp\'tan fotoğraf/konum paylaşarak 0537 218 4638\'i arayın. Gaziosmanpaşa içinde aynı gün müdahale ediyoruz.' },
        ],
        relatedServiceIds: ['su-tesisati', 'banyo-mutfak', 'dusakabin'],
    },
    {
        slug: 'gaziosmanpasa-acil-elektrikci',
        category: 'Acil Usta',
        h1: 'Gaziosmanpaşa Elektrikçi: Tesisat Yenileme, Pano ve Arıza Servisi',
        metaTitle: 'Gaziosmanpaşa Elektrikçi | Tesisat, Sigorta Panosu, Aydınlatma – OZC',
        metaDescription: 'Gaziosmanpaşa elektrikçi: daire elektrik tesisatı yenileme, sigorta atması, kaçak akım rölesi, priz-anahtar, avize ve gizli LED spot montajı.',
        keywords: ['gaziosmanpaşa elektrikçi', 'acil elektrikçi gaziosmanpaşa', 'elektrik tesisatı yenileme', 'sigorta panosu değişimi', 'avize spot montajı gaziosmanpaşa'],
        summary: 'Eski binalarda ısınan kablolar, sık atan sigortalar ve yetersiz priz hatları güvenlik riski oluşturur. Gaziosmanpaşa\'da komple elektrik tesisatı yenileme, kaçak akım rölesi montajı, priz-anahtar değişimi ve gizli LED aydınlatma hizmeti veriyoruz.',
        sections: [
            {
                heading: 'Elektrik Hizmetlerimiz',
                body: 'Tadilat sırasında veya tekil arızalarda yönetmeliğe uygun, güvenli elektrik işçiliği:',
                bullets: [
                    'Komple daire kablolama ve topraklama kontrolü',
                    'Sigorta panosu yenileme ve 30mA hayat koruma (kaçak akım) rölesi',
                    'Klima, fırın, çamaşır/kurutma makinesi için ayrı güçlü hat çekimi',
                    'Priz, anahtar, avize, tavan spotu ve gizli LED aydınlatma montajı',
                ],
            },
        ],
        faqs: [
            { q: 'Tadilat yaparken elektrik tesisatını yenilemek şart mı?', a: 'Bina 20 yaşından büyükse veya alüminyum kablo/eski sigorta varsa boya ve alçıdan önce elektrik hatlarını yenilemek en güvenli ve ekonomik yoldur.' },
        ],
        relatedServiceIds: ['elektrik-tesisati', 'alci-siva', 'boya-badana'],
    },
    {
        slug: 'gaziosmanpasa-laminat-parke-fiyatlari',
        category: 'Fiyat & Planlama',
        h1: 'Gaziosmanpaşa Laminat Parke Fiyatları ve Zemin Döşeme Rehberi',
        metaTitle: 'Gaziosmanpaşa Laminat Parke Fiyatları & Ustası | OZC Dekorasyon',
        metaDescription: 'Gaziosmanpaşa 8mm ve 10mm AC4 laminat parke döşeme, süpürgelik, eski parke sökümü ve şap düzeltme. Hızlı teslim, ücretsiz keşif: 0537 218 4638.',
        keywords: ['gaziosmanpaşa parke ustası', 'laminat parke fiyatları gaziosmanpaşa', 'parke döşeme ustası', 'süpürgelik montajı', 'derzli laminat parke'],
        summary: 'Laminat parkenin gıcırdamadan yıllarca dayanması için zemin düzgünlüğü, kaliteli şilte/kapron altlık ve 32. sınıf (AC4) parke seçimi kritiktir. Gaziosmanpaşa\'da ortalama bir dairenin parke döşemesini 1-2 günde tamamlıyoruz.',
        sections: [
            {
                heading: '8mm mi 10mm mi, Derzli mi Düz mü?',
                body: 'Ev kullanımında 8mm 32. sınıf (AC4) parke fiyat/performans açısından en çok tercih edilen seçenektir. Zemin hafif bozuksa veya daha tok bir basma hissi isteniyorsa 10mm derzli parke önerilir.',
                bullets: [
                    'Eski parke veya halı sökümü ve zemin temizliği',
                    'Nem bariyeri + 3mm/5mm kapron altlık serimi',
                    'Laminat parke kilitli döşeme ve kapı altı kesimi',
                    'Lake veya PVC süpürgelik ve geçiş profili montajı',
                ],
            },
        ],
        faqs: [
            { q: 'Boya mı önce yapılır parke mi?', a: 'Tavan ve duvar boyasının ilk katları parkeden önce yapılır; parke ve süpürgelik döşendikten sonra rötuş boyası tamamlanır.' },
        ],
        relatedServiceIds: ['laminant-parke', 'boya-badana', 'kapi-sistemleri'],
    },
    {
        slug: 'gaziosmanpasa-komple-daire-tadilat-suresi',
        category: 'Fiyat & Planlama',
        h1: 'Komple Daire Tadilatı Hangi Sırayla Yapılır? (Adım Adım Plan)',
        metaTitle: 'Komple Ev Tadilatı Sırası ve Süresi | Gaziosmanpaşa – OZC Dekorasyon',
        metaDescription: 'Ev yenilerken hangi iş önce yapılır? Kırım, tesisat, elektrik, alçı, fayans, boya, parke, kapı ve dolap sırası. Hata yapmadan ev yenileme rehberi.',
        keywords: ['ev tadilatı sırası', 'daire tadilatı kaç gün sürer', 'komple ev yenileme aşamaları', 'tadilat planlama', 'gaziosmanpaşa tadilat firması'],
        summary: 'Ev tadilatında iş sırasının yanlış kurulması (örneğin parkeyi boyadan veya elektrikten önce döşemek) hem maliyeti artırır hem de yeni malzemeye zarar verir. OZC Dekorasyon tüm ekipleri doğru kronolojiyle koordine eder.',
        sections: [
            {
                heading: 'Doğru Tadilat Sıralaması',
                body: 'Anahtar teslim bir daire yenilemesinde uyguladığımız standart iş takvimi:',
                bullets: [
                    '1. Kırım, söküm ve moloz taşıma',
                    '2. Duvar örme, elektrik ve temiz/pis su tesisatı borulaması',
                    '3. Şap, sıva, su yalıtımı, alçıpan ve asma tavan',
                    '4. Banyo/mutfak fayans-seramik ve pimapen pencere montajı',
                    '5. Saten alçı, zımpara, astar ve boya badana',
                    '6. Laminat parke, süpürgelik ve iç kapılar',
                    '7. Mutfak dolabı, vestiyer, duşakabin, vitrifiye, priz-avize ve temizlik',
                ],
            },
        ],
        faqs: [
            { q: 'Apartmanda tadilat saatleri nedir?', a: 'Gürültülü kırım işleri hafta içi 09:00-18:00 arasında, apartman yönetiminin kurallarına uygun şekilde yapılır.' },
        ],
        relatedServiceIds: ['duvar-kirma', 'su-tesisati', 'elektrik-tesisati', 'boya-badana'],
    },
    {
        slug: 'karadeniz-karayollari-kucukkoy-tadilat-ustasi',
        category: 'Yerel Bölge',
        h1: 'Karadeniz, Karayolları, Küçükköy ve Yenidoğan Tadilat & Nalbur',
        metaTitle: 'Karadeniz, Karayolları, Küçükköy Tadilat Ustası & Nalbur | OZC Dekorasyon',
        metaDescription: 'Gaziosmanpaşa Karadeniz, Karayolları, Küçükköy, Yenidoğan ve Kazım Karabekir mahallelerinde boya badana, tesisat, parke, banyo tadilatı ve nalbur desteği.',
        keywords: ['karadeniz mahallesi tadilat', 'karayolları boya badana', 'küçükköy tesisatçı', 'küçükköy tadilat ustası', 'yenidoğan dekorasyon', 'gaziosmanpaşa yerel usta'],
        summary: 'Gaziosmanpaşa\'nın Karadeniz, Karayolları, Küçükköy, Yenidoğan, Kazım Karabekir, Mevlana ve Barbaros Hayrettin Paşa mahallelerinde aynı gün ücretsiz keşif ve hızlı usta servisi sunuyoruz.',
        sections: [
            {
                heading: 'Bu Bölgede En Çok Yaptığımız İşler',
                body: 'Bölgedeki hem yeni sitelerde hem de yenilenen apartman dairelerinde tek elden çözüm sunuyoruz:',
                bullets: [
                    'Taşınma öncesi hızlı boya badana ve laminat parke yenileme',
                    'Eski binalarda temiz/pis su ve elektrik tesisatı yenileme',
                    'Banyo-mutfak komple tadilat, duşakabin ve ölçüye özel mutfak dolabı',
                    'Yeni evlenen çiftlere özel anahtar teslim daire yenileme',
                ],
            },
        ],
        faqs: [
            { q: 'Küçükköy ve Karadeniz Mahallesi\'ne aynı gün keşfe geliyor musunuz?', a: 'Evet, randevuya göre çoğunlukla aynı gün veya ertesi gün ücretsiz keşif yapıyoruz.' },
        ],
        relatedServiceIds: ['boya-badana', 'banyo-mutfak', 'su-tesisati', 'laminant-parke'],
    },
    {
        slug: 'yildiztabya-sarigol-baglarbasi-merkez-tadilat',
        category: 'Yerel Bölge',
        h1: 'Yıldıztabya, Sarıgöl, Bağlarbaşı, Merkez ve Şemsipaşa Tadilat Ustası',
        metaTitle: 'Yıldıztabya, Sarıgöl, Bağlarbaşı, Merkez Tadilat | OZC Dekorasyon',
        metaDescription: 'Gaziosmanpaşa Merkez, Yıldıztabya, Sarıgöl, Bağlarbaşı, Şemsipaşa, Pazariçi ve Fevzi Çakmak mahallelerinde tadilat, boya, tesisat, elektrik ve dekorasyon.',
        keywords: ['yıldıztabya tadilat', 'sarıgöl boya badana', 'bağlarbaşı tesisatçı', 'gaziosmanpaşa merkez tadilat', 'şemsipaşa dekorasyon', 'pazariçi elektrikçi'],
        summary: 'Gaziosmanpaşa Merkez, Yıldıztabya, Sarıgöl, Bağlarbaşı, Şemsipaşa, Pazariçi, Fevzi Çakmak, Hürriyet, Karlıtepe ve Yeni Mahalle\'de komple ev yenileme, acil tesisat, elektrik, boya ve nalbur çözümleri sunuyoruz.',
        sections: [
            {
                heading: 'Merkez ve Çevre Mahallelerde Hızlı Ekip',
                body: 'Yerel ekip olmanın en büyük avantajı hızlı ulaşım, şeffaf iletişim ve iş sonrası her zaman ulaşılabilir olmaktır. Küçük bir musluk tamirinden komple daire yenilemeye kadar aynı özenle çalışıyoruz.',
            },
        ],
        faqs: [
            { q: 'Çevre ilçelere (Eyüpsultan, Bayrampaşa, Sultangazi) de hizmet veriyor musunuz?', a: 'Evet, Gaziosmanpaşa merkezli olarak Sultangazi, Eyüpsultan, Bayrampaşa, Esenler, Kağıthane ve Arnavutköy\'de de çalışıyoruz.' },
        ],
        relatedServiceIds: ['boya-badana', 'elektrik-tesisati', 'mutfak-dolabi', 'kapi-sistemleri'],
    },
    {
        slug: 'ev-tadilati-malzemeli-mi-iscilik-mi',
        category: 'Nalbur & Malzeme',
        h1: 'Ev Tadilatında Malzemeli mi Sadece İşçilik mi Daha Avantajlı?',
        metaTitle: 'Tadilatta Malzemeli mi Sadece İşçilik mi? | Nalbur & Bütçe Rehberi – OZC',
        metaDescription: 'Tadilat yaptırırken boya, seramik, tesisat ve nalbur malzemesini kendiniz mi almalısınız yoksa ustaya mı bırakmalısınız? Artıları, eksileri ve maliyet farkı.',
        keywords: ['malzemeli tadilat fiyatları', 'sadece işçilik boya badana', 'tadilat malzemesi kim alır', 'nalbur malzeme listesi tadilat', 'ozc dekorasyon'],
        summary: 'Kaba ve teknik malzemeleri (alçı, yapıştırıcı, PPRC boru, kablo, yalıtım, vida, silikon) ustaya/nalbur tedariğine bırakmak; görsel malzemeleri (seramik deseni, parke rengi, batarya modeli) ise birlikte seçmek hem bütçe hem de garanti açısından en dengeli yöntemdir.',
        sections: [
            {
                heading: 'İki Seçeneğin Karşılaştırması',
                body: 'Müşterilerimize her iki yöntemi de açıkça sunuyoruz:',
                bullets: [
                    'Malzeme Dahil (Anahtar Teslim): Tek fiyat, sıfır eksik parça stresi, toptan nalbur fiyat avantajı ve hem malzeme hem işçilik uyumu.',
                    'Sadece İşçilik: Kendi aldığınız parke, fayans veya boya ile sadece usta emeği ödersiniz; keşifte almanız gereken tam metraj listesini ücretsiz veririz.',
                ],
            },
        ],
        faqs: [
            { q: 'Malzeme listesini keşifte çıkarıyor musunuz?', a: 'Evet, ücretsiz keşif sırasında kaç kova boya, kaç m² parke veya fayans gerektiğini net olarak hesaplayıp paylaşıyoruz.' },
        ],
        relatedServiceIds: ['boya-badana', 'banyo-mutfak', 'su-tesisati', 'laminant-parke'],
    },

    {
        slug: 'armut-usta-yerine-direkt-tadilat-ustasi',
        category: 'Fiyat & Planlama',
        h1: 'Uygulama Üzerinden (Armut vb.) Usta Bulmak mı, Direkt Usta Çağırmak mı?',
        metaTitle: 'Direkt Tadilat & Tesisat Ustası vs Uygulamalar (Armut Usta) | İstanbul – OZC',
        metaDescription: 'Armut veya benzeri uygulamalardan usta aramak yerine İstanbul\'da direkt, komisyonsuz, ücretsiz keşifli tadilat ve tesisat ustasıyla çalışmanın avantajları.',
        keywords: ['armut usta', 'komisyonsuz tadilat ustası', 'direkt boyacı ustası istanbul', 'direkt tesisatçı istanbul', 'aracısız ev tadilatı', 'ozc dekorasyon', 'özcan dekorasyon'],
        summary: 'Tadilat ve tesisat işi ararken birçok kişi Armut gibi aracı uygulamalara bakar; ancak aracı platformlarda teklif başına komisyon maliyeti çoğu zaman dolaylı olarak fiyata yansır ve her iş için farklı ustayla uğraşmak gerekir. OZC (OZCA) Dekorasyon ile aracısız, komisyonsuz, doğrudan işi yapacak ustayla görüşüp ücretsiz keşif alabilirsiniz.',
        sections: [
            {
                heading: 'Aracısız Direkt Ekiple Çalışmanın 5 Net Avantajı',
                body: 'Doğrudan işi yapacak yerel tadilat ve dekorasyon ustasıyla görüşmek hem bütçe hem de iş takibi açısından fark yaratır:',
                bullets: [
                    'Aracı platform komisyonu yok: Teklif doğrudan malzeme ve usta emeğine göre verilir.',
                    'Tek muhatap: Boya, tesisat, elektrik, fayans ve marangoz için ayrı ayrı 5 farklı ilan açmanıza gerek kalmaz.',
                    'Aynı gün WhatsApp ön fiyat: Odanın fotoğrafını gönderip dakikalar içinde ortalama bütçe öğrenebilirsiniz.',
                    'Yerel sabit adres: Gaziosmanpaşa Baharlı Yol Sk. merkezli ekibimize iş bitiminden sonra da her zaman ulaşabilirsiniz.',
                    'Ücretsiz yerinde keşif: Sürpriz ekstra masraf çıkmadan yazılı teklif sunulur.',
                ],
            },
        ],
        faqs: [
            { q: 'Uygulamadan bulduğum usta ile direkt usta arasında fiyat farkı olur mu?', a: 'Direkt çalışan yerel ekiplerde aracı teklif ücreti olmadığı ve tüm iş kalemleri tek pakette toplandığı için genellikle daha ekonomik ve kontrollü bir fiyat çıkar.' },
            { q: 'İstanbul\'un hangi ilçelerine direkt keşfe geliyorsunuz?', a: 'Gaziosmanpaşa merkezli olarak Bayrampaşa, Eyüpsultan, Sultangazi, Şişli, Beşiktaş, Sarıyer, Fatih, Taksim/Beyoğlu, Bakırköy, Başakşehir, Beylikdüzü, Esenler, Esenyurt, Güngören, Zeytinburnu, Arnavutköy ve Silivri\'ye hizmet veriyoruz.' },
        ],
        relatedServiceIds: ['boya-badana', 'su-tesisati', 'banyo-mutfak', 'elektrik-tesisati'],
    },
    {
        slug: 'istanbul-su-tesisati-kacak-tespiti-fiyatlari',
        category: 'Acil Usta',
        h1: 'İstanbul Su Tesisatı, Su Kaçağı Tespiti, Tıkanıklık ve Tamir Rehberi',
        metaTitle: 'İstanbul Su Tesisatçısı | Su Kaçağı, Temiz-Pis Su, Batarya Tamiri – OZC',
        metaDescription: 'İstanbul Avrupa Yakası acil su tesisatçısı: su kaçağı tespiti ve tamiri, PPRC temiz su, PVC pimaş pis su, klozet, batarya, kombi ve petek tesisatı. 0537 218 4638.',
        keywords: ['su tesisatı istanbul', 'su tesisatçısı', 'su kaçağı tespiti', 'pimaş tamiri', 'klozet tamiri', 'batarya montajı', 'temiz su pis su tesisatı'],
        summary: 'Evlerde alt komşuya su sızması, duvar kabarması, düşük su basıncı ve yüksek su faturası genellikle gizli bir tesisat kaçağına işaret eder. OZC (OZCA) Dekorasyon, İstanbul Avrupa Yakası genelinde temiz su (PPRC), pis su (PVC) hat yenileme, kaçak tamiri ve armatür montajı yapar.',
        sections: [
            {
                heading: 'Tüm Su Tesisatı Hizmetlerimiz',
                body: 'Acil arızalardan komple banyo-mutfak tesisatı yenilemeye kadar tek ekipten çözüm:',
                bullets: [
                    'Temiz su (PPRC) boru hattı döşeme ve paslı galvaniz boru değişimi',
                    'Pis su (PVC / pimaş) gider hattı yenileme ve eğim düzeltme',
                    'Duvar içi ve zemin altı su kaçağı tespiti ve noktasal tamir',
                    'Klozet, gömme rezervuar, lavabo, batarya, taharet musluğu ve sifon montajı',
                    'Çamaşır/bulaşık makinesi, şofben ve kombi radyatör bağlantıları',
                ],
            },
        ],
        faqs: [
            { q: 'Su kaçağı olduğunu nasıl anlarım?', a: 'Tüm musluklar kapalıyken su sayacı dönüyorsa, tavanda/duvarda sararma veya kabarma varsa temiz ya da pis su hattında kaçak vardır.' },
        ],
        relatedServiceIds: ['su-tesisati', 'banyo-mutfak', 'dusakabin'],
    },
    {
        slug: 'istanbul-anahtar-teslim-ev-yenileme-ozcan-dekorasyon',
        category: 'Fiyat & Planlama',
        h1: 'Harun Özcan – OZC (OZCA / Özcan) Dekorasyon ile İstanbul Komple Ev Yenileme',
        metaTitle: 'Harun Özcan | OZC / OZCA (Özcan) Dekorasyon – İstanbul Tadilat & Dekorasyon',
        metaDescription: 'Harun Özcan yönetimindeki OZC / OZCA (Özcan) Dekorasyon ile Gaziosmanpaşa ve İstanbul Avrupa Yakası\'nda anahtar teslim ev tadilatı, boya, tesisat, parke ve marangoz.',
        keywords: ['harun özcan', 'özcan dekorasyon', 'ozca dekorasyon', 'ozc dekorasyon', 'dekorasyon istanbul', 'istanbul ev yenileme ustası', 'anahtar teslim tadilat'],
        summary: 'Harun Özcan liderliğindeki OZC / OZCA (Özcan) Dekorasyon, Gaziosmanpaşa merkezli olarak İstanbul Avrupa Yakası\'nın 20 ilçesinde boya badana, su ve elektrik tesisatı, banyo-mutfak yenileme, laminat parke, kapı, marangoz ve nalbur malzeme tedariğini tek elden sunar.',
        sections: [
            {
                heading: 'Neden Tek Elden Anahtar Teslim Dekorasyon?',
                body: 'Evinizi yenilerken usta takibiyle stres yaşamamanız için tüm aşamaları baştan planlıyoruz:',
                bullets: [
                    'Doğrudan Harun Özcan ve ekibiyle birebir iletişim, şeffaf süreç',
                    'Yeni evlenenlere ve taşınacak ailelere bütçeye özel paket planlama',
                    'Malzeme dahil veya sadece işçilik esnek seçenekler',
                    'Söz verilen günde temiz, oturmaya hazır anahtar teslim',
                ],
            },
        ],
        faqs: [
            { q: 'OZC Dekorasyon, OZCA Dekorasyon ve Özcan Dekorasyon aynı firma mı?', a: 'Evet. Gaziosmanpaşa Baharlı Yol Sk. merkezli olarak 0537 218 4638 numarasından doğrudan Harun Özcan ve ekibine ulaşırsınız.' },
        ],
        relatedServiceIds: ['boya-badana', 'banyo-mutfak', 'mutfak-dolabi', 'laminant-parke'],
    },
    {
        slug: 'istanbul-banyo-fayans-seramik-doseme-ustasi',
        category: 'Fiyat & Planlama',
        h1: 'İstanbul Fayans ve Seramik Döşeme Ustası: Banyo, Mutfak, Balkon ve Zemin',
        metaTitle: 'İstanbul Fayans & Seramik Ustası | Banyo, Mutfak, Balkon – OZC Dekorasyon',
        metaDescription: 'İstanbul Avrupa Yakası fayans ve seramik döşeme ustası: 60x120 büyük ebat seramik, mutfak tezgah arası fayans, banyo su yalıtımı, kalekim ve derz.',
        keywords: ['fayans ustası istanbul', 'seramik döşeme fiyatları', 'banyo fayans döşeme', 'mutfak tezgah arası fayans', 'balkon seramik döşeme'],
        summary: 'Düzgün terazi, doğru eğim ve çift kat su yalıtımı olmadan döşenen seramik kısa sürede kabarır ve alt kata su sızdırır. OZC Dekorasyon olarak 60x120 büyük ebat porselen seramikten mutfak tezgah arası fayansa kadar terazi garantili döşeme yapıyoruz.',
        sections: [
            {
                heading: 'Fayans ve Seramik Uygulamalarımız',
                body: 'Kırım, moloz taşıma, yalıtım ve derz dahil eksiksiz hizmet:',
                bullets: [
                    'Banyo duvar ve zemin seramik döşeme (su yalıtımı dahil)',
                    'Mutfak tezgah arası seramik ve zemin fayansı',
                    'Antre, koridor, balkon ve teras kaymaz seramik döşeme',
                    'Eski derz temizleme ve küf önleyici silikonlu derz yenileme',
                ],
            },
        ],
        faqs: [
            { q: 'Büyük ebat (60x120) seramik döşemede neye dikkat edilmeli?', a: 'Çift taraflı yapıştırıcı (kalekim) sürülmesi ve seviye tespit klipsi kullanılması şarttır; aksi halde köşelerde diş kalır ve boşluk oluşur.' },
        ],
        relatedServiceIds: ['banyo-mutfak', 'dusakabin', 'su-tesisati'],
    },
    {
        slug: 'istanbul-alcipan-asma-tavan-gizli-led-fiyatlari',
        category: 'Fiyat & Planlama',
        h1: 'Alçıpan, Asma Tavan, Gizli LED Işık Bandı ve Kartonpiyer Rehberi',
        metaTitle: 'İstanbul Alçıpan, Asma Tavan & Gizli LED Fiyatları | OZC Dekorasyon',
        metaDescription: 'Alçıpan bölme duvar, gizli LED havuz tavan, spot aydınlatma, TV ünitesi nişi, saten alçı ve kartonpiyer uygulamaları. Ücretsiz keşif: 0537 218 4638.',
        keywords: ['alçıpan ustası istanbul', 'asma tavan fiyatları', 'gizli led tavan', 'alçıpan bölme duvar', 'kartonpiyer ustası', 'saten alçı ustası'],
        summary: 'Modern salon ve koridor görünümünün en hızlı yolu gizli LED ışıklı alçıpan havuz tavan ve pürüzsüz saten alçı uygulamasıdır. Elektrik spot kablolaması dahil tüm süreci tek ekipte bitiriyoruz.',
        sections: [
            {
                heading: 'Alçıpan ve Tavan Çözümlerimiz',
                body: 'Elektrik ve boya ekibimizle uyumlu çalıştığımız için tavan bitince kablo veya boya beklemezsiniz:',
                bullets: [
                    'Gizli LED havuz tavan ve spot aydınlatma kasaları',
                    'Ses ve ısı yalıtımlı (taşyünü dolgulu) alçıpan bölme duvar',
                    'Modern alçıpan TV ünitesi ve dekoratif duvar nişleri',
                    'Kartonpiyer, stropiyer, perde gizleme bandı ve saten alçı',
                ],
            },
        ],
        faqs: [
            { q: 'Salon gizli LED tavan kaç günde biter?', a: 'Alçıpan montajı, elektrik LED/spot bağlantısı, derz dolgu ve boya dahil ortalama 2-4 iş gününde tamamlanır.' },
        ],
        relatedServiceIds: ['alci-siva', 'elektrik-tesisati', 'boya-badana'],
    },
    {
        slug: 'istanbul-cati-tamiri-su-yalitimi-membran',
        category: 'Acil Usta',
        h1: 'İstanbul Çatı Tamiri, Çatı Akıtma Onarımı ve Teras Su Yalıtımı',
        metaTitle: 'İstanbul Çatı Tamiri & Teras Su Yalıtımı | Kiremit, Membran – OZC',
        metaDescription: 'Çatı akıtması, kırık kiremit aktarma, dere/oluk tamiri, baca dibi izolasyonu ve teras membran su yalıtımı. İstanbul Avrupa Yakası keşif: 0537 218 4638.',
        keywords: ['çatı tamiri istanbul', 'çatı akıtma tamiri', 'teras su yalıtımı', 'kiremit aktarma', 'çatı membran kaplama', 'oluk tamiri'],
        summary: 'Yağmur ve kar yağışında tavan akıtması, apartman en üst katları ve müstakil evlerde hızla rutubet ve sıva dökülmesine yol açar. Çatı yüzeyi, baca dibi, oluk ve teras yalıtımında kalıcı çözüm sunuyoruz.',
        sections: [
            {
                heading: 'Çatı ve Yalıtım Hizmetlerimiz',
                body: 'Geçici yama yerine suyun kaynağını tespit edip kalıcı onarım yapıyoruz:',
                bullets: [
                    'Kiremit aktarma, kırık kiremit ve mahya yenileme',
                    'Arduvazlı membran ve sürme su yalıtımı uygulaması',
                    'Baca dibi, çatı penceresi ve parapet kenarı izolasyonu',
                    'Yağmur oluğu (dere) temizliği, tamiri ve yenileme',
                ],
            },
        ],
        faqs: [
            { q: 'Terasım alt kata su akıtıyor, seramiği kırmadan yalıtım olur mu?', a: 'Zeminin durumuna göre şeffaf poliüretan kaplama veya seramik yenilemeli çift kat membran çözümü uygulanır; keşifte en uzun ömürlü yöntemi öneririz.' },
        ],
        relatedServiceIds: ['cati-tamirat', 'su-tesisati', 'boya-badana'],
    }
];

export const getGuideBySlug = (slug: string) => seoGuides.find((g) => g.slug === slug);
