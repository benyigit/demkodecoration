// İstanbul Avrupa Yakası 20 ilçe için özgün yerel SEO & GEO verisi.
// Her ilçe kendi bina tipolojisine, mahallelerine ve talep profiline göre özelleştirilmiştir.

export type DistrictData = {
    slug: string;
    name: string;
    shortName: string;
    metaTitle: string;
    metaDescription: string;
    neighborhoods: string[];
    buildingProfile: string;
    topNeeds: string[];
    responseNote: string;
    faqs: { q: string; a: string }[];
};

export const districts: DistrictData[] = [
    {
        slug: 'gaziosmanpasa-tadilat-tesisat',
        name: 'Gaziosmanpaşa',
        shortName: 'Gaziosmanpaşa',
        metaTitle: 'Gaziosmanpaşa Tadilat, Tesisat, Boya & Nalbur | OZC (OZCA) Dekorasyon',
        metaDescription: 'Gaziosmanpaşa merkezli tadilat, boya badana, su tesisatı, elektrik, parke, mutfak dolabı, banyo yenileme ve nalbur. Ücretsiz keşif: 0537 218 4638.',
        neighborhoods: ['Merkez', 'Karadeniz', 'Karayolları', 'Küçükköy', 'Yenidoğan', 'Yıldıztabya', 'Sarıgöl', 'Bağlarbaşı', 'Şemsipaşa', 'Pazariçi', 'Mevlana', 'Fevzi Çakmak', 'Hürriyet', 'Kazım Karabekir', 'Karlıtepe', 'Yeni Mahalle', 'Barbaros Hayrettin Paşa'],
        buildingProfile: 'Merkezimiz Gaziosmanpaşa\'da olduğu için hem kentsel dönüşümle yenilenen sitelerde hem de 20-35 yıllık apartman dairelerinde en hızlı keşif ve servis avantajına sahibiz.',
        topNeeds: ['Komple banyo ve mutfak yenileme (su yalıtımı + fayans)', 'Eski galvaniz boruların PPRC temiz su tesisatına dönüşümü', 'Yeni evlenenlere 2+1 / 3+1 boya, parke ve kapı paketleri', 'Ölçüye özel mutfak dolabı, vestiyer ve nalbur malzeme tedariği'],
        responseNote: 'Gaziosmanpaşa içine aynı gün ücretsiz keşif ve acil tesisat/elektrik müdahalesi.',
        faqs: [
            { q: 'Gaziosmanpaşa\'da ücretsiz keşif yapıyor musunuz?', a: 'Evet, merkezimiz Baharlı Yol Sk. (34240) olduğu için Gaziosmanpaşa\'nın tüm mahallelerine ücretsiz keşif yapıyoruz.' },
            { q: 'Küçük tamirat işleri için de geliyor musunuz?', a: 'Evet, musluk değişimi, priz tamiri, silikon yenileme ve kapı ayarı gibi işlerde de aynı gün destek veriyoruz.' },
        ],
    },
    {
        slug: 'bayrampasa-tadilat-tesisat',
        name: 'Bayrampaşa',
        shortName: 'Bayrampaşa',
        metaTitle: 'Bayrampaşa Tadilat, Boya Badana & Su Tesisatçısı | OZC Dekorasyon',
        metaDescription: 'Bayrampaşa ev tadilatı, boya badana, su tesisatı, elektrik, banyo yenileme, parke ve mutfak dolabı. Gaziosmanpaşa\'ya komşu hızlı ekip: 0537 218 4638.',
        neighborhoods: ['Yıldırım', 'Kartaltepe', 'Kocatepe', 'Muratpaşa', 'Altıntepsi', 'İsmetpaşa', 'Orta Mahalle', 'Vatan', 'Yenidoğan', 'Terazidere', 'Cevatpaşa'],
        buildingProfile: 'Bayrampaşa\'daki aile apartmanlarında ve yenilenen dairelerde özellikle banyo-mutfak tesisat yenileme, fayans, boya badana ve laminat parke işleri yoğun talep görür.',
        topNeeds: ['Banyo su kaçağı onarımı ve komple fayans yenileme', 'Taşınma öncesi 2+1 / 3+1 boya badana ve parke', 'Eski elektrik sigorta panosu ve kaçak akım rölesi yenileme', 'Ölçüye özel mutfak dolabı ve Amerikan/lake kapı montajı'],
        responseNote: 'Bayrampaşa merkezimize 10 dakika mesafede; aynı gün keşif randevusu veriyoruz.',
        faqs: [
            { q: 'Bayrampaşa\'ya keşif ücreti alıyor musunuz?', a: 'Hayır, Bayrampaşa\'nın tüm mahallelerinde keşif ve fiyatlandırma ücretsizdir.' },
        ],
    },
    {
        slug: 'eyupsultan-tadilat-tesisat',
        name: 'Eyüpsultan',
        shortName: 'Eyüpsultan',
        metaTitle: 'Eyüpsultan Tadilat, Boya Badana, Tesisat & Dekorasyon | OZC Dekorasyon',
        metaDescription: 'Eyüpsultan, Alibeyköy, Göktürk, Rami, Yeşilpınar tadilat, boya badana, su tesisatı, elektrik, parke ve mutfak dolabı ustası. Ücretsiz keşif: 0537 218 4638.',
        neighborhoods: ['Merkez', 'Alibeyköy', 'Yeşilpınar', 'Çırçır', 'Akşemsettin', 'Karadolap', 'Rami', 'Topçular', 'Güzeltepe', 'Göktürk', 'Kemerburgaz', 'Esentepe', 'Sakarya'],
        buildingProfile: 'Alibeyköy ve Rami\'deki yerleşik apartmanlardan Göktürk ve Kemerburgaz\'daki modern sitelere kadar Eyüpsultan\'da her bütçeye ve tarza uygun dekorasyon ve tadilat yapıyoruz.',
        topNeeds: ['Alibeyköy ve Yeşilpınar\'da daire boya badana ve alçı sıva', 'Göktürk & Kemerburgaz\'da modern banyo, mutfak dolabı ve parke', 'Çatı akıtma onarımı, teras su yalıtımı ve pimapen değişimi', 'Temiz-pis su tesisatı yenileme ve acil elektrik arıza servisi'],
        responseNote: 'Eyüpsultan ve Alibeyköy hattına aynı gün ücretsiz keşif.',
        faqs: [
            { q: 'Göktürk ve Alibeyköy\'e hizmet veriyor musunuz?', a: 'Evet, Eyüpsultan\'ın tüm mahallelerinde komple tadilat, boya, tesisat ve marangoz hizmeti veriyoruz.' },
        ],
    },
    {
        slug: 'sultangazi-tadilat-tesisat',
        name: 'Sultangazi',
        shortName: 'Sultangazi',
        metaTitle: 'Sultangazi Tadilat, Boya Badana, Su Tesisatı & Parke | OZC Dekorasyon',
        metaDescription: 'Sultangazi komple ev tadilatı, boya badana, su tesisatı, elektrikçi, banyo yenileme, parke ve mutfak dolabı. Ücretsiz keşif: 0537 218 4638.',
        neighborhoods: ['50. Yıl', '75. Yıl', 'Cebeci', 'Esentepe', 'Gazi', 'Habibler', 'İsmetpaşa', 'Malkoçoğlu', 'Sultançiftliği', 'Uğur Mumcu', 'Yayla', 'Yunus Emre', 'Zübeyde Hanım'],
        buildingProfile: 'Sultangazi\'de geniş aile daireleri ve yeni evlenen çiftlerin daireleri için ekonomik, sağlam ve anahtar teslim yenileme paketleri sunuyoruz.',
        topNeeds: ['Yeni evlenenlere boya + parke + kapı + mutfak dolabı paketi', 'Banyo ve tuvalet komple kırım, yalıtım ve seramik', 'Alçıpan asma tavan, gizli LED ışık ve saten alçı', 'Temiz su tesisatı, batarya, duşakabin ve pimapen montajı'],
        responseNote: 'Sultangazi komşu ilçemizdir; aynı gün keşif ve hızlı teslim.',
        faqs: [
            { q: 'Sultangazi\'de malzeme dahil tadilat yapıyor musunuz?', a: 'Evet, isterseniz tüm nalbur ve yapı malzemelerini biz temin edip tek fiyatla anahtar teslim çalışıyoruz.' },
        ],
    },
    {
        slug: 'sariyer-tadilat-tesisat',
        name: 'Sarıyer',
        shortName: 'Sarıyer',
        metaTitle: 'Sarıyer Tadilat, Villa & Daire Yenileme, Boya, Tesisat | OZC Dekorasyon',
        metaDescription: 'Sarıyer, Maslak, Zekeriyaköy, İstinye, Tarabya ev ve villa tadilatı, boya badana, çatı yalıtımı, banyo yenileme, parke ve marangoz. 0537 218 4638.',
        neighborhoods: ['Merkez', 'İstinye', 'Tarabya', 'Yeniköy', 'Maslak', 'Ayazağa', 'Zekeriyaköy', 'Uskumruköy', 'Bahçeköy', 'Reşitpaşa', 'Büyükdere', 'Emirgan'],
        buildingProfile: 'Sarıyer\'in nemli Boğaz iklimine uygun rutubet önleyici boya, çatı ve teras su yalıtımı, lake mutfak dolabı, özel marangoz ve yüksek standartlı banyo yenileme çözümleri sunuyoruz.',
        topNeeds: ['Nem ve rutubete dayanıklı dış/iç cephe boya ve yalıtım', 'Villa ve dubleks çatı tamiri, teras membran yalıtımı', 'Özel ölçü lake mutfak dolabı, vestiyer ve iç kapılar', 'Komple banyo yenileme, su ve elektrik tesisatı güncelleme'],
        responseNote: 'Sarıyer ve Maslak-Ayazağa bölgesine randevulu ücretsiz keşif.',
        faqs: [
            { q: 'Sarıyer\'de dubleks ve villa tadilatı yapıyor musunuz?', a: 'Evet, çatı yalıtımından komple iç dekorasyona kadar anahtar teslim villa ve daire yenilemesi yapıyoruz.' },
        ],
    },
    {
        slug: 'sisli-tadilat-tesisat',
        name: 'Şişli',
        shortName: 'Şişli',
        metaTitle: 'Şişli Tadilat, Boya Badana, Ofis & Daire Yenileme | OZC Dekorasyon',
        metaDescription: 'Şişli, Mecidiyeköy, Nişantaşı, Kurtuluş, Bomonti daire ve ofis tadilatı, boya badana, su tesisatı, elektrik, parke ve mutfak dolabı. 0537 218 4638.',
        neighborhoods: ['Mecidiyeköy', 'Fulya', 'Nişantaşı', 'Teşvikiye', 'Kurtuluş', 'Feriköy', 'Bomonti', 'Osmanbey', 'Halaskargazi', 'Gülbahar', 'Kuştepe', 'Esentepe'],
        buildingProfile: 'Şişli\'deki yüksek tavanlı eski apartman daireleri ile Mecidiyeköy-Bomonti hattındaki ofis ve rezidanslarda hızlı, sessiz, apartman kurallarına tam uyumlu yenileme yapıyoruz.',
        topNeeds: ['Kiralama / satış öncesi hızlı daire boya badana ve parke', 'Eski binalarda komple su ve elektrik tesisatı yenileme', 'Ofis bölme duvar, alçıpan tavan, LED aydınlatma ve boya', 'Küçük banyo-mutfakları ferahlatan modern seramik ve dolap'],
        responseNote: 'Şişli ve Mecidiyeköy hattına hızlı randevulu keşif.',
        faqs: [
            { q: 'Şişli\'de ofis ve dükkan tadilatı yapıyor musunuz?', a: 'Evet, konutların yanı sıra ofis, klinik ve mağaza yenileme işlerini de zamanında teslim ediyoruz.' },
        ],
    },
    {
        slug: 'fatih-tadilat-tesisat',
        name: 'Fatih',
        shortName: 'Fatih',
        metaTitle: 'Fatih Tadilat, Su Tesisatçısı, Boya Badana & Dekorasyon | OZC Dekorasyon',
        metaDescription: 'Fatih, Aksaray, Fındıkzade, Çapa, Karagümrük, Balat, Kocamustafapaşa ev tadilatı, tesisat yenileme, boya badana, banyo ve parke. 0537 218 4638.',
        neighborhoods: ['Aksaray', 'Fındıkzade', 'Çapa', 'Şehremini', 'Kocamustafapaşa', 'Karagümrük', 'Balat', 'Fener', 'Haseki', 'Cerrahpaşa', 'Topkapı', 'Yedikule'],
        buildingProfile: 'Fatih\'teki köklü apartmanlarda en kritik ihtiyaç yıpranmış su ve elektrik tesisatlarının güvenli şekilde yenilenmesi, rutubet onarımı ve modern banyo-mutfak dönüşümüdür.',
        topNeeds: ['Eski binalarda komple temiz-pis su ve elektrik tesisatı yenileme', 'Rutubetli duvar onarımı, saten alçı ve silikonlu boya', 'Banyo su yalıtımı, fayans döşeme ve duşakabin montajı', 'Pimapen pencere değişimi ve laminat parke döşeme'],
        responseNote: 'Fatih\'in tüm mahallelerine Gaziosmanpaşa\'dan 15-20 dakikada ücretsiz keşif.',
        faqs: [
            { q: 'Fatih\'te eski bina tesisatını komple yeniliyor musunuz?', a: 'Evet, paslı galvaniz boruları PPRC borularla, eski kabloları yeni sigorta panosuyla güvenli hale getiriyoruz.' },
        ],
    },
    {
        slug: 'besiktas-tadilat-tesisat',
        name: 'Beşiktaş',
        shortName: 'Beşiktaş',
        metaTitle: 'Beşiktaş Tadilat, Daire Yenileme, Boya, Parke & Tesisat | OZC Dekorasyon',
        metaDescription: 'Beşiktaş, Etiler, Levent, Ortaköy, Gayrettepe, Bebek komple daire tadilatı, boya badana, banyo yenileme, mutfak dolabı ve tesisat. 0537 218 4638.',
        neighborhoods: ['Merkez', 'Ortaköy', 'Levent', 'Etiler', 'Gayrettepe', 'Balmumcu', 'Akatlar', 'Ulus', 'Bebek', 'Arnavutköy', 'Dikilitaş', 'Abbasağa'],
        buildingProfile: 'Beşiktaş\'ta estetik beklentisi yüksek daire ve ofislerde pürüzsüz saten alçı, lake kapı ve mutfak dolapları, modern seramik banyo ve temiz anahtar teslim işçilik sunuyoruz.',
        topNeeds: ['Mimari kalitede saten alçı, duvar kağıdı/boya ve gizli LED', 'Özel ölçü lake mutfak dolabı, kuvars tezgah ve vestiyer', 'Büyük ebat seramik banyo yenileme ve çerçevesiz duşakabin', 'Komple elektrik, su tesisatı ve laminat/ahşap zemin yenileme'],
        responseNote: 'Beşiktaş, Levent ve Etiler bölgesine randevulu ücretsiz keşif.',
        faqs: [
            { q: 'Beşiktaş\'ta eşyalı dairede boya ve tadilat yapıyor musunuz?', a: 'Evet, tüm eşyaları koruyucu örtülerle sarıp temiz ve düzenli şekilde çalışıyoruz.' },
        ],
    },
    {
        slug: 'taksim-beyoglu-tadilat-tesisat',
        name: 'Taksim & Beyoğlu',
        shortName: 'Taksim / Beyoğlu',
        metaTitle: 'Taksim & Beyoğlu Tadilat, Boya Badana, Tesisat & Dekorasyon | OZC',
        metaDescription: 'Taksim, Beyoğlu, Cihangir, Karaköy, Galata, Kasımpaşa daire, apart, kafe ve ofis tadilatı, boya badana, tesisat ve elektrik ustası. 0537 218 4638.',
        neighborhoods: ['Taksim', 'Cihangir', 'Galata', 'Karaköy', 'Gümüşsuyu', 'Kasımpaşa', 'Sütlüce', 'Halıcıoğlu', 'Hasköy', 'Piyalepaşa', 'Tarlabaşı', 'Çukurcuma'],
        buildingProfile: 'Taksim, Cihangir, Galata ve Kasımpaşa\'daki hem yüksek tavanlı eski dairelerde hem de ticari mekanlarda (butik ofis, apart, daire) hızlı ve temiz tadilat çözümleri üretiyoruz.',
        topNeeds: ['Eski dairelerde su kaçağı, tesisat ve elektrik yenileme', 'Yüksek tavan boya badana, alçı tamiratı ve parke', 'Kiralama öncesi hızlı anahtar teslim stüdyo / 1+1 yenileme', 'Banyo fayans, duşakabin, mutfak dolabı ve kapı yenileme'],
        responseNote: 'Taksim, Beyoğlu ve Kasımpaşa\'ya hızlı keşif ve uygulama.',
        faqs: [
            { q: 'Taksim ve Cihangir\'de 1+1 daire yenilemesi kaç gün sürer?', a: 'Boya, parke ve küçük tamiratlar 3-5 gün; banyo-mutfak dahil komple yenileme 2-3 hafta içinde biter.' },
        ],
    },
    {
        slug: 'arnavutkoy-tadilat-tesisat',
        name: 'Arnavutköy',
        shortName: 'Arnavutköy',
        metaTitle: 'Arnavutköy Tadilat, Boya Badana, Çatı, Tesisat & Parke | OZC Dekorasyon',
        metaDescription: 'Arnavutköy, Hadımköy, Taşoluk, Bolluca, Haraççı ev ve müstakil yapı tadilatı, çatı tamiri, boya badana, tesisat ve parke. 0537 218 4638.',
        neighborhoods: ['Merkez', 'Taşoluk', 'Bolluca', 'Hadımköy', 'Haraççı', 'Boğazköy', 'İslambey', 'Anadolu', 'Mustafa Kemal Paşa', 'Karlıbayır', 'Ömerli'],
        buildingProfile: 'Arnavutköy\'deki yeni daireler, müstakil evler ve dubleks yapılarda çatı yalıtımı, dış cephe, komple iç dekorasyon, mutfak dolabı ve bahçe/demir kaynak işleri yoğun talep görür.',
        topNeeds: ['Müstakil ev ve dubleks çatı tamiri, oluk ve su yalıtımı', 'Yeni teslim dairelere mutfak dolabı, vestiyer, parke ve boya', 'Pimapen pencere, cam balkon ve demir korkuluk/kapı işleri', 'Su ve elektrik tesisatı kurulumu ile banyo yenileme'],
        responseNote: 'Arnavutköy, Taşoluk ve Hadımköy hattına randevulu ücretsiz keşif.',
        faqs: [
            { q: 'Arnavutköy\'de müstakil ev çatı ve dış cephe işi yapıyor musunuz?', a: 'Evet, çatı aktarma, yalıtım, dış cephe boya ve demir kaynak dahil komple hizmet veriyoruz.' },
        ],
    },
    {
        slug: 'esenler-tadilat-tesisat',
        name: 'Esenler',
        shortName: 'Esenler',
        metaTitle: 'Esenler Tadilat, Boya Badana, Su Tesisatı & Banyo Yenileme | OZC',
        metaDescription: 'Esenler komple ev tadilatı, boya badana, su tesisatçısı, elektrikçi, laminat parke, mutfak dolabı ve fayans ustası. Ücretsiz keşif: 0537 218 4638.',
        neighborhoods: ['Atışalanı', 'Birlik', 'Davutpaşa', 'Fatih', 'Fevzi Çakmak', 'Havaalanı', 'Kazım Karabekir', 'Kemer', 'Menderes', 'Mimar Sinan', 'Namık Kemal', 'Nine Hatun', 'Oruçreis', 'Tuna', 'Turgutreis'],
        buildingProfile: 'Gaziosmanpaşa\'ya komşu Esenler\'de 2+1 ve 3+1 aile dairelerinde bütçe dostu, sağlam malzemeli ve hızlı teslim edilen komple tadilat işleri yapıyoruz.',
        topNeeds: ['Yeni evlenenlere özel ekonomik komple ev yenileme', 'Banyo ve mutfak fayans, su yalıtımı ve duşakabin', 'Temiz-pis su tesisatı ve elektrik panosu yenileme', 'Boya badana, alçı sıva, laminat parke ve iç kapılar'],
        responseNote: 'Esenler merkezimize çok yakın; aynı gün ücretsiz keşif.',
        faqs: [
            { q: 'Esenler\'de sadece boya badana veya sadece tesisat için geliyor musunuz?', a: 'Evet, tek kalem işler için de komple tadilat için de hizmet veriyoruz.' },
        ],
    },
    {
        slug: 'esenyurt-tadilat-tesisat',
        name: 'Esenyurt',
        shortName: 'Esenyurt',
        metaTitle: 'Esenyurt Tadilat, Boya Badana, Parke, Tesisat & Mutfak | OZC Dekorasyon',
        metaDescription: 'Esenyurt site ve daire tadilatı, boya badana, laminat parke, mutfak dolabı, banyo yenileme, su ve elektrik tesisatı. Ücretsiz keşif: 0537 218 4638.',
        neighborhoods: ['Cumhuriyet', 'Güzelyurt', 'Pınar', 'Mehterçeşme', 'Yeşilkent', 'Saadetdere', 'Turgut Özal', 'Zafer', 'İnönü', 'Akçaburgaz', 'Kıraç', 'Esenkent', 'Bahçeşehir Yolu'],
        buildingProfile: 'Esenyurt\'taki site ve rezidans dairelerinde taşınma öncesi hızlı boya, parke, mutfak dolabı yenileme, duşakabin ve su/elektrik tesisat onarımları en çok talep gören işlerdir.',
        topNeeds: ['Kiracı çıkışı / taşınma öncesi hızlı boya badana ve parke', 'Site dairelerinde duşakabin, batarya, klozet ve silikon yenileme', 'Ölçüye özel mutfak dolabı, kapak değişimi ve vestiyer', 'Asma tavan, gizli LED ve komple banyo yenileme'],
        responseNote: 'Esenyurt ve Esenkent bölgesine randevulu keşif ve hızlı ekip.',
        faqs: [
            { q: 'Esenyurt\'ta site yönetimi kurallarına uygun çalışıyor musunuz?', a: 'Evet, çalışma saatlerine, asansör koruma ve temizlik kurallarına eksiksiz uyuyoruz.' },
        ],
    },
    {
        slug: 'basaksehir-tadilat-tesisat',
        name: 'Başakşehir',
        shortName: 'Başakşehir',
        metaTitle: 'Başakşehir Tadilat, Dekorasyon, Boya, Parke & Mutfak Dolabı | OZC',
        metaDescription: 'Başakşehir, Kayaşehir, Bahçeşehir, İkitelli modern daire tadilatı, boya badana, parke, mutfak dolabı, vestiyer, banyo ve elektrik. 0537 218 4638.',
        neighborhoods: ['Başak', 'Başakşehir 1-5. Etap', 'Kayaşehir', 'Bahçeşehir 1-2. Kısım', 'Altınşehir', 'Güvercintepe', 'İkitelli', 'Şahintepe', 'Ziya Gökalp'],
        buildingProfile: 'Başakşehir, Kayaşehir ve Bahçeşehir\'deki modern site dairelerinde lake mutfak dolabı, çıtalı vestiyer, duvar çıtalama, gizli LED tavan, büyük ebat seramik banyo ve derzli parke uygulamaları öne çıkar.',
        topNeeds: ['Özel ölçü vestiyer, portmanto, gardırop ve mutfak dolabı', 'Gizli LED asma tavan, spot aydınlatma ve saten boya', 'Derzli 10mm laminat parke ve lake süpürgelik', 'Banyo yenileme, cam duşakabin ve pimapen/cam balkon'],
        responseNote: 'Başakşehir, Kayaşehir ve Bahçeşehir\'e randevulu ücretsiz keşif.',
        faqs: [
            { q: 'Kayaşehir ve Bahçeşehir\'e ücretsiz keşfe geliyor musunuz?', a: 'Evet, Başakşehir\'in tüm etapları, Kayaşehir ve Bahçeşehir için ücretsiz keşif yapıyoruz.' },
        ],
    },
    {
        slug: 'beylikduzu-tadilat-tesisat',
        name: 'Beylikdüzü',
        shortName: 'Beylikdüzü',
        metaTitle: 'Beylikdüzü Tadilat, Boya Badana, Banyo, Mutfak & Parke | OZC Dekorasyon',
        metaDescription: 'Beylikdüzü, Adnan Kahveci, Barış, Büyükşehir, Yakuplu, Kavaklı daire tadilatı, boya badana, mutfak dolabı, banyo yenileme ve tesisat. 0537 218 4638.',
        neighborhoods: ['Adnan Kahveci', 'Barış', 'Büyükşehir', 'Cumhuriyet', 'Dereağzı', 'Gürpınar', 'Kavaklı', 'Marmara', 'Sahil', 'Yakuplu'],
        buildingProfile: 'Beylikdüzü\'ndeki geniş metrekareli daire ve dublekslerde komple anahtar teslim yenileme, teras yalıtımı, modern mutfak dolabı ve hızlı boya-parke işleri sunuyoruz.',
        topNeeds: ['Geniş 3+1 / 4+1 ve dubleks daire boya badana ve parke', 'Teras ve çatı su yalıtımı, pimapen fitil/cam yenileme', 'Modern banyo yenileme, büyük ebat seramik ve duşakabin', 'Ankastre uyumlu mutfak dolabı ve lake iç kapılar'],
        responseNote: 'Beylikdüzü tüm mahallelerine randevulu ücretsiz keşif.',
        faqs: [
            { q: 'Beylikdüzü\'nde komple daire tadilatı yapıyor musunuz?', a: 'Evet, kırımdan boyaya tüm ekipleri tek planda getirip anahtar teslim bitiriyoruz.' },
        ],
    },
    {
        slug: 'silivri-tadilat-tesisat',
        name: 'Silivri',
        shortName: 'Silivri',
        metaTitle: 'Silivri Tadilat, Yazlık & Villa Yenileme, Çatı, Boya & Tesisat | OZC',
        metaDescription: 'Silivri, Selimpaşa, Gümüşyaka, Kumburgaz ev, yazlık ve villa tadilatı, çatı tamiri, dış cephe boya, banyo yenileme ve tesisat. 0537 218 4638.',
        neighborhoods: ['Merkez', 'Selimpaşa', 'Gümüşyaka', 'Ortaköy', 'Kavaklı', 'Mimar Sinan', 'Piri Mehmet Paşa', 'Yeni Mahalle', 'Alibey', 'Çanta'],
        buildingProfile: 'Silivri\'deki müstakil evler, yazlıklar ve site dairelerinde sezona hazırlık boya badana, çatı tamiri, su yalıtımı, banyo-mutfak yenileme ve demir kaynak/korkuluk işleri yapıyoruz.',
        topNeeds: ['Yazlık ve villa iç-dış cephe boya ve rutubet onarımı', 'Çatı kiremit aktarma, oluk tamiri ve teras su yalıtımı', 'Komple banyo, mutfak dolabı ve su/elektrik tesisatı', 'Pimapen pencere, sineklik, bahçe kapısı ve demir kaynak'],
        responseNote: 'Silivri ve Selimpaşa bölgesinde planlı komple tadilat ve keşif hizmeti.',
        faqs: [
            { q: 'Silivri\'de yazlık evimi sezon öncesi komple yenileyebilir misiniz?', a: 'Evet, keşif sonrası tarih belirleyip sezon açılmadan anahtar teslim bitiriyoruz.' },
        ],
    },
    {
        slug: 'zeytinburnu-tadilat-tesisat',
        name: 'Zeytinburnu',
        shortName: 'Zeytinburnu',
        metaTitle: 'Zeytinburnu Tadilat, Boya Badana, Su Tesisatı & Dekorasyon | OZC',
        metaDescription: 'Zeytinburnu ev ve işyeri tadilatı, boya badana, su tesisatı, elektrikçi, banyo yenileme, parke ve mutfak dolabı. Ücretsiz keşif: 0537 218 4638.',
        neighborhoods: ['Beştelsiz', 'Çırpıcı', 'Gökalp', 'Kazlıçeşme', 'Maltepe', 'Merkezefendi', 'Nuripaşa', 'Sümer', 'Telsiz', 'Veliefendi', 'Yenidoğan', 'Yeşiltepe'],
        buildingProfile: 'Zeytinburnu\'ndaki hem eski apartmanlarda hem de yeni sahil/Merkezefendi sitelerinde hızlı tesisat yenileme, boya badana, banyo-mutfak tadilatı ve işyeri dekorasyonu yapıyoruz.',
        topNeeds: ['Eski dairelerde su ve elektrik tesisatı yenileme', 'Banyo fayans, su yalıtımı ve duşakabin montajı', 'Boya badana, saten alçı, parke ve iç kapı yenileme', 'Ofis, atölye ve mağaza tadilat işleri'],
        responseNote: 'Zeytinburnu\'na hızlı ulaşım ve ücretsiz keşif.',
        faqs: [
            { q: 'Zeytinburnu\'nda işyeri ve dükkan tadilatı yapıyor musunuz?', a: 'Evet, dairelerin yanı sıra dükkan, ofis ve atölye tadilatları da yapıyoruz.' },
        ],
    },
    {
        slug: 'gungoren-tadilat-tesisat',
        name: 'Güngören',
        shortName: 'Güngören',
        metaTitle: 'Güngören Tadilat, Boya Badana, Tesisatçı & Parke | OZC Dekorasyon',
        metaDescription: 'Güngören, Merter, Haznedar, Tozkoparan, Güneştepe ev tadilatı, boya badana, su tesisatı, elektrik, banyo ve mutfak dolabı. 0537 218 4638.',
        neighborhoods: ['Merter', 'Haznedar', 'Güneştepe', 'Akıncılar', 'Gençosman', 'Güven', 'Mareşal Çakmak', 'Mehmet Nesih Özmen', 'Merkez', 'Sanayi', 'Tozkoparan'],
        buildingProfile: 'Güngören, Haznedar ve Merter\'deki daire ve tekstil/ofis mekanlarında hızlı, ekonomik ve temiz işçilikle boya, tesisat, parke ve komple tadilat sunuyoruz.',
        topNeeds: ['2+1 / 3+1 daire boya badana, alçı ve laminat parke', 'Banyo ve mutfak komple yenileme + su yalıtımı', 'Acil su kaçağı, tesisat ve elektrik panosu tamiri', 'Merter\'de ofis ve showroom boya, aydınlatma, parke'],
        responseNote: 'Güngören ve Merter hattına aynı gün ücretsiz keşif.',
        faqs: [
            { q: 'Güngören\'de hafta sonu keşif yapıyor musunuz?', a: 'Evet, Cumartesi günleri ve randevuya göre uygun saatlerde ücretsiz keşfe geliyoruz.' },
        ],
    },
    {
        slug: 'bakirkoy-tadilat-tesisat',
        name: 'Bakırköy',
        shortName: 'Bakırköy',
        metaTitle: 'Bakırköy Tadilat, Daire Yenileme, Boya, Banyo & Mutfak | OZC Dekorasyon',
        metaDescription: 'Bakırköy, Ataköy, Florya, Yeşilköy, Bahçelievler sınırında komple ev tadilatı, boya badana, banyo yenileme, mutfak dolabı ve parke. 0537 218 4638.',
        neighborhoods: ['Ataköy', 'Florya', 'Yeşilköy', 'Yeşilyurt', 'Zuhuratbaba', 'Kartaltepe', 'Osmaniye', 'Sakızağacı', 'Cevizlik', 'İncirli', 'Şenlikköy'],
        buildingProfile: 'Bakırköy, Ataköy, Yeşilköy ve Florya\'daki köklü binalarda yüksek işçilik standardıyla komple ev yenileme, lake mutfak dolabı, modern banyo ve sessiz, temiz uygulama sunuyoruz.',
        topNeeds: ['Eski Bakırköy/Ataköy dairelerinde komple tesisat + elektrik yenileme', 'Özel ölçü lake mutfak dolabı, kuvars tezgah ve vestiyer', 'Büyük ebat seramik banyo, su yalıtımı ve cam duşakabin', 'Pürüzsüz saten alçı, ipek mat boya ve derzli parke'],
        responseNote: 'Bakırköy, Ataköy, Yeşilköy ve Florya\'ya randevulu ücretsiz keşif.',
        faqs: [
            { q: 'Ataköy ve Yeşilköy\'de komple ev yenileme yapıyor musunuz?', a: 'Evet, keşif sonrası yazılı teklif ve net teslim takvimiyle anahtar teslim yenileme yapıyoruz.' },
        ],
    },
    {
        slug: 'kagithane-tadilat-tesisat',
        name: 'Kağıthane',
        shortName: 'Kağıthane',
        metaTitle: 'Kağıthane Tadilat, Boya Badana, Tesisatçı & Parke | OZC Dekorasyon',
        metaDescription: 'Kağıthane, Gültepe, Seyrantepe, Çağlayan, Hamidiye ev tadilatı, boya badana, su tesisatı, elektrik, banyo ve mutfak dolabı. 0537 218 4638.',
        neighborhoods: ['Merkez', 'Çağlayan', 'Gültepe', 'Seyrantepe', 'Hamidiye', 'Çeliktepe', 'Talatpaşa', 'Nurtepe', 'Sanayi', 'Ortabayır', 'Yahya Kemal'],
        buildingProfile: 'Kağıthane\'de hem yenilenen rezidans/site dairelerinde hem de mahalle apartmanlarında boya, parke, mutfak dolabı ve tesisat çözümleri sunuyoruz.',
        topNeeds: ['Taşınma öncesi boya badana, alçı ve laminat parke', 'Banyo ve mutfak fayans, tesisat ve duşakabin', 'Yeni evlenenlere uygun anahtar teslim daire paketleri', 'Elektrik tesisatı, spot aydınlatma ve iç kapı montajı'],
        responseNote: 'Kağıthane\'ye Gaziosmanpaşa\'dan hızlı ulaşım ve ücretsiz keşif.',
        faqs: [
            { q: 'Kağıthane\'de ücretsiz keşif yapıyor musunuz?', a: 'Evet, Kağıthane\'nin tüm mahallelerinde keşif ücretsizdir.' },
        ],
    },
    {
        slug: 'bagcilar-tadilat-tesisat',
        name: 'Bağcılar',
        shortName: 'Bağcılar',
        metaTitle: 'Bağcılar Tadilat, Boya Badana, Su Tesisatı & Banyo | OZC Dekorasyon',
        metaDescription: 'Bağcılar, Güneşli, Kirazlı, Mahmutbey, Yenimahalle ev tadilatı, boya badana, su tesisatı, elektrik, parke ve mutfak dolabı. 0537 218 4638.',
        neighborhoods: ['Güneşli', 'Mahmutbey', 'Kirazlı', 'Merkez', 'Göztepe', 'Yenimahalle', 'Yüzyıl', 'Demirkapı', 'Fevzi Çakmak', 'Hürriyet', 'İnönü', 'Kemalpaşa'],
        buildingProfile: 'Bağcılar, Güneşli ve Mahmutbey\'de aile daireleri ve yeni evlenen çiftler için bütçeye uygun, malzemeli veya sadece işçilik tadilat hizmeti veriyoruz.',
        topNeeds: ['Komple banyo ve mutfak yenileme (fayans + tesisat)', 'Yeni evlenenlere boya, parke, kapı ve mutfak dolabı', 'Su kaçağı tamiri, tesisat ve elektrik yenileme', 'Alçıpan tavan, saten alçı ve boya badana'],
        responseNote: 'Bağcılar, Güneşli ve Mahmutbey\'e aynı gün ücretsiz keşif.',
        faqs: [
            { q: 'Bağcılar\'da malzemeli tadilat yapıyor musunuz?', a: 'Evet, tüm nalbur ve yapı malzemelerini dahil edip tek net fiyatla anahtar teslim çalışıyoruz.' },
        ],
    },
];

export const getDistrictBySlug = (slug: string) => districts.find((d) => d.slug === slug);
