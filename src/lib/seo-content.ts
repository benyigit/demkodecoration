// Hizmet sayfaları için SEO içeriği. id'ler data.ts içindeki categories ile eşleşir.
// NOT: Fiyat/süre bilgileri genel bilgilendirme amaçlıdır; kesin değerler keşifte belirlenir.

export type ServiceContent = {
    id: string;
    slug: string; // URL
    h1: string;
    metaTitle: string;
    metaDescription: string;
    keyword: string;
    intro: string;
    includes: string[];
    process: string[];
    faqs: { q: string; a: string }[];
    related: string[];
};

export const serviceContent: ServiceContent[] = [
    {
        id: 'boya-badana',
        slug: 'gaziosmanpasa-boya-badana',
        h1: 'Gaziosmanpaşa Boya Badana Ustası',
        metaTitle: 'Gaziosmanpaşa Boya Badana | İç & Dış Cephe Boya – OZCA Dekorasyon',
        metaDescription: 'Gaziosmanpaşa boya badana ustası. Ev, daire, işyeri iç-dış cephe boya, saten alçı, dekoratif boya. Ücretsiz keşif ve net fiyat için 0537 218 4638.',
        keyword: 'gaziosmanpaşa boya badana',
        intro: 'OZCA Dekorasyon olarak Gaziosmanpaşa\'nın tüm mahallelerinde daire, müstakil ev, apartman ve işyerlerine iç cephe boya, dış cephe boya, tavan boyası ve dekoratif boya hizmeti veriyoruz. Eşyalarınızı koruyarak, tozsuz ve temiz çalışır; işi söz verilen günde teslim ederiz.',
        includes: ['İç cephe plastik, silikonlu ve ipek mat boya', 'Tavan ve duvar boyası', 'Saten alçı ve macun-zımpara hazırlığı', 'Dış cephe boya ve mantolama sonrası boya', 'Kapı, kasa, korkuluk ve ahşap yüzey boyası', 'Dekoratif boya, efekt ve fon duvarı uygulamaları', 'Eşya örtme, koruma ve iş sonu temizlik'],
        process: ['Ücretsiz keşif ve metraj', 'Renk ve malzeme seçimi', 'Yüzey hazırlığı (çatlak, macun, zımpara)', 'Astar ve 2 kat boya', 'Teslim ve temizlik'],
        faqs: [
            { q: 'Gaziosmanpaşa\'da 2+1 daire boyası ne kadar sürer?', a: 'Boş ve eşyasız bir 2+1 dairenin boya badanası genellikle 3-5 iş günü sürer. Yüzeyde alçı veya çatlak onarımı varsa süre uzayabilir. Kesin süreyi ücretsiz keşifte söyleriz.' },
            { q: 'Boya badana fiyatı neye göre belirlenir?', a: 'Fiyat; dairenin m² değerine, duvarların durumuna, seçilen boya markası ve kalitesine, tavan boyası ile saten alçı gibi ek işlere göre belirlenir. Keşif sonrası yazılı ve net fiyat veriyoruz.' },
            { q: 'Eşyalı evde boya yapılır mı?', a: 'Evet. Eşyaları dairenin ortasında toplayıp koruyucu örtüyle kapatarak çalışıyoruz. Ancak mümkünse küçük eşyaların boşaltılması işi hızlandırır.' },
        ],
        related: ['alci-siva', 'kapi-sistemleri', 'laminant-parke'],
    },
    {
        id: 'alci-siva',
        slug: 'gaziosmanpasa-alci-siva',
        h1: 'Gaziosmanpaşa Alçı ve Sıva Ustası',
        metaTitle: 'Gaziosmanpaşa Alçı Sıva Ustası | Saten Alçı, Tavan – OZCA Dekorasyon',
        metaDescription: 'Gaziosmanpaşa alçı sıva ve saten alçı hizmeti. Pürüzsüz duvarlar, alçıpan, asma tavan ve kartonpiyer. Ücretsiz keşif: 0537 218 4638.',
        keyword: 'gaziosmanpaşa alçı sıva',
        intro: 'Boyanın kalitesi duvarın düzgünlüğüne bağlıdır. Gaziosmanpaşa\'da eski binaların dalgalı duvarlarını saten alçı ve sıva ile pürüzsüz hale getiriyor; asma tavan, alçıpan duvar ve kartonpiyer uygulamaları yapıyoruz.',
        includes: ['Saten alçı ve perdah', 'Kaba ve ince sıva', 'Alçıpan duvar ve asma tavan', 'Kartonpiyer ve gizli ışık (LED) kasaları', 'Çatlak ve rutubet onarımı', 'Kırım sonrası duvar düzeltme'],
        process: ['Keşif ve yüzey ölçümü', 'Zemin hazırlığı', 'Alçı / sıva uygulaması', 'Zımpara ve perdah', 'Boyaya hazır teslim'],
        faqs: [
            { q: 'Saten alçı mı alçı sıva mı gerekir?', a: 'Duvar düzgünse ince bir saten alçı yeterlidir. Duvar dalgalı veya kırım yapıldıysa önce alçı sıva, ardından saten alçı önerilir. Keşifte karar veririz.' },
            { q: 'Alçı sonrası kaç gün beklenir?', a: 'Havadaki neme göre genellikle 5-7 gün kurumasını bekleyip boyaya geçeriz.' },
            { q: 'Asma tavan yapıyor musunuz?', a: 'Evet, alçıpan asma tavan, düz ve kaset tavan ile gizli ışıklı tavan uygulamaları yapıyoruz.' },
        ],
        related: ['boya-badana', 'duvar-kirma', 'elektrik-tesisati'],
    },
    {
        id: 'duvar-kirma',
        slug: 'gaziosmanpasa-duvar-kirma-orme',
        h1: 'Gaziosmanpaşa Duvar Kırma ve Örme',
        metaTitle: 'Gaziosmanpaşa Duvar Kırma & Örme | Tadilat Ustası – OZCA Dekorasyon',
        metaDescription: 'Gaziosmanpaşa duvar kırma, duvar örme, mutfak açma, mekan genişletme. Moloz taşıma dahil, temiz ve güvenli çalışma. 0537 218 4638.',
        keyword: 'gaziosmanpaşa duvar kırma',
        intro: 'Mutfağı salonla birleştirmek, odayı büyütmek ya da yeni bir bölme duvar örmek istiyorsanız Gaziosmanpaşa\'da deneyimli ekibimizle yanınızdayız. Taşıyıcı olmayan duvarlarda güvenli kırım yapar, moloz taşımayı da üstleniriz.',
        includes: ['Bölme duvar kırma', 'Tuğla, gazbeton ve alçıpan duvar örme', 'Amerikan mutfak açma', 'Moloz toplama ve taşıma', 'Kırım sonrası sıva ve boya'],
        process: ['Keşif ve duvarın incelenmesi', 'Kırım için koruma önlemleri', 'Kırım ve moloz atımı', 'Yeni duvar / sıva', 'Temizlik ve teslim'],
        faqs: [
            { q: 'Taşıyıcı duvar kırılır mı?', a: 'Taşıyıcı kolon, kiriş veya perde duvarlara kesinlikle dokunulmaz. Bu tür değişiklikler için mühendis raporu ve bina yönetimi onayı gerekir. Keşifte duvarın durumunu değerlendiririz.' },
            { q: 'Apartman yönetiminden izin gerekir mi?', a: 'Taşıyıcı olmayan iç duvar değişikliklerinde genelde izin gerekmez, fakat kat malikleri ve çalışma saatleri konusunda apartman kurallarına uyarız. Taşıyıcı sistemi etkileyen işlemlerde resmi izin zorunludur.' },
            { q: 'Moloz taşıma fiyata dahil mi?', a: 'Teklifimizde moloz taşıma kalemini açıkça belirtiriz; sürpriz maliyet çıkarmayız.' },
        ],
        related: ['alci-siva', 'boya-badana', 'mutfak-dolabi'],
    },
    {
        id: 'banyo-mutfak',
        slug: 'gaziosmanpasa-banyo-mutfak-tadilati',
        h1: 'Gaziosmanpaşa Banyo ve Mutfak Tadilatı, Fayans Ustası',
        metaTitle: 'Gaziosmanpaşa Banyo Tadilatı & Fayans Ustası | OZCA Dekorasyon',
        metaDescription: 'Gaziosmanpaşa banyo yenileme, mutfak tadilatı, fayans seramik döşeme, su yalıtımı. Anahtar teslim, net fiyat. 0537 218 4638.',
        keyword: 'gaziosmanpaşa banyo tadilatı',
        intro: 'Banyo ve mutfak yenileme; kırım, tesisat, su yalıtımı, fayans, seramik, klozet-lavabo montajı ve armatür işlerini kapsayan bir süreçtir. Gaziosmanpaşa\'da bu işi tek elden, anahtar teslim yapıyoruz; farklı usta aramanıza gerek kalmaz.',
        includes: ['Eski fayans kırımı ve moloz taşıma', 'Su yalıtımı (membran / sürme yalıtım)', 'Fayans ve seramik döşeme', 'Temiz-pis su tesisatı yenileme', 'Klozet, lavabo, batarya, duşakabin montajı', 'Mutfak tezgah arası fayans ve dolap uyumu', 'Derz, silikon ve temizlik'],
        process: ['Ücretsiz keşif ve ölçü', 'Fayans / ürün seçimi', 'Kırım ve tesisat', 'Yalıtım ve döşeme', 'Montaj, derz ve teslim'],
        faqs: [
            { q: 'Banyo tadilatı kaç günde biter?', a: 'Ortalama bir banyo yenilemesi 7-12 iş günü sürer. Yalıtımın kuruma süresi ve fayans temini süreyi etkiler.' },
            { q: 'Banyo tadilat fiyatı neye bağlı?', a: 'Banyo m²\'si, seçilen fayans-seramik kalitesi, tesisat yenilenip yenilenmeyeceği ve montaj edilecek ürünler fiyatı belirler. Keşifte kalem kalem yazılı teklif veririz.' },
            { q: 'Su yalıtımı yapıyor musunuz?', a: 'Evet. Alt kata sızıntı yaşamamanız için her banyo işinde yalıtımı mutlaka uyguluyoruz.' },
        ],
        related: ['dusakabin', 'su-tesisati', 'kompak-sistem'],
    },
    {
        id: 'dusakabin',
        slug: 'gaziosmanpasa-dusakabin-montaji',
        h1: 'Gaziosmanpaşa Duşakabin Montajı',
        metaTitle: 'Gaziosmanpaşa Duşakabin Montajı & Tamiri | OZCA Dekorasyon',
        metaDescription: 'Gaziosmanpaşa duşakabin montajı, sökme takma, cam ve profil tamiri. Hızlı randevu, temiz işçilik. 0537 218 4638.',
        keyword: 'gaziosmanpaşa duşakabin montajı',
        intro: 'Yeni aldığınız duşakabini doğru ve su sızdırmaz şekilde monte ediyor, mevcut kabinlerin sökme-takma ve tamir işlemlerini yapıyoruz. Gaziosmanpaşa ve çevresinde aynı gün veya ertesi gün randevu veriyoruz.',
        includes: ['Köşe, oval ve nişli duşakabin montajı', 'Duşakabin sökme ve yeniden takma', 'Silikon ve fitil yenileme', 'Cam ve rulman tamiri', 'Ölçüye göre tasarım yönlendirmesi'],
        process: ['Telefon / WhatsApp randevu', 'Zemin ve ölçü kontrolü', 'Montaj ve su testi', 'Silikon ve temizlik'],
        faqs: [
            { q: 'Duşakabin montajı ne kadar sürer?', a: 'Standart bir köşe duşakabin montajı 1-2 saat içinde tamamlanır.' },
            { q: 'Başka yerden aldığım kabini monte eder misiniz?', a: 'Evet, nereden aldığınızdan bağımsız olarak montaj yapıyoruz.' },
            { q: 'Duşakabin su sızdırıyor, ne yapmalı?', a: 'Genellikle silikon ve fitil yenilemesi sorunu çözer. Bize WhatsApp\'tan fotoğraf göndererek ön bilgi alabilirsiniz.' },
        ],
        related: ['banyo-mutfak', 'su-tesisati', 'kompak-sistem'],
    },
    {
        id: 'kompak-sistem',
        slug: 'gaziosmanpasa-kompak-laminat-banyo',
        h1: 'Gaziosmanpaşa Kompak Laminat Banyo Sistemi',
        metaTitle: 'Gaziosmanpaşa Kompak Laminat Banyo | Kırmadan Tadilat – OZCA',
        metaDescription: 'Gaziosmanpaşa kompak laminat banyo ve WC kabini. Su geçirmez, hızlı kurulum, fayanssız şık banyo. Fiyat için 0537 218 4638.',
        keyword: 'gaziosmanpaşa kompak banyo',
        intro: 'Kompak laminat paneller su geçirmez, hijyenik ve hızlı monte edilen bir banyo çözümüdür. Fayansa göre daha az moloz ve daha kısa sürede şık bir banyo elde edersiniz. Gaziosmanpaşa\'da ölçü, imalat ve montajı tek elden yapıyoruz.',
        includes: ['Kompak laminat WC ve duşakabin bölmeleri', 'Banyo duvar ve tavan panelleri', 'Kapı ve bölme sistemleri', 'Birçok renk ve desen seçeneği'],
        process: ['Ölçü', 'Renk seçimi', 'İmalat', 'Montaj ve teslim'],
        faqs: [
            { q: 'Kompak laminat suya dayanıklı mı?', a: 'Evet, kompak laminat yüzeyi sudan etkilenmez, kolay temizlenir ve ıslak hacimlerde güvenle kullanılır.' },
            { q: 'Fayansa göre avantajı nedir?', a: 'Kurulum daha hızlı, derz boşluğu olmadığından hijyen daha kolaydır. Tadilat sırasında oluşan moloz ve toz da daha azdır.' },
        ],
        related: ['banyo-mutfak', 'dusakabin', 'su-tesisati'],
    },
    {
        id: 'laminant-parke',
        slug: 'gaziosmanpasa-laminat-parke-dosemesi',
        h1: 'Gaziosmanpaşa Laminat Parke Döşeme',
        metaTitle: 'Gaziosmanpaşa Laminat Parke Döşeme & Söküm | OZCA Dekorasyon',
        metaDescription: 'Gaziosmanpaşa laminat parke döşeme, süpürgelik, eski parke söküm, şap ve zemin hazırlığı. Ücretsiz keşif: 0537 218 4638.',
        keyword: 'gaziosmanpaşa laminat parke',
        intro: 'Doğru zemin hazırlığı ve altlık ile döşenen parke yıllarca ses çıkarmaz. Gaziosmanpaşa\'da laminat parke, süpürgelik ve eşik montajı ile eski parke sökümünü uygun fiyatla yapıyoruz. Yeni evlenenler için komple daire parke işlerini de tek günde bitirebiliyoruz.',
        includes: ['Laminat parke döşeme (AC3, AC4, AC5)', 'Eski parke / halı / seramik sökümü', 'Zemin tesviye ve nem bariyeri', 'Süpürgelik ve eşik montajı', 'Ürün seçiminde yönlendirme'],
        process: ['Keşif ve m² hesabı', 'Ürün seçimi', 'Zemin hazırlığı', 'Döşeme', 'Süpürgelik ve temizlik'],
        faqs: [
            { q: '100 m² daire parkesi kaç günde döşenir?', a: 'Hazır zeminde 2 usta ile genellikle 1-2 günde tamamlanır.' },
            { q: 'Parke altlığı şart mı?', a: 'Evet, altlık hem ses ve ısı yalıtımı sağlar hem de nem bariyeri görevi görür; mutlaka kullanıyoruz.' },
            { q: 'Parkeyi siz mi getiriyorsunuz?', a: 'İsterseniz ürün önerisi yapar, isterseniz sizin aldığınız parkeyi döşeriz.' },
        ],
        related: ['boya-badana', 'kapi-sistemleri', 'duvar-kirma'],
    },
    {
        id: 'mutfak-dolabi',
        slug: 'gaziosmanpasa-mutfak-dolabi-marangoz',
        h1: 'Gaziosmanpaşa Mutfak Dolabı ve Marangoz',
        metaTitle: 'Gaziosmanpaşa Mutfak Dolabı & Marangoz | Ölçüye Özel – OZCA',
        metaDescription: 'Gaziosmanpaşa ölçüye özel mutfak dolabı, vestiyer, portmanto, ankastre uyumlu dolap ve marangoz işleri. Keşif: 0537 218 4638.',
        keyword: 'gaziosmanpaşa mutfak dolabı',
        intro: 'Ölçüye özel mutfak dolabı, ankastre uyumlu tezgah ve vestiyer, portmanto, gardırop gibi marangoz işlerini Gaziosmanpaşa\'da yerinde ölçüp imal ediyor ve monte ediyoruz. Yeni evlenenlere uygun paket bütçelerle çalışıyoruz.',
        includes: ['Ölçüye özel mutfak dolabı', 'Eski dolap sökümü ve yenileme', 'Dolap kapağı değişimi', 'Vestiyer, portmanto, gömme dolap', 'Tezgah ve evye montajı', 'Menteşe, çekmece ve ray onarımı'],
        process: ['Yerinde ölçü ve tasarım', 'Malzeme ve renk seçimi', 'İmalat', 'Montaj ve ayar'],
        faqs: [
            { q: 'Sadece dolap kapaklarını değiştirebilir miyim?', a: 'Evet. Gövde sağlamsa sadece kapakları yenileyerek mutfağınızı çok daha ekonomik şekilde değiştirebilirsiniz.' },
            { q: 'Mutfak dolabı ne kadar sürede teslim edilir?', a: 'Ölçü ve model seçiminden sonra çoğu iş 2-3 hafta içinde monte edilir.' },
            { q: 'Ankastre cihazlara uyumlu yapılır mı?', a: 'Evet, fırın, ocak, bulaşık makinesi ölçülerine göre planlanır.' },
        ],
        related: ['banyo-mutfak', 'kapi-sistemleri', 'duvar-kirma'],
    },
    {
        id: 'su-tesisati',
        slug: 'gaziosmanpasa-su-tesisati-tesisatci',
        h1: 'Gaziosmanpaşa Su Tesisatçısı: Temiz ve Pis Su Tesisatı',
        metaTitle: 'Gaziosmanpaşa Tesisatçı | Su Kaçağı, Temiz-Pis Su Tesisatı – OZCA',
        metaDescription: 'Gaziosmanpaşa tesisatçı: temiz su, pis su tesisatı yenileme, su kaçağı tamiri, batarya ve musluk değişimi. Hızlı servis 0537 218 4638.',
        keyword: 'gaziosmanpaşa tesisatçı',
        intro: 'Su kaçağı, tıkanıklık, eski galvaniz boruların değişimi veya yeni banyo-mutfak tesisat kurulumu... Gaziosmanpaşa\'da temiz su ve pis su tesisatı işlerini malzeme ve işçilik dahil, hızlı ve garantili yapıyoruz.',
        includes: ['Temiz su (PPRC) tesisat yenileme', 'Pis su (PVC) hat yenileme', 'Su kaçağı tespiti ve tamiri', 'Batarya, musluk, sifon, klozet değişimi', 'Kombi ve radyatör bağlantı hatları', 'Çamaşır ve bulaşık makinesi bağlantıları'],
        process: ['Arıza / ihtiyaç tespiti', 'Net fiyat', 'Uygulama', 'Basınç testi ve teslim'],
        faqs: [
            { q: 'Evdeki tesisat ne zaman yenilenmelidir?', a: 'Galvaniz borular genellikle 25-30 yıl sonra paslanır; kırmızı/kahverengi su, basınç düşüklüğü ve sık kaçak yenileme zamanının geldiğini gösterir.' },
            { q: 'Acil su kaçağında ne yapmalıyım?', a: 'Önce ana vanayı kapatın, ardından bizi arayın. Gaziosmanpaşa içinde en kısa sürede ulaşmaya çalışırız.' },
            { q: 'Tesisat işi garantili mi?', a: 'Yaptığımız işçilik ve kullandığımız malzemeler için garanti veriyoruz; süre iş kapsamına göre yazılı belirtilir.' },
        ],
        related: ['banyo-mutfak', 'dusakabin', 'elektrik-tesisati'],
    },
    {
        id: 'cati-tamirat',
        slug: 'gaziosmanpasa-cati-tamiri-onarim',
        h1: 'Gaziosmanpaşa Çatı Tamiri ve Onarımı',
        metaTitle: 'Gaziosmanpaşa Çatı Tamiri & Su Yalıtımı | OZCA Dekorasyon',
        metaDescription: 'Gaziosmanpaşa çatı tamiri, kiremit değişimi, çatı akıtması ve yalıtım. Kalıcı çözüm için ücretsiz keşif: 0537 218 4638.',
        keyword: 'gaziosmanpaşa çatı tamiri',
        intro: 'Kırık kiremit, su akıtması veya yalıtımsız çatılar yağış mevsiminde ciddi hasar yaratır. Gaziosmanpaşa\'da çatı akıtma tespiti, kiremit yenileme, oluk onarımı ve su yalıtımı hizmeti veriyoruz.',
        includes: ['Çatı akıtma tespiti ve onarımı', 'Kiremit yenileme ve aktarma', 'Oluk ve baca onarımı', 'Teras ve çatı su yalıtımı', 'Çatı yalıtımı'],
        process: ['Çatı kontrolü', 'Sorun tespiti', 'Net fiyat', 'Onarım ve test'],
        faqs: [
            { q: 'Çatı akıtması nasıl bulunur?', a: 'Sızıntının girdiği nokta genelde damlayan yerin üstünde değildir. Çatı yüzeyi, baca çevresi ve oluklar tek tek kontrol edilir.' },
            { q: 'Çatı tamiri hangi mevsimde yapılır?', a: 'Kuru havalarda yapılması en iyisidir; ancak acil akıtmalarda geçici önlem de alıyoruz.' },
        ],
        related: ['su-tesisati', 'boya-badana', 'alci-siva'],
    },
    {
        id: 'kapi-sistemleri',
        slug: 'gaziosmanpasa-amerikan-lake-kapi',
        h1: 'Gaziosmanpaşa Amerikan Kapı ve Lake Kapı',
        metaTitle: 'Gaziosmanpaşa Amerikan Kapı & Lake Kapı Montajı | OZCA Dekorasyon',
        metaDescription: 'Gaziosmanpaşa amerikan panel kapı, lake kapı, kapı kasası ve montajı. Kapı boyası ve yenileme. Fiyat: 0537 218 4638.',
        keyword: 'gaziosmanpaşa amerikan kapı',
        intro: 'İç kapılar evin görünümünü belirler. Amerikan panel kapı ve lake kapı satış-montajını, kapı kasası değişimini ve eski kapıların boya-lake yenilemesini Gaziosmanpaşa\'da yapıyoruz.',
        includes: ['Amerikan panel kapı montajı', 'Lake kapı montajı', 'Kapı kasası ve çıta değişimi', 'Eski kapı boya ve lake yenileme', 'Kilit, menteşe ve kol değişimi'],
        process: ['Ölçü ve model seçimi', 'Sipariş', 'Eski kapı sökümü', 'Montaj ve ayar'],
        faqs: [
            { q: 'Amerikan kapı mı lake kapı mı?', a: 'Amerikan panel kapı daha ekonomik ve pratiktir; lake kapı daha modern ve şık bir görünüm sunar. Bütçe ve zevkinize göre yönlendiriyoruz.' },
            { q: 'Eski kapılarımı boyayarak yenileyebilir miyim?', a: 'Evet, ahşap kapıları zımparalayıp boya veya lake ile yeniden yenileyebiliriz.' },
        ],
        related: ['boya-badana', 'laminant-parke', 'mutfak-dolabi'],
    },
    {
        id: 'elektrik-tesisati',
        slug: 'gaziosmanpasa-elektrik-tesisati-elektrikci',
        h1: 'Gaziosmanpaşa Elektrikçi ve Elektrik Tesisatı',
        metaTitle: 'Gaziosmanpaşa Elektrikçi | Elektrik Tesisatı & Arıza – OZCA',
        metaDescription: 'Gaziosmanpaşa elektrikçi: elektrik tesisatı yenileme, priz-anahtar, sigorta panosu, aydınlatma ve arıza giderme. 0537 218 4638.',
        keyword: 'gaziosmanpaşa elektrikçi',
        intro: 'Eski ev tesisatı hem güvenlik riski hem de modern cihazlar için yetersizdir. Gaziosmanpaşa\'da komple elektrik tesisatı yenileme, sigorta panosu düzenlemesi, aydınlatma ve arıza giderme hizmeti veriyoruz.',
        includes: ['Komple daire elektrik tesisatı yenileme', 'Sigorta panosu ve kaçak akım rölesi', 'Priz, anahtar, avize ve spot montajı', 'LED ve gizli ışık uygulamaları', 'Topraklama kontrolü', 'Arıza tespiti ve onarım'],
        process: ['Keşif', 'Proje ve fiyat', 'Kablolama', 'Pano ve test', 'Teslim'],
        faqs: [
            { q: 'Eski evde elektrik tesisatı yenilenmeli mi?', a: 'Alüminyum kablo, yetersiz hat veya sık atan sigorta varsa yenilenmesi güvenlik için önerilir.' },
            { q: 'Kaçak akım rölesi şart mı?', a: 'Can güvenliği için kesinlikle önerilir; tadilatta panoyu buna uygun düzenliyoruz.' },
            { q: 'Tadilat sırasında elektrik de yenilenebilir mi?', a: 'Evet, kırım ve alçı öncesi elektrik hatlarını yenilemek en az maliyetli ve temiz yöntemdir.' },
        ],
        related: ['alci-siva', 'boya-badana', 'su-tesisati'],
    },
    {
        id: 'pimapen',
        slug: 'gaziosmanpasa-pimapen-pvc-pencere',
        h1: 'Gaziosmanpaşa Pimapen / PVC Pencere Sistemleri',
        metaTitle: 'Gaziosmanpaşa Pimapen & PVC Pencere Montajı | OZCA Dekorasyon',
        metaDescription: 'Gaziosmanpaşa pimapen, PVC pencere ve cam balkon montajı, ısı-ses yalıtımlı pencere. Ücretsiz ölçü: 0537 218 4638.',
        keyword: 'gaziosmanpaşa pimapen',
        intro: 'Isı ve ses yalıtımı sağlayan PVC pencere (pimapen) sistemlerinin ölçü, imalat ve montajını Gaziosmanpaşa\'da yapıyoruz. Pencere tamiri, cam değişimi ve cam balkon uygulamaları da hizmetlerimiz arasındadır.',
        includes: ['PVC pencere ve kapı montajı', 'Isıcamlı cam seçenekleri', 'Cam balkon uygulaması', 'Sineklik ve panjur', 'Pencere tamiri ve fitil yenileme'],
        process: ['Ücretsiz ölçü', 'Model ve cam seçimi', 'İmalat', 'Montaj'],
        faqs: [
            { q: 'Pimapen ısı kaybını azaltır mı?', a: 'Evet, çift cam ve kaliteli profil ısı ve ses yalıtımı sağlayarak faturaları düşürmeye yardımcı olur.' },
            { q: 'Montaj kaç günde olur?', a: 'Ölçüden imalata genellikle 7-15 gün; montaj ise daire başı bir gün içinde tamamlanır.' },
        ],
        related: ['cati-tamirat', 'demir-kaynak', 'boya-badana'],
    },
    {
        id: 'demir-kaynak',
        slug: 'gaziosmanpasa-demir-kaynak-montaj',
        h1: 'Gaziosmanpaşa Demir Kaynak ve Montaj',
        metaTitle: 'Gaziosmanpaşa Demir Kaynak & Çelik Montaj | OZCA Dekorasyon',
        metaDescription: 'Gaziosmanpaşa demir kaynak, korkuluk, kapı, merdiven ve çelik konstrüksiyon montajı. Ölçüye özel imalat: 0537 218 4638.',
        keyword: 'gaziosmanpaşa demir kaynak',
        intro: 'Balkon korkuluğu, bahçe kapısı, merdiven ve çelik konstrüksiyon gibi demir işlerini ölçüye özel imal ediyor, boyayıp monte ediyoruz.',
        includes: ['Korkuluk ve merdiven', 'Bahçe ve garaj kapısı', 'Çelik kapı onarımı', 'Çelik konstrüksiyon ve çatı iskeleti', 'Boya ve paslanmaz kaplama'],
        process: ['Ölçü', 'Fiyat', 'İmalat', 'Boya ve montaj'],
        faqs: [
            { q: 'Demir işlerinde boya yapılıyor mu?', a: 'Evet, pas önleyici astar ve son kat boya ile teslim ediyoruz.' },
            { q: 'Ölçü için ücret alıyor musunuz?', a: 'Gaziosmanpaşa içinde keşif ve ölçü ücretsizdir.' },
        ],
        related: ['pimapen', 'cati-tamirat', 'kapi-sistemleri'],
    },
];

export const getServiceBySlug = (slug: string) => serviceContent.find((s) => s.slug === slug);
export const getServiceById = (id: string) => serviceContent.find((s) => s.id === id);

// Anasayfa ve /sss için genel SSS (GEO: yapay zeka alıntı için net, kısa, bilgi dolu cevaplar)
export const generalFaqs = [
    { q: 'OZCA Dekorasyon nerede hizmet veriyor?', a: 'OZCA Dekorasyon, İstanbul Gaziosmanpaşa merkezli çalışır ve Gaziosmanpaşa\'nın tüm mahallelerinin yanı sıra Sultangazi, Eyüpsultan, Bayrampaşa, Esenler, Kağıthane ve çevre ilçelerde tadilat, tesisat ve dekorasyon hizmeti verir.' },
    { q: 'Gaziosmanpaşa\'da hangi tadilat işlerini yapıyorsunuz?', a: 'Boya badana, alçı-sıva, duvar kırma-örme, banyo ve mutfak tadilatı, fayans, duşakabin, kompak laminat, laminat parke, mutfak dolabı ve marangoz, su ve elektrik tesisatı, çatı tamiri, kapı montajı, pimapen ve demir kaynak işlerini tek ekip olarak yapıyoruz.' },
    { q: 'Keşif ücretli mi?', a: 'Gaziosmanpaşa ve çevresinde keşif ücretsizdir. Keşif sonrası kalem kalem, yazılı ve net bir teklif veririz.' },
    { q: 'Yeni evlenenler için özel bir paket var mı?', a: 'Evet. Yeni evlenen çiftler için boya badana, parke, mutfak dolabı, kapı, elektrik ve tesisat işlerini tek pakette, bütçeye göre planlıyoruz. Detaylar için /yeni-evlenenlere-ev-tadilati sayfasına bakabilirsiniz.' },
    { q: 'Tadilat fiyatları nasıl belirleniyor?', a: 'Fiyat; m², yapılacak iş kalemleri, seçilen malzeme kalitesi ve dairenin mevcut durumuna göre belirlenir. Internet üzerinden sabit bir fiyat vermek yanıltıcı olur; ücretsiz keşifle net fiyat sunarız.' },
    { q: 'Hafta sonu ve acil hizmet veriyor musunuz?', a: 'Acil su kaçağı ve elektrik arızalarında mümkün olan en kısa sürede ulaşmaya çalışırız. Randevu için 0537 218 4638 numarasını arayabilir veya WhatsApp\'tan yazabilirsiniz.' },
    { q: 'İşi anahtar teslim yapıyor musunuz?', a: 'Evet. Kırımdan boyaya, tesisattan montaja tüm süreci tek ekip olarak yönetip temiz bir şekilde teslim ediyoruz.' },
];

export const couplesFaqs = [
    { q: 'Yeni evlenenler için ev yenileme nereden başlanmalı?', a: 'Önce zemin ve duvarlar ile elektrik-su tesisatı kontrol edilir; ardından kırım, tesisat, alçı, boya, parke, kapı ve son olarak dolap-montaj işleri sıralanır. Sıra yanlışsa maliyet artar.' },
    { q: 'Eşyalar gelmeden önce hangi işler bitmeli?', a: 'Tüm kırım, tesisat, alçı, boya, parke, mutfak dolabı ve kapı işleri eşya gelmeden tamamlanmalıdır. Böylece temiz ve zarar görmeyen eşyalarla taşınırsınız.' },
    { q: 'Kiralık evde de tadilat yapıyor musunuz?', a: 'Evet, ev sahibi izniyle boya, parke ve küçük onarımlar yapıyoruz.' },
    { q: 'Bütçeme göre ne yapabilirsiniz?', a: 'Bütçeniz ne olursa olsun öncelik sıralaması çıkarıp en çok fark yaratan işlerden başlıyoruz. Örneğin dolap kapağı yenileme, boya ve parke ile ev komple değişebilir.' },
];
