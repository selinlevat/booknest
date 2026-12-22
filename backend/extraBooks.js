const EXTRA_BOOKS = [
  // Türk Edebiyatı (5)
  [
    'İnce Memed',
    'Yaşar Kemal',
    'Türk Edebiyatı',
    '9789750807145',
    2, 2, 14,
    'https://covers.openlibrary.org/b/isbn/9789750807145-L.jpg',
    'Toros dağlarında haksızlığa karşı direnen genç bir köylünün destansı yaşam mücadelesi.',
    'SAYFA 1 — ÇUKUROVA’NIN ETEKLERİ\n\nTorosların eteklerinde uzanan dikenli düzlüklerde rüzgâr, her mevsim başka bir hikâye taşır. Bu topraklarda doğan çocuklar, yürümeyi öğrenmeden önce sabrı ve toprağın dilini öğrenir.\n\nKöyün en genç delikanlılarından biri, akşam güneşi dağların ardına çekilirken uzaklara bakıp kendi yolunu çizmenin hayalini kurmaktadır.',
    'SAYFA 2 — DİKENLİ DÜZDE İLK ADIM\n\nBaskı ve yoksulluğun gölgesinde büyüyenler için susmak çoğu zaman tek seçenek gibi görünür. Ancak haksızlığın ağırlığı arttıkça, köyün sessizliği yerini derin bir arayışa bırakır.\n\nBu anlatı, yalnızca bir insanın değil, bütün bir coğrafyanın onur ve özgürlük mücadelesini gözler önüne serer.',
    'KİTAP HAKKINDA\n\nTürk edebiyatının en güçlü doğa ve insan anlatılarından biri olan bu eser, Toros köylerindeki toplumsal yapıyı, adalet arayışını ve insan direncini canlı bir dille işler. Kütüphanemizde 2 kopya olarak bulunmaktadır.'
  ],
  [
    'Saatleri Ayarlama Enstitüsü',
    'Ahmet Hamdi Tanpınar',
    'Türk Edebiyatı',
    '9789759955755',
    2, 2, 19,
    'https://covers.openlibrary.org/b/isbn/9789759955755-L.jpg',
    'Doğu ve Batı arasında sıkışan modernleşme sürecini ince bir mizah ve ironiyle anlatan roman.',
    'SAYFA 1 — ZAMANIN ÖLÇÜSÜ\n\nİnsan hayatında bazı alışkanlıklar vardır ki, zamanla kişinin kendisinden bile daha belirleyici hale gelir. Hayri İrdal’ın çevresindeki herkes, saatlerin doğruluğu üzerinden kendi düzenini kurmaya çalışır.\n\nEski bir duvar saatinin tıkırtıları eşliğinde başlayan bu hikâye, bireyin değişen dünyaya uyum sağlama çabasını aktarır.',
    'SAYFA 2 — KURUMSAL BİR DÜZEN\n\nKüçük bir fikir, doğru insanların elinde büyüyerek beklenmedik bir bürokratik yapıya dönüşebilir. Her odasında farklı bir çarkın döndüğü bu garip kurum, aslında toplumun kendi çelişkilerini yansıtan bir aynadır.',
    'KİTAP HAKKINDA\n\nModernleşme, bürokrasi ve zaman algısı üzerine yazılmış en özgün hiciv romanlarından biridir. Akıcı anlatımıyla okuru hem güldürür hem düşündürür.'
  ],
  [
    'Kürk Mantolu Madonna',
    'Sabahattin Ali',
    'Türk Edebiyatı',
    '9789753638029',
    2, 2, 33,
    'https://covers.openlibrary.org/b/isbn/9789753638029-L.jpg',
    'Berlin’deki bir sanat galerisinde başlayan derin bir sevgi ve yalnızlık hikâyesi.',
    'SAYFA 1 — ESKİ BİR DEFTER\n\nİnsanlar çoğu zaman yanlarında çalışan sessiz kişilerin iç dünyasında ne büyük fırtınalar koptuğunu fark etmezler. Sıradan görünen bir masa çekmecesinden çıkan eski bir defter, yıllarca saklanmış bir geçmişin kapılarını aralar.\n\nSayfalar çevrildikçe, soğuk bir kış gününde başlayan unutulmaz bir tanışma canlanır.',
    'SAYFA 2 — SERGİ SALONU\n\nBir portrenin karşısında geçirilen uzun saatler, zamanın akışını unutturur. İki yalnız ruhun sanat ve sessizlik etrafında kurduğu bağ, kelimelere ihtiyaç duymadan derinleşir.',
    'KİTAP HAKKINDA\n\nYalnızlık, yabancılaşma ve koşulsuz sevgi temalarını sade ama çarpıcı bir üslupla ele alan modern Türk edebiyatının en sevilen eserlerindendir.'
  ],
  [
    'Tutunamayanlar',
    'Oğuz Atay',
    'Türk Edebiyatı',
    '9789754700114',
    2, 2, 27,
    'https://covers.openlibrary.org/b/isbn/9789754700114-L.jpg',
    'Modern kent yaşamında kendini ve dostunun geçmişini arayan bir aydının içsel yolculuğu.',
    'SAYFA 1 — BİR KAYBOLUŞUN İZİNDE\n\nYakın bir dostun ardından kalan notlar, mektuplar ve yarım cümleler, geride kalanı kendi hayatını da sorgulamaya iter. Turgut’un başlattığı bu araştırma, kısa sürede bir dedektiflik öyküsünden çok zihinsel bir kazıya dönüşür.\n\nAlışılmış kalıpların dışına çıktıkça sorular artar, cevaplar ise giderek karmaşıklaşır.',
    'SAYFA 2 — İÇ SESLER\n\nGünlük hayatın sıradan konuşmaları ile insanın kendi içinde kurduğu uzun monologlar arasında derin bir uçurum vardır. Modern birey, bu iki dünya arasında denge kurmaya çalışırken sık sık kendi gölgesiyle tartışır.',
    'KİTAP HAKKINDA\n\nDeneysel anlatım teknikleri, ironisi ve derin karakter çözümlemeleriyle Türk edebiyatında dönüm noktası kabul edilen önemli bir romandır.'
  ],
  [
    'Çalıkuşu',
    'Reşat Nuri Güntekin',
    'Türk Edebiyatı',
    '9789751026569',
    2, 2, 22,
    'https://covers.openlibrary.org/b/isbn/9789751026569-L.jpg',
    'Genç öğretmen Feride’nin Anadolu kasabalarında geçen fedakârlık ve umut dolu günlüğü.',
    'SAYFA 1 — YATILI OKUL GÜNLERİ\n\nNeşesi ve bitmeyen enerjisiyle okulun en hareketli öğrencisi olan Feride, hayatın getireceği zorluklardan habersiz büyür. Bahçedeki ağaçların arasında geçen çocukluk yılları, ileride kaleme alacağı günlüğün en aydınlık sayfalarını oluşturur.\n\nAncak hayat, planlandığı gibi düz bir çizgide ilerlemez.',
    'SAYFA 2 — ANADOLU YOLCULUĞU\n\nİstanbul’daki rahat yaşamı geride bırakıp bilinmeyen bir kasabaya öğretmen olarak gitmek, genç bir kadın için büyük bir cesaret sınavıdır. Her yeni okul, hem öğrenciler hem de Feride için yeni bir başlangıç anlamına gelir.',
    'KİTAP HAKKINDA\n\nCumhuriyet dönemi eğitim mücadelesini, idealizmi ve insan sevgisini sıcak bir günlük üslubuyla aktaran ölümsüz bir klasik.'
  ],

  // Bilim & Popüler Bilim (5)
  [
    'Kozmos',
    'Carl Sagan',
    'Bilim & Doğa',
    '9789752107724',
    2, 2, 28,
    'https://covers.openlibrary.org/b/isbn/9789752107724-L.jpg',
    'Evrenin kökeninden insanlığın yıldızlara uzanan merakına uzanan büyüleyici bilim yolculuğu.',
    'SAYFA 1 — KOZMİK OKYANUSUN KIYISINDA\n\nEvrenin uçsuz bucaksız genişliği karşısında Dünya, karanlık bir salonda parlayan küçücük bir ışık noktası gibidir. İnsanlık tarihi boyunca gökyüzüne bakan her göz, aynı temel soruyu sordu: Biz kimiz ve nereden geldik?\n\nBilim, bu kadim soruları yanıtlamak için merakı rehber edinir.',
    'SAYFA 2 — YILDIZ TOZUNDAN BİLİME\n\nVücudumuzu oluşturan atomların çok büyük bir bölümü, milyarlarca yıl önce ömrünü tamamlayan yıldızların çekirdeğinde şekillendi. Yani bizler, evrenin kendi kendini tanıma çabasının birer parçasıyız.',
    'KİTAP HAKKINDA\n\nAstronomi, fizik ve bilim tarihini herkesin anlayabileceği şiirsel bir dille anlatan, çağımızın en etkili popüler bilim eserlerinden biridir.'
  ],
  [
    'Zamanın Kısa Tarihi',
    'Stephen Hawking',
    'Bilim & Doğa',
    '9786051067582',
    2, 2, 25,
    'https://covers.openlibrary.org/b/isbn/9786051067582-L.jpg',
    'Büyük Patlama, kara delikler ve zamanın doğası üzerine anlaşılır bir fizik rehberi.',
    'SAYFA 1 — EVRENİN RESMİ\n\nEski çağlarda insanlar Dünya’yı düz bir tepsi ya da evrenin tam merkezi olarak hayal ederdi. Teleskoplar ve matematiksel modeller geliştikçe, gökyüzündeki her noktanın düşündüğümüzden çok daha büyük bir sistemin parçası olduğu anlaşıldı.\n\nZaman ve uzay artık birbirinden bağımsız kavramlar değildi.',
    'SAYFA 2 — KARA DELİKLERİN GİZEMİ\n\nKütle çekiminin ışığı bile hapsedecek kadar güçlendiği bölgeler, modern fiziğin en ilgi çekici çalışma alanlarından biridir. Bu olağanüstü yapılar, evrenin başlangıcını ve geleceğini anlamamızı sağlar.',
    'KİTAP HAKKINDA\n\nAğır denklemlere girmeden modern kozmolojinin temel ilkelerini, görelilik kuramını ve kuantum dünyasını meraklı okurlarla buluşturur.'
  ],
  [
    'Türlerin Kökeni',
    'Charles Darwin',
    'Bilim & Doğa',
    '9789751034687',
    2, 2, 16,
    'https://covers.openlibrary.org/b/isbn/9789751034687-L.jpg',
    'Doğal seçilim ve canlı çeşitliliğinin bilimsel temellerini atan doğa tarihi klasiği.',
    'SAYFA 1 — GÖZLEMİN GÜCÜ\n\nUzun bir deniz yolculuğu boyunca farklı kıtalarda ve adalarda toplanan bitki ve hayvan örnekleri, doğadaki çeşitliliğin tesadüf olmadığını gösterdi. Birbirine çok benzeyen türlerin farklı çevre koşullarına göre nasıl özelleştiği dikkat çekiciydi.\n\nDoğada her birey, yaşadığı ortamla uyum içinde kalabilmek için mücadele eder.',
    'SAYFA 2 — UYUM VE DEĞİŞİM\n\nÇevresine daha iyi uyum sağlayan özellikler, kuşaktan kuşağa aktarılarak canlı topluluklarının zaman içinde dönüşmesine yol açar. Bu sade ama güçlü ilke, biyoloji biliminin yönünü kalıcı olarak değiştirmiştir.',
    'KİTAP HAKKINDA\n\nModern biyolojinin temel taşlarından biri olan bu çalışma, doğadaki canlıların birbirleriyle olan bağını sabırlı gözlemlerle açıklar.'
  ],
  [
    'Sapiens',
    'Yuval Noah Harari',
    'Bilim & Doğa',
    '9786054729074',
    2, 2, 31,
    'https://covers.openlibrary.org/b/isbn/9786054729074-L.jpg',
    'İnsan türünün küçük topluluklardan küresel medeniyetlere uzanan kısa tarihi.',
    'SAYFA 1 — BİLİŞSEL DEVRİM\n\nBundan on binlerce yıl önce yeryüzünde insan benzeri birden fazla tür yaşıyordu. Homo sapiens’i diğerlerinden ayıran temel fark, yalnızca alet yapabilmesi değil, soyut hikâyeler kurabilmesi ve büyük gruplar halinde iş birliği yapabilmesiydi.\n\nOrtak inançlar ve kurallar, kalabalık toplumların bir arada yaşamasını sağladı.',
    'SAYFA 2 — TARIMDAN TEKNOLOJİYE\n\nAvcı-toplayıcı yaşamdan yerleşik tarıma geçiş, insanlık tarihinin en köklü dönüşümlerinden biri oldu. Şehirler, yazının icadı, ticaret ağları ve bilim devrimi bu uzun zincirin sonraki halkalarını oluşturdu.',
    'KİTAP HAKKINDA\n\nTarih, antropoloji ve biyolojiyi birleştirerek insanlığın geçmişini ve bugününü farklı bir perspektiften inceleyen popüler bir başvuru kitabıdır.'
  ],
  [
    'Gen',
    'Siddhartha Mukherjee',
    'Bilim & Doğa',
    '9786059129534',
    2, 2, 13,
    'https://covers.openlibrary.org/b/isbn/9786059129534-L.jpg',
    'Kalıtımın şifresini çözen bilim insanlarının hikâyesi ve modern genetiğin geleceği.',
    'SAYFA 1 — KALITIMIN İZİ\n\nAynı ailenin bireyleri arasında nesiller boyu aktarılan fiziksel özellikler ve benzerlikler, yüzyıllar boyunca merak konusu oldu. Bir manastır bahçesinde bezelyelerle yapılan sabırlı deneyler, bu gizemin ilk matematiksel kurallarını ortaya çıkardı.\n\nBöylece modern genetik biliminin ilk sayfası yazıldı.',
    'SAYFA 2 — DNA SARMALI\n\nHücrelerimizin içinde yer alan mikroskobik moleküller, yaşamın tüm yönergelerini şifreli bir alfabe gibi saklar. Bu alfabeyi okumayı öğrenmek, tıp dünyasında yepyeni tedavi yöntemlerinin kapısını araladı.',
    'KİTAP HAKKINDA\n\nBilim tarihini insani öykülerle harmanlayarak genetiğin dünü, bugünü ve etik geleceği üzerine kapsamlı bir bakış sunar.'
  ],

  // Psikoloji & Kişisel Gelişim (5)
  [
    'Atomik Alışkanlıklar',
    'James Clear',
    'Psikoloji',
    '9786052998380',
    2, 2, 35,
    'https://covers.openlibrary.org/b/isbn/9786052998380-L.jpg',
    'Küçük ve düzenli değişimlerin zamanla nasıl büyük sonuçlar doğurduğunu anlatan pratik rehber.',
    'SAYFA 1 — YÜZDE BİR KURALI\n\nBüyük hedeflere ulaşmak için tek seferde köklü bir değişim yapmak yerine, her gün yüzde bir kadar daha iyi olmaya odaklanmak çok daha sürdürülebilir bir yöntemdir. Küçük alışkanlıklar, tıpkı bileşik faiz gibi zaman içinde katlanarak büyür.\n\nÖnemli olan anlık hız değil, doğru yönde tutarlı adımlar atmaktır.',
    'SAYFA 2 — SİSTEMLER VE HEDEFLER\n\nHerkes benzer hedefler koyar; ancak sonuçları belirleyen şey, o hedeflere giderken kurulan günlük sistemlerdir. Çevre düzenlemesi ve küçük tetikleyiciler, iyi alışkanlıkları zahmetsiz hale getirir.',
    'KİTAP HAKKINDA\n\nDavranış bilimi araştırmalarına dayanan bu kitap, zararlı alışkanlıkları bırakıp verimli rutinler oluşturmak için uygulanabilir yöntemler sunar.'
  ],
  [
    'İnsanın Anlam Arayışı',
    'Viktor E. Frankl',
    'Psikoloji',
    '9789759960308',
    2, 2, 29,
    'https://covers.openlibrary.org/b/isbn/9789759960308-L.jpg',
    'En zor koşullarda bile insanı ayakta tutan içsel amaç ve umut üzerine güçlü bir inceleme.',
    'SAYFA 1 — İÇSEL ÖZGÜRLÜK\n\nİnsanın elinden dışsal koşulları ve çevresel imkânları alınabilir; fakat karşılaşılan durumlara karşı takınılacak tavrı seçme özgürlüğü her zaman kişinin kendisine aittir. Bu farkındalık, umutsuz görünen anlarda bile ayakta kalmanın temelidir.\n\nBir amacı olan kişi, zorlukların üstesinden gelmek için gerekli direnci içinde bulur.',
    'SAYFA 2 — ANLAMIN ÜÇ KAYNAĞI\n\nHayata anlam katmanın tek bir yolu yoktur. Üretken bir çalışma yapmak, birine veya bir değere sevgiyle bağlanmak ve değiştirilemeyen acılara karşı onurlu bir duruş sergilemek insana yön verir.',
    'KİTAP HAKKINDA\n\nPsikiyatrist Viktor Frankl’ın gözlemleriyle şekillenen bu eser, psikoloji ve felsefe okurları için zamansız bir başucu kitabıdır.'
  ],
  [
    'Hızlı ve Yavaş Düşünme',
    'Daniel Kahneman',
    'Psikoloji',
    '9786055029456',
    2, 2, 24,
    'https://covers.openlibrary.org/b/isbn/9786055029456-L.jpg',
    'Karar alma süreçlerimizi yöneten iki düşünce sistemini inceleyen Nobel ödüllü psikoloji eseri.',
    'SAYFA 1 — ZİHNİN İKİ SİSTEMİ\n\nGün içinde verdiğimiz kararların büyük çoğunluğu, hızlı ve otomatik çalışan sezgisel bir sistem tarafından alınır. Daha karmaşık problemlerle karşılaştığımızda ise dikkat ve çaba gerektiren analitik sistem devreye girer.\n\nBu iki sistemin iş birliği, hem hızımızı hem de hatalarımızı belirler.',
    'SAYFA 2 — BİLİŞSEL ÖNYARGILAR\n\nİnsan beyni enerji tasarrufu yapmak için kısa yollara başvurur. Ancak bu kısa yollar, özellikle belirsizlik durumlarında sistematik değerlendirme hatalarına yol açabilir.',
    'KİTAP HAKKINDA\n\nDavranışsal iktisat ve karar psikolojisi alanındaki öncü deneyleri günlük yaşamdan örneklerle aktaran kapsamlı bir çalışmadır.'
  ],
  [
    'Akış (Flow)',
    'Mihaly Csikszentmihalyi',
    'Psikoloji',
    '9789759969660',
    2, 2, 18,
    'https://covers.openlibrary.org/b/isbn/9789759969660-L.jpg',
    'İnsanın bir işe tamamen odaklanıp zamanı unuttuğu optimum deneyim halini anlatan kitap.',
    'SAYFA 1 — ZAMANIN DURDUĞU AN\n\nİnsanın kendini en mutlu ve verimli hissettiği anlar, pasifçe dinlendiği değil, becerisini zorlayan anlamlı bir işle derinlemesine meşgul olduğu anlardır. Bu yoğun odaklanma haline "akış" adı verilir.\n\nAkış sırasında dikkat tamamen göreve yönelir.',
    'SAYFA 2 — ZORLUK VE BECERİ DENGESİ\n\nBir iş çok kolaysa sıkıcılık, çok zorsa kaygı doğurur. Gerçek tatmin ve öğrenme, kişinin mevcut yeteneği ile hedefin zorluğu arasında kurulan ince dengede ortaya çıkar.',
    'KİTAP HAKKINDA\n\nYaratıcılık, odaklanma ve içsel motivasyonu artırmak isteyen okuyucular için bilimsel temelli bir rehber niteliğindedir.'
  ],
  [
    'Duygusal Zekâ',
    'Daniel Goleman',
    'Psikoloji',
    '9789759960339',
    2, 2, 20,
    'https://covers.openlibrary.org/b/isbn/9789759960339-L.jpg',
    'Akademik başarının ötesinde empati, özfarkındalık ve ilişki yönetiminin önemi.',
    'SAYFA 1 — KENDİNİ TANIMAK\n\nKendi duygularını anlık olarak fark edebilmek ve bunları yapıcı biçimde yönlendirmek, sağlıklı kararlar almanın ilk adımıdır. Özfarkındalık, stresli anlarda ani tepkiler vermek yerine dengeli davranmayı sağlar.\n\nDuygular bastırılmak için değil, doğru okunmak için vardır.',
    'SAYFA 2 — EMPATİ VE İLETİŞİM\n\nKarşımızdaki kişinin sözlerinin ardındaki duyguyu sezebilmek, güvene dayalı ilişkiler kurmanın anahtarıdır. İş yaşamından günlük iletişime kadar pek çok alanda başarıyı destekler.',
    'KİTAP HAKKINDA\n\nBireysel başarı ve toplumsal uyum için duygusal becerilerin neden en az mantıksal zekâ kadar önemli olduğunu açıklar.'
  ],

  // Felsefe & Düşünce (5)
  [
    'Sofie’nin Dünyası',
    'Jostein Gaarder',
    'Felsefe',
    '9789754242904',
    2, 2, 26,
    'https://covers.openlibrary.org/b/isbn/9789754242904-L.jpg',
    'Gizemli mektuplar aracılığıyla felsefe tarihini roman kurgusu içinde öğreten klasik eser.',
    'SAYFA 1 — İLK MEKTUP\n\nPosta kutusundan çıkan küçücük beyaz bir zarfın içinde tek bir soru yazılıdır: "Sen kimsin?" Sıradan bir öğleden sonra, bu basit ama derin soruyla birlikte bambaşka bir düşünsel yolculuk başlar.\n\nAlışılmış olanı sorgulamak, felsefenin ilk adımıdır.',
    'SAYFA 2 — MERAK DUYGUSU\n\nÇocuklar dünyayı şaşkınlıkla izler; büyüdükçe bu şaşkınlık yerini alışkanlığa bırakır. Filozof ise yetişkinlikte bile etrafındaki her şeye ilk kez görüyormuş gibi bakabilen kişidir.',
    'KİTAP HAKKINDA\n\nAntik Yunan’dan modern çağa kadar önemli düşünürleri ve felsefi akımları sürükleyici bir gizem hikâyesi eşliğinde tanıtan eşsiz bir kitaptır.'
  ],
  [
    'Devlet',
    'Platon',
    'Felsefe',
    '9789754587173',
    2, 2, 21,
    'https://covers.openlibrary.org/b/isbn/9789754587173-L.jpg',
    'Adalet, ideal toplum düzeni ve yönetim biçimleri üzerine kadim felsefe diyalogları.',
    'SAYFA 1 — ADALET NEDİR?\n\nBir şehir meydanında başlayan sohbet, zamanla tarihin en önemli felsefi tartışmalarından birine dönüşür. Katılımcılar, hem birey için hem de toplum için gerçek adaletin ne anlama geldiğini anlamaya çalışır.\n\nDoğru bir düzen, önce kavramların açıkça tanımlanmasıyla kurulur.',
    'SAYFA 2 — BİLGELİK VE EĞİTİM\n\nİdeal bir toplumun ayakta kalması, yurttaşların karakter ve akıl bakımından iyi yetiştirilmesine bağlıdır. Eğitim, yalnızca bilgi aktarmak değil, ruhun yönünü iyiliğe çevirmektir.',
    'KİTAP HAKKINDA\n\nBatı felsefesinin kurucu metinlerinden biri olan Devlet, siyaset bilimi, etik ve eğitim üzerine hâlâ güncelliğini koruyan bir başyapıttır.'
  ],
  [
    'Kendime Düşünceler',
    'Marcus Aurelius',
    'Felsefe',
    '9786053602125',
    2, 2, 23,
    'https://covers.openlibrary.org/b/isbn/9786053602125-L.jpg',
    'Bir Roma imparatorunun sükûnet, görev bilinci ve iç huzur üzerine kendine yazdığı notlar.',
    'SAYFA 1 — KONTROL EDİLEBİLENLER\n\nGüne başlarken dış dünyadaki her olayın bizim kontrolümüzde olmadığını hatırlamak, gereksiz öfkeyi ve kaygıyı azaltır. Önemli olan, olaylara vereceğimiz akılcı ve ölçülü tepkidir.\n\nİç huzur, dışarıda değil zihnin düzeninde aranır.',
    'SAYFA 2 — GEÇİCİLİK VE ŞÜKRAN\n\nHer şeyin sürekli değişim içinde olduğunu bilmek, insanı elindeki anın kıymetini bilmeye yöneltir. Görevini sessizce ve dürüstçe yerine getirmek gerçek erdemin temelidir.',
    'KİTAP HAKKINDA\n\nStoacı felsefenin en yalın ve etkileyici örneklerinden biri olan bu günlük notlar, modern stresle başa çıkmak isteyenler için güçlü bir rehberdir.'
  ],
  [
    'Böyle Buyurdu Zerdüşt',
    'Friedrich Nietzsche',
    'Felsefe',
    '9789754583199',
    2, 2, 17,
    'https://covers.openlibrary.org/b/isbn/9789754583199-L.jpg',
    'İnsanın kendini aşması, değerlerin sorgulanması ve bireysel yaratım üzerine şiirsel eser.',
    'SAYFA 1 — DAĞDAN İNİŞ\n\nOn yıl boyunca yalnızlık içinde düşünen bilge, dolup taşan düşüncelerini insanlarla paylaşmak üzere dağdan aşağı iner. Güneşe bakarak ışığın paylaştıkça çoğaldığını dile getirir.\n\nYeni değerler yaratmak, önce eski kalıpları gözden geçirmeyi gerektirir.',
    'SAYFA 2 — DÖNÜŞÜMÜN AŞAMALARI\n\nİnsan ruhu, taşıyıcı olmaktan cesur bir arayıcıya, ardından yeni başlangıçlar kurabilen yaratıcı bir bilince doğru evrilir. Kendi yolunu seçmek cesaret işidir.',
    'KİTAP HAKKINDA\n\nFelsefe ile edebiyatı yoğun metaforlarla birleştiren bu eser, modern düşünce tarihinin en çok tartışılan metinlerindendir.'
  ],
  [
    'Nikomakhos’a Etik',
    'Aristoteles',
    'Felsefe',
    '9789754589320',
    2, 2, 15,
    'https://covers.openlibrary.org/b/isbn/9789754589320-L.jpg',
    'Mutluluk, erdem ve "altın orta" ilkesi üzerine klasik ahlak felsefesi eseri.',
    'SAYFA 1 — EN YÜCE İYİ\n\nHer sanat, her araştırma ve her eylem belirli bir iyiye yönelir. İnsanın yaşam boyu aradığı en kapsayıcı amaç, akla uygun ve erdemli bir yaşam sürmekten doğan gerçek mutluluktur.\n\nErdem, yalnızca bilinmekle değil alışkanlık haline getirilmekle kazanılır.',
    'SAYFA 2 — ÖLÇÜLÜLÜK VE DENGE\n\nAşırılık ve eksiklik çoğu zaman dengeyi bozar. Gerçek bilgelik, her durumda koşullar içinde en uygun olan orta yolu bulabilmekte yatar.',
    'KİTAP HAKKINDA\n\nAhlak felsefesinin temel kaynaklarından olan eser, dostluk, cesaret, adalet ve ölçülülük kavramlarını berrak bir mantıkla ele alır.'
  ],

  // Tarih & Kültür (5)
  [
    'Tüfek, Mikrop ve Çelik',
    'Jared Diamond',
    'Tarih & Kültür',
    '9789752980556',
    2, 2, 22,
    'https://covers.openlibrary.org/b/isbn/9789752980556-L.jpg',
    'İnsan topluluklarının farklı kıtalarda neden farklı hızlarda geliştiğini açıklayan tarih kitabı.',
    'SAYFA 1 — COĞRAFYANIN ETKİSİ\n\nKıtaların yönelimi, iklim kuşakları ve evcilleştirilebilir bitki ile hayvan türlerinin dağılımı, erken dönem uygarlıkların kaderini derinden etkiledi. Tarımın erken başlaması, daha büyük nüfusların oluşmasına zemin hazırladı.\n\nTarih yalnızca liderlerin değil, coğrafyanın da şekillendirdiği bir süreçtir.',
    'SAYFA 2 — TEKNOLOJİ VE YAZI\n\nYerleşik düzenle birlikte uzmanlaşma arttı; zanaat, yönetim biçimleri ve kayıt tutma ihtiyacı doğdu. Bilgiyi kalıcı kılan yazı sistemleri, toplumların birikimini hızlandırdı.',
    'KİTAP HAKKINDA\n\nCoğrafya, biyoloji ve tarih disiplinlerini bir araya getirerek dünya tarihine geniş bir açıdan bakan ödüllü bir incelemedir.'
  ],
  [
    'İpek Yolları',
    'Peter Frankopan',
    'Tarih & Kültür',
    '9786051713427',
    2, 2, 16,
    'https://covers.openlibrary.org/b/isbn/9786051713427-L.jpg',
    'Doğu ile Batı’yı birbirine bağlayan kadim ticaret ve kültür yollarının dünya tarihi.',
    'SAYFA 1 — YOLLARIN KESİŞİMİ\n\nTicaret kervanları yalnızca ipek, baharat ve değerli madenler taşımıyordu; aynı zamanda fikirleri, dilleri, bilim eserlerini ve sanat anlayışlarını da bir kıtadan diğerine ulaştırıyordu.\n\nŞehirler, bu yolların kesiştiği noktalarda büyüyüp zenginleşti.',
    'SAYFA 2 — KÜLTÜREL AKTARIM\n\nDoğu’dan Batı’ya ve Batı’dan Doğu’ya uzanan bu ağ, hiçbir uygarlığın tek başına gelişmediğini kanıtlar. Tarihin ağırlık merkezi yüzyıllar boyunca bu güzergâh etrafında hareket etti.',
    'KİTAP HAKKINDA\n\nDünya tarihini Avrupa merkezli bakışın ötesinde, Orta Asya ve Akdeniz ekseninde yeniden okuyan sürükleyici bir tarih eseridir.'
  ],
  [
    'Osmanlı İmparatorluğu Klasik Çağ',
    'Halil İnalcık',
    'Tarih & Kültür',
    '9789758839001',
    2, 2, 20,
    'https://covers.openlibrary.org/b/isbn/9789758839001-L.jpg',
    '1300–1600 yılları arasında Osmanlı devlet teşkilatı, ekonomisi ve toplumsal yapısı.',
    'SAYFA 1 — DEVLET VE TEŞKİLAT\n\nBir imparatorluğun uzun ömürlü olması, adil bir vergi düzeni, işleyen bir hukuk sistemi ve düzenli bir taşra yönetimine bağlıdır. Tımar düzeni ve merkezi bürokrasi, klasik dönemin omurgasını oluşturdu.\n\nKurumlar arasındaki denge, toplumsal istikrarı destekledi.',
    'SAYFA 2 — ŞEHİRLER VE TİCARET\n\nVakıflar, bedestenler, hanlar ve medreseler şehir yaşamının merkezindeydi. Üretim ve ticaretin canlılığı, kültür ve sanat alanındaki gelişmelere kaynak sağladı.',
    'KİTAP HAKKINDA\n\nArşiv belgelerine dayanan bu klasik çalışma, Osmanlı tarihinin kurumsal ve ekonomik yapısını açık ve sistematik biçimde inceler.'
  ],
  [
    'Uygarlık Tarihi',
    'Will Durant',
    'Tarih & Kültür',
    '9789759954123',
    2, 2, 11,
    'https://covers.openlibrary.org/b/isbn/9789759954123-L.jpg',
    'Mezopotamya’dan modern çağa insanlığın sanat, bilim ve kültür birikiminin özeti.',
    'SAYFA 1 — NEHİR KIYILARINDA\n\nİlk büyük yerleşimler, verimli topraklar ve su kaynakları çevresinde kuruldu. Tarım fazlası, insanların yalnızca hayatta kalmanın ötesine geçip mimariye, müziğe ve astronomiye vakit ayırmasını sağladı.\n\nUygarlık, ortak belleğin nesiller boyu aktarılmasıyla büyür.',
    'SAYFA 2 — SANAT VE DÜŞÜNCE\n\nBir dönemin ruhunu en iyi yansıtan şey, geride bıraktığı heykeller, kütüphaneler ve düşünce eserleridir. Her çağ, bir öncekinin omuzları üzerinde yükselir.',
    'KİTAP HAKKINDA\n\nFarklı medeniyetlerin yükselişini akıcı bir anlatımla özetleyen, genel kültür ve tarih meraklıları için değerli bir kaynaktır.'
  ],
  [
    'Kısa Bir Dünya Tarihi',
    'E. H. Gombrich',
    'Tarih & Kültür',
    '9789759951900',
    2, 2, 19,
    'https://covers.openlibrary.org/b/isbn/9789759951900-L.jpg',
    'Tarih öncesi çağlardan modern döneme olayları masalsı ve anlaşılır bir dille anlatan kitap.',
    'SAYFA 1 — BİR ZAMANLAR\n\nTarih, sadece ezberlenmesi gereken yıllardan ibaret değildir; bizden önce yaşamış insanların umutları, keşifleri ve hikâyeleridir. Bir zamanlar çizgisiyle başlayan her anlatı, bugünkü dünyamızın temellerini anlamamıza yardım eder.\n\nHer büyük değişim küçük bir adımla başlar.',
    'SAYFA 2 — ZAMANIN AKIŞI\n\nTaş devrinden matbaanın icadına uzanan yolculukta insanlığın merakı hiç sönmedi. Geçmişi anlamak, geleceğe daha bilinçli bakmanın en güvenilir yoludur.',
    'KİTAP HAKKINDA\n\nGenç okurlardan yetişkinlere kadar herkesin keyifle okuyabileceği yalın, sıcak ve öğretici bir dünya tarihi özetidir.'
  ],

  // Bilgisayar & Teknoloji (5)
  [
    'Temiz Kod (Clean Code)',
    'Robert C. Martin',
    'Bilgisayar & Teknoloji',
    '9780132350884',
    2, 2, 26,
    'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg',
    'Okunabilir, sürdürülebilir ve bakımı kolay yazılım geliştirme ilkeleri.',
    'SAYFA 1 — KOD OKUMAK\n\nYazılım geliştirirken zamanımızın büyük bölümü yeni kod yazmaktan çok mevcut kodu okumakla geçer. Bu nedenle anlamlı değişken adları ve sade fonksiyonlar seçmek, ekibin tüm verimliliğini doğrudan artırır.\n\nİyi kod, bir makaleden beklenen berraklığı taşır.',
    'SAYFA 2 — SADELİK VE TEK SORUMLULUK\n\nHer fonksiyonun tek bir işi doğru ve eksiksiz yapması, hataları bulmayı ve yeni özellikler eklemeyi kolaylaştırır. Gereksiz karmaşıklıktan kaçınmak profesyonel mühendisliğin işaretidir.',
    'KİTAP HAKKINDA\n\nYazılım öğrencileri ve geliştiriciler için pratik örneklerle dolu, kod kalitesini yükseltmeye odaklanan temel bir başucu kitabıdır.'
  ],
  [
    'Pragmatik Programcı',
    'Andrew Hunt & David Thomas',
    'Bilgisayar & Teknoloji',
    '9780135957059',
    2, 2, 18,
    'https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg',
    'Ustalıktan uygulamaya modern yazılım geliştirme alışkanlıkları ve problem çözme.',
    'SAYFA 1 — KENDİNİ TEKRAR ETME\n\nAynı bilginin projede birden fazla yerde kopyalanması, ileride yapılacak en küçük değişiklikte bile tutarsızlıklara yol açar. Modüler tasarım, değişime ayak uydurabilen sağlam sistemler kurmanın anahtarıdır.\n\nÖğrenmeye açık kalmak, en değerli mesleki yatırımdır.',
    'SAYFA 2 — KÜÇÜK ADIMLARLA İLERLEMEK\n\nBüyük projeleri yönetilebilir parçalara bölmek ve sık sık geri bildirim almak riskleri azaltır. Çalışan küçük bir çekirdek kurmak, teorik mükemmelliği beklemekten daha etkilidir.',
    'KİTAP HAKKINDA\n\nHangi programlama dili kullanılırsa kullanılsın geçerliliğini koruyan mühendislik alışkanlıklarını samimi bir dille aktarır.'
  ],
  [
    'Algoritmalara Giriş',
    'Thomas H. Cormen',
    'Bilgisayar & Teknoloji',
    '9780262046305',
    2, 2, 15,
    'https://covers.openlibrary.org/b/isbn/9780262046305-L.jpg',
    'Veri yapıları, sıralama, arama ve grafik algoritmaları üzerine kapsamlı akademik kaynak.',
    'SAYFA 1 — ALGORİTMA NEDİR?\n\nBir problemi belirli adımlarla ve sonlu bir sürede çözen iyi tanımlanmış yöntemler bütününe algoritma denir. Doğru veri yapısını seçmek, programın hızını kat kat artırabilir.\n\nVerimlilik analizi, ölçeklenebilir yazılımların temelidir.',
    'SAYFA 2 — BÖL VE YÖNET\n\nKarmaşık bir problemi daha küçük ve benzer alt problemlere ayırmak, çözümü hem anlaşılır hem de hızlı hale getirir. Özyineleme ve dinamik programlama bu yaklaşımın güçlü araçlarıdır.',
    'KİTAP HAKKINDA\n\nBilgisayar mühendisliği öğrencileri için temel referans niteliğinde olan bu eser, teori ve uygulamayı dengeli biçimde bir araya getirir.'
  ],
  [
    'Bilgisayar Ağları',
    'Andrew S. Tanenbaum',
    'Bilgisayar & Teknoloji',
    '9780132126953',
    2, 2, 14,
    'https://covers.openlibrary.org/b/isbn/9780132126953-L.jpg',
    'Fiziksel katmandan uygulama katmanına internet ve ağ protokollerinin işleyişi.',
    'SAYFA 1 — KATMANLI MİMARİ\n\nMilyarlarca cihazın aynı anda hatasız iletişim kurabilmesi, karmaşık ağ görevlerinin katmanlara ayrılması sayesinde mümkündür. Her katman kendi sorumluluğunu yerine getirir ve bir üst katmana hizmet sunar.\n\nProtokoller, cihazların ortak dilidir.',
    'SAYFA 2 — PAKET ANAHTARLAMA\n\nGönderilen büyük veriler küçük paketlere bölünerek ağ üzerinden en uygun yollardan hedefe ulaştırılır. Hata kontrolü ve yönlendirme algoritmaları bu trafiğin düzenini sağlar.',
    'KİTAP HAKKINDA\n\nİnternet altyapısı, TCP/IP protokolleri ve ağ güvenliği konularını açık şemalar ve örneklerle öğreten kapsamlı bir ders kitabıdır.'
  ],
  [
    'Yapay Zekâ: Modern Bir Yaklaşım',
    'Stuart Russell & Peter Norvig',
    'Bilgisayar & Teknoloji',
    '9780134610993',
    2, 2, 21,
    'https://covers.openlibrary.org/b/isbn/9780134610993-L.jpg',
    'Arama algoritmalarından makine öğrenmesine ve akıllı ajanlara yapay zekâ rehberi.',
    'SAYFA 1 — AKILLI AJANLAR\n\nÇevresini algılayıp belirli hedeflere ulaşmak için en uygun eylemi seçen sistemler, yapay zekâ çalışmalarının merkezinde yer alır. Planlama, öğrenme ve belirsizlik altında karar verme bu alanın temel başlıklarıdır.\n\nVeriden örüntü çıkarmak modern sistemlerin gücünü artırır.',
    'SAYFA 2 — ÖĞRENME VE ETİK\n\nModellerin başarısı yalnızca doğruluk oranıyla değil, güvenilirlik ve şeffaflıkla da ölçülür. İnsan yararına geliştirilen teknolojiler, etik sınırlar içinde tasarlanmalıdır.',
    'KİTAP HAKKINDA\n\nYapay zekâ ve makine öğrenmesi temellerini sağlam bir akademik çerçevede öğrenmek isteyenler için en kapsamlı kaynaklardan biridir.'
  ],

  // Bilim Kurgu (5)
  [
    'Dune',
    'Frank Herbert',
    'Bilim Kurgu',
    '9786053754794',
    2, 2, 34,
    'https://covers.openlibrary.org/b/isbn/9786053754794-L.jpg',
    'Çöl gezegeni Arrakis’te kaynak, siyaset ve hayatta kalma üzerine epik bilim kurgu.',
    'SAYFA 1 — ÇÖL GEZEGENİNE VARIŞ\n\nSuyun her damlasının paha biçilemez olduğu bir gezegende yaşamak, hem sabır hem de doğayla uyum gerektirir. Kum fırtınalarının ve sonsuz tepelerin ardında, galaksinin en değerli kaynağı saklıdır.\n\nYeni gelen aile için her adım dikkatle atılmalıdır.',
    'SAYFA 2 — GÜÇ VE STRATEJİ\n\nPolitik ittifaklar, ekolojik denge ve kişisel sorumluluk bu uzak dünyada birbirinden ayrı düşünülemez. En büyük mücadele, bazen dışarıdaki rakiplerden çok insanın kendi korkularına karşı verilir.',
    'KİTAP HAKKINDA\n\nEkoloji, siyaset ve insan psikolojisini ustalıkla birleştiren Dune, modern bilim kurgu edebiyatının en önemli serisinin ilk kitabıdır.'
  ],
  [
    'Vakıf',
    'Isaac Asimov',
    'Bilim Kurgu',
    '9786053757405',
    2, 2, 23,
    'https://covers.openlibrary.org/b/isbn/9786053757405-L.jpg',
    'Galaktik bir imparatorluğun çöküşünü matematiksel öngörülerle kısaltmaya çalışan bilim insanları.',
    'SAYFA 1 — PSİKOTARİH\n\nTek bir insanın gelecekte ne yapacağını kestirmek zordur; ancak milyarlarca insanın oluşturduğu toplulukların genel eğilimleri istatistiksel yöntemlerle hesaplanabilir. Bu yeni bilim dalı, yaklaşan büyük bir duraklama dönemini önceden haber verir.\n\nBilgiyi korumak, geleceği kurtarmanın tek yoludur.',
    'SAYFA 2 — UZAK BİR SÜRGÜN\n\nGalaksinin kıyısında kurulan küçük bir araştırma merkezi, zamanla karanlık çağların ışığını saklayan bir sığınağa dönüşür. Bilim ve akıl, kaba güce karşı en etkili araçtır.',
    'KİTAP HAKKINDA\n\nGelecek öngörüsü ve sosyolojik kurgusuyla bilim kurgu tarihine yön veren unutulmaz bir başyapıt.'
  ],
  [
    'Cesur Yeni Dünya',
    'Aldous Huxley',
    'Bilim Kurgu',
    '9789756902165',
    2, 2, 27,
    'https://covers.openlibrary.org/b/isbn/9789756902165-L.jpg',
    'Teknoloji ve konfor uğruna özgürlük ve duyguların feda edildiği bir gelecek distopyası.',
    'SAYFA 1 — İSTİKRAR VE ÜRETİM\n\nGeleceğin büyük kentlerinde her şey önceden planlanmış ve belirli sınıflara ayrılmıştır. İnsanlar, hiçbir acı ya da çelişki yaşamamaları için küçük yaşlardan itibaren koşullandırılır.\n\nDışarıdan kusursuz görünen bu düzenin önemli bir bedeli vardır.',
    'SAYFA 2 — FARKLI BİR SES\n\nBöylesine tekdüze bir dünyada bile soru soran, merak eden ve sanatın derinliğini arayan bireyler ortaya çıkar. Gerçek özgürlük, insanın kendi duygularını özgürce yaşayabilmesindedir.',
    'KİTAP HAKKINDA\n\nTüketim kültürü, teknoloji ve bireysel özgürlük üzerine düşündüren, çağımızın en keskin distopyalarından biridir.'
  ],
  [
    'Fahrenheit 451',
    'Ray Bradbury',
    'Bilim Kurgu',
    '9786053757818',
    2, 2, 25,
    'https://covers.openlibrary.org/b/isbn/9786053757818-L.jpg',
    'Kitapların yasaklandığı bir toplumda okuma ve düşünme özgürlüğünün savunulması.',
    'SAYFA 1 — EKRANLARIN GÖLGESİNDE\n\nHer evin duvarlarını kaplayan dev ekranların gürültüsü içinde, sessizce düşünmeye ve okumaya yer kalmamıştır. İnsanlar hızla akan görüntülerle oyalanırken, kitapların taşıdığı derinlikten giderek uzaklaşır.\n\nBir itfaiyeci, görevini sorgulamaya başladığı gün uyanır.',
    'SAYFA 2 — KAĞIT VE HAFIZA\n\nBir kitabın sayfalarını yakmak kolaydır; ama onun temsil ettiği fikirleri ve insan hafızasını silmek imkânsızdır. Okumak, kişinin kendi zihnine sahip çıkmasıdır.',
    'KİTAP HAKKINDA\n\nSansür, bilgiye erişim ve eleştirel düşüncenin değerini etkileyici bir kurguyla anlatan klasik bilim kurgu romanı.'
  ],
  [
    '1984',
    'George Orwell',
    'Bilim Kurgu',
    '9789750718533',
    2, 2, 36,
    'https://covers.openlibrary.org/b/isbn/9789750718533-L.jpg',
    'Gözetim, hakikat ve bireysel direniş üzerine yazılmış sarsıcı distopya klasiği.',
    'SAYFA 1 — SÜREKLİ GÖZETİM\n\nGri bir şehirde, her köşe başından ve duvardan insanları izleyen ekranlar vardır. İnsanların yalnızca davranışları değil, söyledikleri kelimeler ve tuttukları günlükler bile denetim altındadır.\n\nKüçük bir deftere tarih yazmak bile cesaret gerektirir.',
    'SAYFA 2 — HAFIZAYI KORUMAK\n\nGeçmiş sürekli yeniden yazıldığında, gerçeği hatırlayan tek bir insan bile sistem için tehlikeli hale gelir. Düşünce özgürlüğü, bütün özgürlüklerin başlangıcıdır.',
    'KİTAP HAKKINDA\n\nDil, medya ve otorite ilişkilerini keskin bir öngörüyle inceleyen, dünya edebiyatının en etkili politik romanlarından biridir.'
  ],

  // Fantastik Edebiyat (5)
  [
    'Yüzüklerin Efendisi: Yüzük Kardeşliği',
    'J. R. R. Tolkien',
    'Fantastik Edebiyat',
    '9789753425988',
    2, 2, 32,
    'https://covers.openlibrary.org/b/isbn/9789753425988-L.jpg',
    'Orta Dünya’nın kaderini değiştirecek uzun ve tehlikeli bir dostluk yolculuğu.',
    'SAYFA 1 — YEŞİL TEPELER\n\nSakin ve huzurlu bir köyde yaşayanlar için büyük maceralar yalnızca akşam masallarında anlatılan uzak hikâyelerdir. Ancak eski bir mirasın ortaya çıkışı, en küçük ve sıradan kahramanı bile büyük bir sorumluluğun içine çeker.\n\nEvden atılan ilk adım, yeni bir dünyanın kapısıdır.',
    'SAYFA 2 — DOSTLUK VE CESARET\n\nKaranlık büyüdükçe, farklı halklardan gelen dokuz yolcu ortak bir amaç uğruna bir araya gelir. Bu yolculukta güçten çok sadakat ve güven belirleyici olacaktır.',
    'KİTAP HAKKINDA\n\nZengin dünyası, dilleri ve mitolojik derinliğiyle modern fantastik edebiyatın zirvesi kabul edilen destansı üçlemenin ilk kitabıdır.'
  ],
  [
    'Hobbit',
    'J. R. R. Tolkien',
    'Fantastik Edebiyat',
    '9789752733732',
    2, 2, 28,
    'https://covers.openlibrary.org/b/isbn/9789752733732-L.jpg',
    'Konforlu evinden çıkan küçük bir hobbitin ejderha ve hazine dolu büyük serüveni.',
    'SAYFA 1 — BEKLENMEDİK MİSAFİRLER\n\nDüzenli, sakin ve sıcak bir yuva içinde yaşayan biri için aniden kapıyı çalan yolcular her şeyi değiştirebilir. Haritalar, eski şarkılar ve uzak dağların hikâyeleri odanın içini merakla doldurur.\n\nMacera, plan yapılmadan başlar.',
    'SAYFA 2 — UZAK DAĞLARA DOĞRU\n\nBilmedikleri ormanlardan ve geçitlerden geçerken, grubun en küçük üyesi bile kendi içinde saklı olan cesareti keşfeder. Her engel, karakteri biraz daha güçlendirir.',
    'KİTAP HAKKINDA\n\nHer yaştan okura hitap eden sıcak anlatımıyla dostluk, zekâ ve keşfetme tutkusunu işleyen eşsiz bir fantastik klasiktir.'
  ],
  [
    'Yerdeniz Büyücüsü',
    'Ursula K. Le Guin',
    'Fantastik Edebiyat',
    '9789753420297',
    2, 2, 19,
    'https://covers.openlibrary.org/b/isbn/9789753420297-L.jpg',
    'Adalar dünyasında genç bir büyücünün denge, sorumluluk ve kendini tanıma hikâyesi.',
    'SAYFA 1 — RÜZGÂRLARIN ADASI\n\nYüksek dağlardan esen sisli rüzgârların arasında büyüyen genç Ged, doğuştan gelen yeteneğini henüz kontrol etmeyi bilmemektedir. Gerçek güç, yalnızca sözleri bilmekte değil, onların getireceği dengeyi korumaktadır.\n\nEğitim yolculuğu, adanın ötesine uzanır.',
    'SAYFA 2 — GÖLGEYLE YÜZLEŞMEK\n\nİnsan, bilmediği bir güçle oynadığında kendi hatasının gölgesini serbest bırakabilir. O gölgeden kaçmak yerine adını öğrenip yüzleşmek, olgunluğa giden tek yoldur.',
    'KİTAP HAKKINDA\n\nSade ve lirik anlatımıyla büyüme, denge ve içsel barış temalarını işleyen modern fantastik edebiyatın önemli klasiklerindendir.'
  ],
  [
    'Narnia Günlükleri: Aslan, Cadı ve Dolap',
    'C. S. Lewis',
    'Fantastik Edebiyat',
    '9789754057683',
    2, 2, 21,
    'https://covers.openlibrary.org/b/isbn/9789754057683-L.jpg',
    'Eski bir gardırobun arkasında açılan karlı ve büyülü bir ülkenin hikâyesi.',
    'SAYFA 1 — ESKİ GARDIROP\n\nYağmurlu bir günde büyük bir kır evini keşfeden dört kardeş, boş bir odadaki eski ahşap dolapla karşılaşır. Dolabın içine girip ilerledikçe yün paltoların yerini soğuk kar taneleri ve çam ağaçları alır.\n\nSıradan bir oyun, büyülü bir ülkeye geçiş olur.',
    'SAYFA 2 — KIŞIN SONU\n\nUzun süredir bitmeyen bir kışın altında yaşayan bu topraklarda, kardeşlerin gelişi yeni bir umudun habercisidir. Cesaret ve fedakârlık, büyüyü bozacak anahtardır.',
    'KİTAP HAKKINDA\n\nHayal gücünü canlı tutan atmosferi, dostluk ve iyilik temalarıyla nesiller boyu sevilen bir fantastik serinin en bilinen kitabıdır.'
  ],
  [
    'Amerikan Tanrıları',
    'Neil Gaiman',
    'Fantastik Edebiyat',
    '9789752732308',
    2, 2, 16,
    'https://covers.openlibrary.org/b/isbn/9789752732308-L.jpg',
    'Eski mitolojiler ile modern dünyanın yeni inançları arasında geçen yol hikâyesi.',
    'SAYFA 1 — YOLCULUK BAŞLIYOR\n\nKıta boyunca uzanan geniş otoyollarda, eski zamanların unutulmaya yüz tutmuş hikâyeleri ile çağdaş yaşamın hızlı sembolleri beklenmedik biçimde karşılaşır. Her kasaba, kendi geçmişinin izlerini taşır.\n\nSıradan bir yolculuk hızla mitolojik bir çatışmaya dönüşür.',
    'SAYFA 2 — ESKİ VE YENİ\n\nİnsanların neye zaman ayırdığı ve neye inandığı, toplumun görünmez değerlerini şekillendirir. Hikâyeler anlatıldıkça yaşamaya devam eder.',
    'KİTAP HAKKINDA\n\nMitolojiyi modern bir yol romanı içinde yeniden yorumlayan özgün, sürükleyici ve atmosferi güçlü bir fantastik eserdir.'
  ],

  // Polisiye & Gerilim (5)
  [
    'Doğu Ekspresi’nde Cinayet',
    'Agatha Christie',
    'Polisiye & Gizem',
    '9789752105454',
    2, 2, 29,
    'https://covers.openlibrary.org/b/isbn/9789752105454-L.jpg',
    'Kar yüzünden duran ünlü bir trende gerçekleşen gizemli vaka ve dedektif soruşturması.',
    'SAYFA 1 — KARLA KAPLI VAGON\n\nKış gecesinin ortasında şiddetli tipi nedeniyle durmak zorunda kalan lüks trende, dış dünya ile bütün bağ kopmuştur. Her kompartımanda farklı ülkelerden ve geçmişlerden gelen yolcular bulunmaktadır.\n\nSabah olduğunda trenin içinde beklenmedik bir sır ortaya çıkar.',
    'SAYFA 2 — İPUÇLARINI BİRLEŞTİRMEK\n\nDışarıdan kimsenin gelip gidemediği kapalı bir ortamda, gerçeğe ulaşmanın tek yolu yolcuların ifadelerindeki küçük çelişkileri dikkatle dinlemektir. Her ayrıntı büyük resmin bir parçasıdır.',
    'KİTAP HAKKINDA\n\nKlasik polisiye türünün en zekice kurgulanmış örneklerinden biri olan bu roman, şaşırtıcı finaliyle okuru son sayfaya kadar merak içinde tutar.'
  ],
  [
    'On Küçük Zenci (On Kişiydiler)',
    'Agatha Christie',
    'Polisiye & Gizem',
    '9789752105461',
    2, 2, 27,
    'https://covers.openlibrary.org/b/isbn/9789752105461-L.jpg',
    'Issız bir adadaki malikâneye davet edilen on yabancının gerilim dolu hikâyesi.',
    'SAYFA 1 — ISSIZ ADADA DAVET\n\nBirbirini hiç tanımayan on kişi, farklı bahanelerle anakaradan uzak, kayalık bir adadaki modern eve davet edilir. Ev sahibi ortada yoktur; ancak akşam yemeği sırasında herkesi tedirgin eden bir mesaj duyulur.\n\nFırtına çıkınca adadan dönüş yolu kapanır.',
    'SAYFA 2 — ARTAN KUŞKU\n\nKısa süre içinde odalardaki küçük nesneler ve yaşanan olaylar, davetlileri birbirinden şüphelenmeye iter. Adanın sessizliğinde zaman herkesin aleyhine işler.',
    'KİTAP HAKKINDA\n\nKapalı alan gerilimi ve kusursuz bulmaca kurgusuyla polisiye edebiyatın en çok okunan klasiklerinden biridir.'
  ],
  [
    'Da Vinci Şifresi',
    'Dan Brown',
    'Polisiye & Gizem',
    '9789752104426',
    2, 2, 30,
    'https://covers.openlibrary.org/b/isbn/9789752104426-L.jpg',
    'Tarihi sanat eserleri ve gizli semboller etrafında geçen yüksek tempolu gizem romanı.',
    'SAYFA 1 — MÜZE KORİDORLARINDA\n\nGece yarısı sessizliğe bürünen büyük bir sanat müzesinde bulunan şifreli notlar, yüzyıllar öncesine uzanan bir sırrın başlangıcını işaret eder. Tablolardaki detaylar ve geometrik oranlar yeni bir anlam kazanır.\n\nHer çözülen bilmece bir sonraki durağı gösterir.',
    'SAYFA 2 — ŞEHİRDEN ŞEHRE TAKİP\n\nZaman hızla daralırken, iki araştırmacı hem peşlerindeki takipçilerden kaçmak hem de tarihi sembollerin gerçek karşılığını bulmak zorundadır. Sanat tarihi bir anda heyecanlı bir bulmacaya dönüşür.',
    'KİTAP HAKKINDA\n\nKısa bölümleri, tarih ve sanat referansları ile yüksek temposu sayesinde elinizden bırakmakta zorlanacağınız modern bir gerilim romanıdır.'
  ],
  [
    'Melekler ve Şeytanlar',
    'Dan Brown',
    'Polisiye & Gizem',
    '9789752104556',
    2, 2, 22,
    'https://covers.openlibrary.org/b/isbn/9789752104556-L.jpg',
    'Bilim ve tarihsel semboller arasında Roma sokaklarında geçen zamana karşı yarış.',
    'SAYFA 1 — BİLİM MERKEZİNDE ALARM\n\nModern bir fizik araştırma merkezinde yaşanan gizemli olay, yüzyıllardır unutulmuş eski bir simgeyle bağlantılı çıkar. Bilimsel bir keşfin yanlış ellere geçmesi büyük bir tehlike yaratır.\n\nÇözümün anahtarı tarihi bir şehrin sokaklarındadır.',
    'SAYFA 2 — DÖRT İŞARET\n\nEski heykellerin ve mimari yapıların işaret ettiği rota, gece boyunca devam eden nefes kesici bir kovalamacaya sahne olur. Zaman her dakika daha hızlı daralmaktadır.',
    'KİTAP HAKKINDA\n\nMimari, bilim ve tarih unsurlarını sürükleyici bir polisiye kurgusuyla birleştiren çok satan bir macera romanıdır.'
  ],
  [
    'Kızıl Nehirler',
    'Jean-Christophe Grangé',
    'Polisiye & Gizem',
    '9789756611104',
    2, 2, 17,
    'https://covers.openlibrary.org/b/isbn/9789756611104-L.jpg',
    'Alpler’deki sakin bir üniversite kasabasında kesişen iki karanlık soruşturma.',
    'SAYFA 1 — DAĞLARIN ARASINDA\n\nYüksek dağların çevrelediği sessiz bir kasabada yaşanan olaylar, bölgenin dışa kapalı akademik topluluğunu sarsar. Deneyimli bir dedektif, ilk bakışta anlamsız görünen ipuçlarının peşine düşer.\n\nSoğuk hava soruşturmayı daha da zorlaştırır.',
    'SAYFA 2 — KESİŞEN YOLLAR\n\nÜlkenin başka bir ucunda yürütülen farklı bir araştırma, beklenmedik biçimde aynı isme ve aynı geçmişe bağlanır. İki dedektif güçlerini birleştirdiğinde sır perdesi aralanmaya başlar.',
    'KİTAP HAKKINDA\n\nAtmosferi, karanlık kurgusu ve şaşırtıcı bağlantılarıyla modern Fransız polisiyesinin en tanınan örneklerindendir.'
  ],

  // Dünya Edebiyatı Modern (5)
  [
    'Simyacı',
    'Paulo Coelho',
    'Modern Dünya Edebiyatı',
    '9789750726439',
    2, 2, 34,
    'https://covers.openlibrary.org/b/isbn/9789750726439-L.jpg',
    'Kendi kişisel efsanesinin peşinden çölü aşan genç çoban Santiago’nun anlam yolculuğu.',
    'SAYFA 1 — RÜYANIN ÇAĞRISI\n\nAynı rüyayı art arda görmek, insanı alışık olduğu güvenli yaşamı bırakıp yola çıkmaya zorlayabilir. Genç bir çoban için koyunlarını satıp bilinmeyen bir ülkeye doğru yelken açmak kolay bir karar değildir.\n\nAncak gerçek hazine, cesaret edenleri bekler.',
    'SAYFA 2 — İŞARETLERİ OKUMAK\n\nYolculuk sırasında karşılaşılan her insan ve yaşanan her aksilik aslında yeni bir ders taşır. Bir insan bir şeyi yürekten istediğinde, attığı adımlar onu hedefine yaklaştırır.',
    'KİTAP HAKKINDA\n\nSade ve sembolik diliyle hayallerinin peşinden gitme cesaretini anlatan, dünya çapında milyonlarca okura ulaşmış modern bir klasiktir.'
  ],
  [
    'Uçurtma Avcısı',
    'Khaled Hosseini',
    'Modern Dünya Edebiyatı',
    '9789752891456',
    2, 2, 29,
    'https://covers.openlibrary.org/b/isbn/9789752891456-L.jpg',
    'Dostluk, ihanet ve yıllar sonra gelen kefaret üzerine dokunaklı bir hayat hikâyesi.',
    'SAYFA 1 — GÖKYÜZÜNDE UÇURTMALAR\n\nSoğuk kış günlerinde sokaklar rengârenk uçurtmaların yarıştığı büyük bir şenlik alanına döner. İki çocuk arasındaki güçlü dostluk, o gökyüzünün altında yaşanan unutulmaz anılarla pekişir.\n\nAncak bir kış günü verilen yanlış bir karar her şeyi değiştirir.',
    'SAYFA 2 — GEÇMİŞİN SESİ\n\nAradan uzun yıllar ve uzak mesafeler geçse bile vicdan, yarım kalan hikâyeleri unutmaz. Tek bir telefon konuşması, yeniden iyi olabilmenin bir yolu olduğunu hatırlatır.',
    'KİTAP HAKKINDA\n\nAile bağları, sadakat ve bağışlama temalarını derin bir duygusallıkla işleyen etkileyici bir çağdaş romandır.'
  ],
  [
    'Küçük Prens',
    'Antoine de Saint-Exupéry',
    'Modern Dünya Edebiyatı',
    '9789750726446',
    2, 2, 39,
    'https://covers.openlibrary.org/b/isbn/9789750726446-L.jpg',
    'Çölde karşılaşan bir pilot ile küçük bir gezegenden gelen çocuğun zamansız sohbeti.',
    'SAYFA 1 — ÇÖLDE KARŞILAŞMA\n\nUçağı arızalanan pilotun karşısında birdenbire beliren küçük yolcu, yetişkinlerin önemsemediği sorular sorar. Resimlere, yıldızlara ve çiçeklere bambaşka bir gözle bakar.\n\nOnun dünyasında en önemli şeyler sayılarla ölçülmez.',
    'SAYFA 2 — EVCİLLEŞTİRMEK\n\nBir şeye zaman ve emek vermek, onu dünyadaki diğer milyonlarca benzerinden eşsiz kılar. Gerçek sevgi, sorumluluk ve dikkatle büyür.',
    'KİTAP HAKKINDA\n\nÇocuklar için yazılmış gibi görünse de her yaşta farklı anlamlar kazandıran sevgi, dostluk ve insan doğası üzerine eşsiz bir masaldır.'
  ],
  [
    'Hayvan Çiftliği',
    'George Orwell',
    'Modern Dünya Edebiyatı',
    '9789750719387',
    2, 2, 30,
    'https://covers.openlibrary.org/b/isbn/9789750719387-L.jpg',
    'Eşitlik umuduyla başlayan bir değişimin güç yozlaşmasıyla dönüşmesini anlatan fabl.',
    'SAYFA 1 — DEĞİŞİM HAYALİ\n\nBir çiftlikte toplanan hayvanlar, daha adil ve eşit bir yaşam kurmanın hayalini kurarlar. Kendi kurallarını belirleyip özgürce çalışabilecekleri yeni bir düzen başlatmaya karar verirler.\n\nBaşlangıçta herkes aynı umudu paylaşır.',
    'SAYFA 2 — DEĞİŞEN KURALLAR\n\nZamanla yönetim sorumluluğunu alanların ayrıcalıkları artar ve başlangıçtaki ilkeler yavaş yavaş esnetilir. Gücün denetimsiz kaldığı yerde adalet zedelenir.',
    'KİTAP HAKKINDA\n\nKısa hacmine rağmen siyaset, propaganda ve güç ilişkileri üzerine son derece keskin bir alegori sunan unutulmaz bir eserdir.'
  ],
  [
    'Bülbülü Öldürmek',
    'Harper Lee',
    'Modern Dünya Edebiyatı',
    '9789755706870',
    2, 2, 24,
    'https://covers.openlibrary.org/b/isbn/9789755706870-L.jpg',
    'Bir çocuğun gözünden önyargı, empati ve adalet mücadelesini anlatan klasik roman.',
    'SAYFA 1 — KÜÇÜK KASABA\n\nSıcak yaz günlerinde büyük ağaçların gölgesinde oyun oynayan çocuklar için kasabanın yetişkin dünyası hem gizemli hem de karmaşıktır. Meraklı bakışlar, insanların birbirine karşı taşıdığı önyargıları erkenden fark eder.\n\nEvdeki bilge baba ise sabırla doğruyu öğretir.',
    'SAYFA 2 — BAŞKASININ AYAKKABILARI\n\nBir insanı gerçekten anlamak için onun gözünden dünyaya bakmayı denemek gerekir. Adaleti savunmak, herkes karşı çıksa bile doğru bildiğinin arkasında durabilmektir.',
    'KİTAP HAKKINDA\n\nİnsan onuru, hoşgörü ve cesaret üzerine yazılmış en etkileyici modern dünya edebiyatı klasiklerinden biridir.'
  ],

  // 2. Grup — Eklenen Eserler
  [
    'Serenad', 'Zülfü Livaneli', 'Türk Edebiyatı', '9786050900286', 5, 5, 0,
    'https://covers.openlibrary.org/b/isbn/9786050900286-L.jpg',
    'İkinci Dünya Savaşı’nın gölgesinde Struma gemisi faciası ve yarım kalan bir aşkın günümüze uzanan hikâyesi.',
    'BİRİNCİ BÖLÜM\n\nŞubat ayının dondurucu bir sabahında, İstanbul Üniversitesi’nin kapısından içeri girerken rüzgâr yüzümü bıçak gibi kesiyordu. Rektörlükten gelen beklenmedik telefon yüzünden bütün planlarım altüst olmuştu.\n\n87 yaşındaki Alman profesör Maximilian Wagner’i havaalanından alıp otele yerleştirmem ve İstanbul’daki birkaç gününde ona eşlik etmem gerekiyordu.',
    'Profesör Wagner’in gözlerinde, yaşının çok ötesinde bir yorgunluk ve derin bir hüzün vardı. Şile sahiline doğru yola çıktığımızda, elindeki keman kutusuna sımsıkı sarılıp sessizce denize baktı.\n\nO an henüz bilmiyordum ama bu kısa görev, yalnızca bir akademisyenin değil, tarihin en karanlık trajedilerinden birinin de kapısını aralayacaktı.',
    'ARKA KAPAK\n\nZülfü Livaneli’nin büyük ilgi gören romanı Serenad, 2001 yılında İstanbul’da çalışan Maya Duran ile yaşlı Profesör Maximilian Wagner’in kesişen yolları üzerinden 1942 Struma faciasına ve insanlığın unutmak istemediği acılara uzanır.\n\nAşk, vefa, bellek ve tarih üzerine sarsıcı bir roman.'
  ],
  [
    'Kardeşimin Hikâyesi', 'Zülfü Livaneli', 'Türk Edebiyatı', '9786050914276', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9786050914276-L.jpg',
    'Karadeniz’de bir balıkçı kasabasında işlenen gizemli bir cinayet ve iki kardeşin sırlarla dolu geçmişi.',
    'GİRİŞ\n\nKızın cesedi, Karadeniz’in hırçın dalgalarının vurduğu küçük koyda sabahın ilk ışıklarıyla bulundu. Kasabada herkes birbirini tanıdığı için bu ölüm haberi rüzgârdan hızlı yayıldı.\n\nOlayı araştırmak için İstanbul’dan gelen genç gazeteci, emekli inşaat mühendisi Ahmet Arslan’ın kapısını çaldığında gerçeğin sandığından çok daha karmaşık olduğunu henüz bilmiyordu.',
    'Ahmet’in evi denize bakan sakin bir yamaçta, kitaplarla dolu loş bir sığınaktı. Gazetecinin sorularına doğrudan yanıt vermek yerine, eski bir fotoğrafı masanın üzerine bırakıp "Bazen hikâyeler göründüğü gibi başlamaz," dedi.\n\nDışarıda yağmur şiddetlenirken, iki kardeşin yıllardır saklanan sırrı yavaş yavaş çözülmeye başladı.',
    'ARKA KAPAK\n\nZülfü Livaneli’nin psikolojik gerilim ve aşkı ustalıkla harmanladığı Kardeşimin Hikâyesi, okurunu her sayfada yeni bir şüpheye ve şaşırtıcı bir finale taşır.\n\nSevmek mi daha tehlikelidir, yoksa sırrı saklamak mı?'
  ],
  [
    'Mutluluk', 'Zülfü Livaneli', 'Türk Edebiyatı', '9786050900293', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9786050900293-L.jpg',
    'Doğu’dan İstanbul’a uzanan bir kaçışta, Meryem, Cemal ve Profesör İrfan Kurudal’ın kesişen hayatları.',
    'BİRİNCİ BÖLÜM\n\nMeryem uyandığında, ahırın küçük penceresinden içeri sızan soğuk ışık samanların üzerine düşüyordu. Gece boyunca ağlamaktan gözleri şişmiş, boğazı kurumuştu.\n\nKöyde hakkında konuşulanları duymaması imkânsızdı. Başını ellerinin arasına alıp kaderine neden kimsenin itiraz etmediğini düşündü.',
    'Aynı saatlerde İstanbul’da Profesör İrfan Kurudal, boğaza bakan dairesinde her şeyini geride bırakıp denize açılma kararını veriyordu. Üç farklı dünyanın insanı, birbirinden habersiz aynı yolculuğa çıkmak üzereydi.\n\nKader onları Ege kıyılarında bir teknede buluşturduğunda, mutluluğun tanımı hepsi için yeniden yazılacaktı.',
    'ARKA KAPAK\n\nTöre baskısına direnen genç bir kız, görev duygusuyla vicdanı arasında sıkışan bir asker ve hayatın anlamını yitirmiş bir profesör... Mutluluk, Türkiye’nin toplumsal çelişkilerini insan ruhunun derinliğiyle buluşturan güçlü bir romandır.'
  ],
  [
    'İstanbul Hatırası', 'Ahmet Ümit', 'Polisiye & Gizem', '9789750725005', 5, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789750725005-L.jpg',
    'Başkomser Nevzat’ın İstanbul’un tarihi anıtları etrafında işlenen seri cinayetleri çözdüğü sürükleyici polisiye.',
    'BİRİNCİ BÖLÜM\n\nTelefon gece yarısını biraz geçe çaldığında, Başkomser Nevzat yatağında doğrulup saate baktı. Ali’nin sesi her zamankinden daha gergindi: "Başkomserim, Sarayburnu’nda bir ceset var. Ama bu seferki çok tuhaf."\n\nSoğuk Marmara rüzgârının altında Atatürk heykelinin hemen dibinde yatan adamın avucunda eski bir Roma sikkesi duruyordu.',
    'Nevzat eğilip sikkeye dikkatle baktı. Üzerindeki kabartma binlerce yıllık bir tarihi fısıldıyordu. "Katil bize sadece bir cinayet değil, bir tarih dersi de bırakmış," diye mırıldandı.\n\nYedikule’den Ayasofya’ya, Kapalıçarşı’dan Galata’ya uzanan bu kovalamaca, İstanbul’un gizli kalmış geçmişini gün yüzüne çıkaracaktı.',
    'ARKA KAPAK\n\nAhmet Ümit’in en sevilen romanlarından İstanbul Hatırası, Bizans’tan Osmanlı’ya uzanan tarihi mekânlarda geçen soluksuz bir cinayet soruşturmasını anlatır. Başkomser Nevzat, Ali ve Zeynep ile İstanbul sokaklarında gerilim dolu bir yolculuğa çıkın.'
  ],
  [
    'Beyoğlu Rapsodisi', 'Ahmet Ümit', 'Polisiye & Gizem', '9789750725012', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789750725012-L.jpg',
    'Beyoğlu’nun arka sokaklarında büyümüş üç eski arkadaşın fotoğraf sergisiyle başlayan karanlık sırrı.',
    'BÖLÜM 1\n\nİstiklal Caddesi’nin akşam kalabalığı her zamanki gibi uğuldayarak akıyordu. Selim, Kenan ve Nihat, yıllar sonra aynı masada buluşmuş, eski günleri yâd ediyorlardı.\n\nAncak Kenan’ın açtığı fotoğraf sergisi, geçmişte kaldığını sandıkları bir gerçeği ve eski bir hesaplaşmayı yeniden canlandırdı.',
    'Serginin açılış gecesi yaşanan garip olayın ardından, üç dostun arasındaki güven ilk kez ciddi biçimde sarsıldı. Beyoğlu’nun neon ışıkları altında kimse göründüğü kadar masum değildi.\n\nHer köşe başında eski bir anı, her gölgenin arkasında yeni bir sır saklıydı.',
    'ARKA KAPAK\n\nDostluk, ihanet, tutku ve ölüm... Beyoğlu Rapsodisi, İstanbul’un en renkli semtinde geçen, psikolojik derinliği yüksek bir polisiye romandır.'
  ],
  [
    'Kavim', 'Ahmet Ümit', 'Polisiye & Gizem', '9789750725029', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789750725029-L.jpg',
    'Tarih ve dinler ekseninde gelişen, Başkomser Nevzat’ın izini sürdüğü gizemli cinayetler dizisi.',
    'BÖLÜM 1\n\nMaktulün göğsüne bırakılan gümüş kolye, sıradan bir süs eşyası değildi. Başkomser Nevzat, adli tıp uzmanının raporunu okurken kaşlarını çattı.\n\n"Bu sembol çok eski bir geleneğe ait," dedi Ali. Cinayet, yalnızca kişisel bir husumet gibi görünmüyordu.',
    'Soruşturma ilerledikçe İstanbul’un kadim kiliseleri, dar sokakları ve unutulmuş arşivleri birer birer devreye girdi.\n\nNevzat, katilin bir sonraki adımını tahmin etmek için önce geçmişteki o büyük sırrı çözmek zorundaydı.',
    'ARKA KAPAK\n\nAhmet Ümit, Kavim’de Anadolu’nun çok kültürlü tarihini sürükleyici bir polisiye kurguyla birleştiriyor. Gerilim, tarih ve insan psikolojisi bir arada.'
  ],
  [
    'Sis ve Gece', 'Ahmet Ümit', 'Polisiye & Gizem', '9789750725036', 4, 3, 0,
    'https://covers.openlibrary.org/b/isbn/9789750725036-L.jpg',
    'İstihbaratçı Sedat’ın sevgilisi Mine’nin aniden kaybolmasıyla içine sürüklendiği karanlık labirent.',
    'BÖLÜM 1\n\nMine’nin ortadan kaybolduğu akşam, İstanbul’un üzerine yoğun bir sis çökmüştü. Sedat, evin kapısını açtığında içerideki sessizlik onu ürpertti.\n\nMasanın üzerinde yarım kalmış bir kahve fincanı ve açık bırakılmış bir kitap duruyordu. Hiçbir boğuşma izi yoktu.',
    'Yıllardır istihbarat teşkilatında görev yapan Sedat, bu kez profesyonel soğukkanlılığını koruyamıyordu. Çünkü kayıp olan, hayatında gerçekten sevdiği tek insandı.\n\nKaranlık ilişkiler ve eski dosyalar açıldıkça, gerçeğin en yakınındakilerden geldiğini fark edecekti.',
    'ARKA KAPAK\n\nTürk polisiyesinin modern klasiklerinden Sis ve Gece, aşk ile görev, sadakat ile ihanet arasındaki ince çizgide geçen nefes kesici bir romandır.'
  ],
  [
    'Masumiyet Müzesi', 'Orhan Pamuk', 'Türk Edebiyatı', '9789750826146', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789750826146-L.jpg',
    '1975 İstanbul’unda Kemal’in Füsun’a duyduğu saplantılı aşk ve biriktirdiği eşyalardan doğan müze.',
    'BÖLÜM 1\n\n"Hayatımın en mutlu anıymış, bilmiyordum." Bilseydim, bu mutluluğu koruyabilir, her şey de bambaşka gelişebilir miydi?\n\n1975 yılının bir bahar günü, nişanlanmak üzere olduğum Sibel’e bir çanta almak için girdiğim Şanzelize Butik’te Füsun’u gördüğüm an, bütün hayatımın yönü değişti.',
    'Aradan yıllar geçtiğinde, o günlere ait her bir küpeyi, sinema biletini, çay bardağını ve sigara izmaritini neden sakladığımı daha iyi anladım.\n\nİnsan sevdiğini kaybettiğinde, onu hatırlatan eşyalara sığınır ve zamanı onlarda dondurmaya çalışır.',
    'ARKA KAPAK\n\nNobel ödüllü yazar Orhan Pamuk’un başyapıtlarından Masumiyet Müzesi, 1970’lerden 2000’lere İstanbul yaşamını, sınıf farklarını ve unutulmaz bir aşkın hatıralarını eşyalar üzerinden anlatır.'
  ],
  [
    'Kar', 'Orhan Pamuk', 'Türk Edebiyatı', '9789750826153', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789750826153-L.jpg',
    'Yıllar sonra Türkiye’ye dönen şair Ka’nın karla kapanan Kars’ta geçirdiği üç gerilimli gün.',
    'BİRİNCİ BÖLÜM\n\nKars’a doğru yol alan otobüsün camları buz tutmuştu. Dışarıda yoğun kar yağıyor, akşamın alacakaranlığı ovayı yavaşça yutuyordu.\n\nAlmanya’da on iki yıl sürgünde yaşayan şair Ka, hem intihar eden genç kızlarla ilgili haber yapmak hem de eski aşkı İpek’i görmek için bu uzak şehre geliyordu.',
    'Şehre vardığında kar fırtınası bütün yolları kapatmıştı. Kars, dış dünyadan kopmuş, kendi içindeki çatışmalarla baş başa kalmış küçük bir sahneye dönüşmüştü.\n\nKa, defterine yeni şiirlerini yazarken, kendisini hiç beklemediği siyasi ve insani bir çıkmazın ortasında bulacaktı.',
    'ARKA KAPAK\n\nKar, kar yağışı altında dış dünyadan kopan bir Anadolu şehrinde, inanç, modernlik, aşk ve sanat üzerine yazılmış çarpıcı bir politik romandır.'
  ],
  [
    'Kırmızı Saçlı Kadın', 'Orhan Pamuk', 'Türk Edebiyatı', '9789750835605', 5, 5, 0,
    'https://covers.openlibrary.org/b/isbn/9789750835605-L.jpg',
    'Bir kuyu ustası ile çırağının kasaba kenarındaki kazısı ve kırmızı saçlı gizemli bir kadınla değişen kaderleri.',
    'BÖLÜM 1\n\nBabam ortadan kaybolduğunda lise çağındaydım ve yazar olma hayalleri kuruyordum. Harçlığımı çıkarmak için İstanbul dışındaki Öngören kasabasında bir kuyu ustasının yanında çıraklığa başladım.\n\nUstam Mahmut, toprağı dinlemeyi, suyun yerini sezme sanatını ve sabrı bilen sert ama bilge bir adamdı.',
    'Akşamları kasabaya inip çay bahçesinde oturduğumuzda, tiyatro kumpanyasında oynayan kırmızı saçlı kadınla göz göze geldim.\n\nO bakış, hem gençlik heyecanımı hem de yıllar sonra bile peşimi bırakmayacak bir vicdan yükünü beraberinde getirdi.',
    'ARKA KAPAK\n\nKırmızı Saçlı Kadın, Doğu ve Batı mitolojilerinden beslenerek baba-oğul ilişkisini, vicdanı ve ilk aşkın silinmez izlerini sade ve etkileyici bir dille işler.'
  ],
  [
    'Dokuzuncu Hariciye Koğuşu', 'Peyami Safa', 'Türk Edebiyatı', '9789754370492', 5, 5, 0,
    'https://covers.openlibrary.org/b/isbn/9789754370492-L.jpg',
    'On beş yaşındaki bir gencin bacağındaki ağır hastalıkla ve umutsuz aşkıyla verdiği içsel mücadele.',
    'BÖLÜM 1\n\nHastanelerin o keskin iyot ve ilaç kokusu, çocukluğumun en derin korkusuydu. Koridorlarda yankılanan ağır ayak sesleri, her seferinde yeni bir acının habercisi gibiydi.\n\nYedi yaşımdan beri bacağımdaki kemik hastalığıyla yaşıyor, doktorların söylediklerini anlamaya çalışıyordum.',
    'Yalnızca fiziksel acı değildi beni yıpratan; Nüzhet’e duyduğum karşılıksız ve çocuksu sevgi, kalbimi hastalığımdan çok daha fazla yoruyordu.\n\nGeceleri koğuşun tavanına bakıp iyileşeceğim günü beklerken, ruhum sessizce olgunlaşıyordu.',
    'ARKA KAPAK\n\nTürk edebiyatının en güçlü psikolojik romanlarından biri olan Dokuzuncu Hariciye Koğuşu, acı, yalnızlık ve yaşama tutunma arzusunu derin bir duyarlılıkla anlatır.'
  ],
  [
    'Fatih-Harbiye', 'Peyami Safa', 'Türk Edebiyatı', '9789754370515', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789754370515-L.jpg',
    'Doğu ve Batı kültürleri arasında bocalayan Neriman’ın Fatih’ten Harbiye’ye uzanan kimlik arayışı.',
    'BÖLÜM 1\n\nNeriman, Fatih’teki ahşap evlerinin cumbasından sokağı izlerken içini yine tanımlayamadığı bir sıkıntı kaplamıştı. Aynı saatler, aynı sesler, aynı mahalle...\n\nTramvaya binip Beyoğlu ve Harbiye’ye gittiğinde ise kendini bambaşka, parlak ve hızlı bir dünyanın içinde hissediyordu.',
    'Çocukluk aşkı Şinasi’nin dingin ve geleneksel dünyası ile Macit’in modern ve gösterişli çevresi arasında kalmıştı.\n\nAsıl soru iki semt arasında değil, kendi ruhunun neye ait olduğunda gizliydi.',
    'ARKA KAPAK\n\nFatih-Harbiye, Cumhuriyet’in ilk yıllarında Doğu-Batı çatışmasını ve kültürel dönüşümü genç bir kadının duygusal ikilemi üzerinden aktaran unutulmaz bir klasiktir.'
  ],
  [
    'Sodom ve Gomore', 'Yakup Kadri Karaosmanoğlu', 'Türk Edebiyatı', '9789754700169', 3, 3, 0,
    'https://covers.openlibrary.org/b/isbn/9789754700169-L.jpg',
    'Mütareke yıllarının işgal altındaki İstanbul’unda ahlaki çöküş ve Milli Mücadele bilincinin doğuşu.',
    'BÖLÜM 1\n\nİşgal altındaki İstanbul’da, Beyoğlu salonları her zamanki gibi şenlikli ve kaygısız görünüyordu. Oysa sokaklarda dolaşan yabancı üniformalar, şehrin onurunda derin yaralar açıyordu.\n\nNecdet, sevdiği kadın Leyla’nın işgal subaylarına duyduğu hayranlığı gördükçe büyük bir hayal kırıklığına sürüklendi.',
    'Bir yanda eğlence ve çıkar peşindeki çevreler, diğer yanda Anadolu’da başlayan direnişin umudu vardı.\n\nNecdet için bu çürümüşlükten kurtulmanın tek yolu, vicdanının sesini dinlemekti.',
    'ARKA KAPAK\n\nYakup Kadri’nin tarihi tanıklık niteliğindeki romanı Sodom ve Gomore, işgal İstanbul’unun toplumsal çözülüşünü keskin bir gözlem gücüyle gözler önüne serer.'
  ],
  [
    'Tütün Zamanı', 'Necati Cumalı', 'Türk Edebiyatı', '9789750702488', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789750702488-L.jpg',
    'Ege’nin Urla kasabasında tütün tarlalarında filizlenen Zeliş ve Cemal’in saf ve cesur aşkı.',
    'BÖLÜM 1\n\nTemmuz sıcağı Ege toprağını kavururken, tütün yaprakları sabahın serinliğinde tek tek toplanırdı. Zeliş, gün doğmadan uyanıp annesiyle tarlaya yürürken gökyüzü henüz kızıla çalıyordu.\n\nKöyün bütün gençleri gibi onun da hayatı tütünün mevsimine göre şekillenirdi.',
    'Cemal ile tarla yolunda karşılaştıkları her sabah, içindeki o sıcak ve cesur duygu biraz daha büyüyordu.\n\nAncak kasabanın katı kuralları ve ailesinin planları, iki gencin mutluluğu önünde büyük bir engel olacaktı.',
    'ARKA KAPAK\n\nTütün Zamanı, Ege doğasının kokusunu ve sıcaklığını satırlarına taşıyan, baskılara karşı sevginin gücünü savunan unutulmaz bir aşk romanıdır.'
  ],
  [
    'Körlük', 'José Saramago', 'Dünya Klasikleri', '9789750735806', 5, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789750735806-L.jpg',
    'Trafik ışığında bir adamın aniden kör olmasıyla başlayan ve bütün topluma yayılan beyaz körlük salgını.',
    'BÖLÜM 1\n\nSarı ışık yandı. Ön sıradaki arabalardan ikisi, kırmızı yanmadan önce kavşağı geçebilmek için hızlandı. Yeşil yandığında ise en öndeki araba yerinden kımıldamadı.\n\nArkadaki sürücüler korna çalmaya başladı ama şoför direksiyona yapışmış, panikle bağırıyordu: "Kör oldum! Hiçbir şey göremiyorum!"',
    'Bu sıradan bir karanlık değildi; gözlerinin önünde süt gibi bembeyaz bir boşluk vardı.\n\nKısa süre içinde doktorundan hastasına kadar herkes bu tuhaf salgına yakalandığında, uygarlık dediğimiz bütün kurallar birer birer çökmeye başladı.',
    'ARKA KAPAK\n\nNobel ödüllü José Saramago’nun başyapıtı Körlük, insan doğasının kırılganlığını, bencilliği ve karanlığın ortasındaki dayanışmayı sarsıcı bir alegoriyle anlatır.'
  ],
  [
    'Görmek', 'José Saramago', 'Dünya Klasikleri', '9789750735813', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789750735813-L.jpg',
    'Bir seçim günü halkın büyük çoğunluğunun boş oy kullanmasıyla sarsılan iktidar ve özgürlük sorgusu.',
    'BÖLÜM 1\n\nSeçim günü sağanak yağmur hiç dinmedi. Sandıklar açıldığında hükümet yetkilileri gördükleri sonuç karşısında donakaldı: Geçerli oyların büyük çoğunluğu bembeyaz ve boştu.\n\nHalk, sessiz ama son derece etkili bir tepki göstermişti.',
    'Ne bir protesto yürüyüşü vardı ne de sokakta slogan atan kalabalıklar. Ancak bu sessiz itaatsizlik, iktidar sahiplerini büyük bir paniğe sürükledi.\n\nKörlük romanından tanıdığımız doktorun karısı, bu yeni oyunun da merkezine çekilecekti.',
    'ARKA KAPAK\n\nGörmek, Körlük’ün devamı niteliğinde olup demokrasi, otorite ve bireyin sessiz direnişi üzerine düşündürücü ve ironik bir başyapıttır.'
  ],
  [
    'Bin Muhteşem Güneş', 'Khaled Hosseini', 'Dünya Klasikleri', '9789752894969', 5, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789752894969-L.jpg',
    'Savaşın yıktığı Afganistan’da kaderleri birleşen Meryem ve Leyla’nın dayanışma ve umut öyküsü.',
    'BÖLÜM 1\n\nMeryem, beş yaşındayken "harami" kelimesini ilk kez duyduğunda ne anlama geldiğini bilmiyordu. Yalnızca annesinin sesindeki acıyı ve bakışlarındaki uzaklığı hissetmişti.\n\nHerat’ın dışındaki küçük kerpiç evde, babasının haftada bir yaptığı ziyaretleri bekleyerek büyüdü.',
    'Yıllar sonra Kabil’de kendisinden çok genç olan Leyla ile aynı evi paylaşmak zorunda kaldığında, aralarındaki sessiz mesafe zamanla sarsılmaz bir kız kardeşliğe dönüşecekti.\n\nSavaş her şeyi yıkabilir ama insanın birbirine tutunma iradesini kolayca silemez.',
    'ARKA KAPAK\n\nKhaled Hosseini’nin ikinci başyapıtı Bin Muhteşem Güneş, kadınların direncini, fedakârlığını ve sevginin karanlığı yenen gücünü gözler önüne serer.'
  ],
  [
    'Veronika Ölmek İstiyor', 'Paulo Coelho', 'Dünya Klasikleri', '9789750700118', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789750700118-L.jpg',
    'Hayatını anlamsız bulan genç bir kadının, bir akıl hastanesinde yeniden yaşamayı öğrenmesi.',
    'BÖLÜM 1\n\nVeronika, 11 Kasım 1997 günü sonunda ölmeye karar verdi. Her şey sıradandı: Düzenli bir işi, onu seven bir ailesi ve sakin bir odası vardı.\n\nAncak içindeki derin boşluk, onu her sabah aynı anlamsız döngüye uyanmaktan bıktırmıştı.',
    'Gözlerini açtığında kendini Villette adlı bir akıl hastanesinde buldu. Doktor, kalbinin ağır hasar gördüğünü ve yalnızca birkaç günlük ömrü kaldığını söylediğinde, Veronika ilk kez gerçekten nefes almak istedi.\n\nÖlümün eşiğinde, daha önce hiç tanımadığı bir özgürlük duygusuyla karşılaştı.',
    'ARKA KAPAK\n\nPaulo Coelho, Veronika Ölmek İstiyor’da normallik ve delilik kavramlarını sorgularken, her yeni günün aslında büyük bir armağan olduğunu hatırlatır.'
  ],
  [
    'Çanlar Kimin İçin Çalıyor', 'Ernest Hemingway', 'Dünya Klasikleri', '9789752201484', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789752201484-L.jpg',
    'İspanya İç Savaşı sırasında bir köprüyü havaya uçurmakla görevlendirilen Robert Jordan’ın üç günü.',
    'BÖLÜM 1\n\nRobert Jordan, çam iğneleriyle kaplı toprağın üzerinde yüzükoyun yatıyor, çenesini kavuşturduğu kollarına dayamış ilerideki vadiyi izliyordu.\n\nRehberi yaşlı Anselmo, sessizce köprüyü ve nöbetçileri işaret etti. Görev açık, zaman ise son derece kısıtlıydı.',
    'Dağlardaki gerilla kampında geçen birkaç gün, Jordan için yalnızca bir askeri operasyon değildi.\n\nMaria ile tanıştığında, savaşın acımasızlığının ortasında bir ömre bedel olabilecek yoğun bir sevgiyi tadacaktı.',
    'ARKA KAPAK\n\nHemingway’in savaş edebiyatındaki zirvelerinden Çanlar Kimin İçin Çalıyor, görev, cesaret, aşk ve insanlık dayanışmasını sade ama sarsıcı bir üslupla anlatır.'
  ],
  [
    'Silahlara Veda', 'Ernest Hemingway', 'Dünya Klasikleri', '9789752201491', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789752201491-L.jpg',
    'Birinci Dünya Savaşı İtalya cephesinde ambulans şoförü Frederic Henry ile hemşire Catherine’in aşkı.',
    'BÖLÜM 1\n\nO yaz sonu, dağların arkasındaki ovaya ve nehre bakan bir köydeki evde kaldık. Nehir yatağındaki çakıl taşları güneşin altında beyaz ve kuru duruyordu.\n\nYolun üzerinden askerler, cephaneler ve toz bulutları hiç eksilmiyordu.',
    'Cephedeki soğuk gerçeklik ile İngiliz hemşire Catherine Barkley’nin yanında bulduğu huzur birbirine tamamen zıttı.\n\nSavaşın anlamsızlığı karşısında, iki genç insan kendilerine ait küçük bir barış sığınağı kurmaya çalışıyordu.',
    'ARKA KAPAK\n\nErnest Hemingway’in kendi cephe deneyimlerinden esinlenerek yazdığı Silahlara Veda, savaşın yıkıcılığı ile aşkın kırılgan güzelliğini karşı karşıya getirir.'
  ],
  [
    'Olağanüstü Bir Gece', 'Stefan Zweig', 'Dünya Klasikleri', '9786053326076', 5, 5, 0,
    'https://covers.openlibrary.org/b/isbn/9786053326076-L.jpg',
    'Duyarsızlaşmış zengin bir adamın Viyana’da tek bir gecede yaşadığı vicdani ve ruhsal uyanış.',
    'BÖLÜM 1\n\nİnsan hayatının bütün dengesi bazen tek bir tesadüfle sarsılabilir. Yıllar boyunca hiçbir şeye gerçekten üzülmeden, hiçbir şeye tutkuyla bağlanmadan konforlu bir hayat sürmüştüm.\n\nAncak o haziran gecesi Prater’deki at yarışlarında yaşanan küçük bir olay, ruhumdaki buzları kırdı.',
    'İlk kez kendi konforlu kabuğumun dışına çıkıp öteki insanların acısını ve sevincini derinden hissettim.\n\nO gece sabaha karşı eve dönerken artık eski adam değildim.',
    'ARKA KAPAK\n\nStefan Zweig’ın ustaca ördüğü Olağanüstü Bir Gece, duygusuz bir burjuvanın yeniden insan olmayı ve empati kurmayı keşfettiği unutulmaz bir uzun öyküdür.'
  ],
  [
    'Korku', 'Stefan Zweig', 'Dünya Klasikleri', '9786053326083', 5, 5, 0,
    'https://covers.openlibrary.org/b/isbn/9786053326083-L.jpg',
    'Irene Wagner’in tek bir hata yüzünden şantaj ve vicdan azabı sarmalına sürüklenmesi.',
    'BÖLÜM 1\n\nIrene, sevgilisinin evinden çıkarken merdivenlerde yabancı bir kadınla karşılaştı. Kadının keskin ve alaycı bakışları, Irene’in bütün huzurunu o an yerle bir etti.\n\nKısa süre sonra başlayan şantaj, güvenli ve düzenli evlilik hayatını bir kâbusa çevirdi.',
    'Kapı her çaldığında, kocası her sustuğunda yüreği ağzına geliyordu. Korku, artık dışarıdaki bir tehlikeden çok kendi zihninin yarattığı dev bir gölgeye dönüşmüştü.\n\nBu sarmaldan kurtulmanın tek yolu, gerçekle yüzleşmekti.',
    'ARKA KAPAK\n\nStefan Zweig’ın psikolojik gerilim ustalığını sergilediği Korku, suçluluk duygusunun insan ruhunu nasıl ele geçirebileceğini nefes kesen bir tempoyla anlatır.'
  ],
  [
    'Amok Koşucusu', 'Stefan Zweig', 'Dünya Klasikleri', '9786053326090', 5, 5, 0,
    'https://covers.openlibrary.org/b/isbn/9786053326090-L.jpg',
    'Güney denizlerinden dönen bir geminin güvertesinde, yabancı bir doktorun saplantılı itirafı.',
    'BÖLÜM 1\n\nMart ayında Napoli’ye doğru yol alan büyük buharlı gemide, herkes güverteyi terk ettikten sonra karanlıkta tek başına oturan bir adamla karşılaştım.\n\nSesi titriyor, elleri karanlıkta huzursuzca hareket ediyordu: "Anlatmam gerek, yoksa bu yükle karaya çıkamam."',
    'Uzak Doğu’da yalnızlık içinde görev yaparken, yardım istemek için kapısını çalan gururlu bir kadına karşı duyduğu takıntı, hayatını tamamen altüst etmişti.\n\nOnun hikâyesi, tıpkı kontrolünü yitirip koşan bir "amok" gibi durdurulamaz bir trajediye dönüşmüştü.',
    'ARKA KAPAK\n\nZweig’ın en çarpıcı uzun öykülerinden Amok Koşucusu, bastırılmış tutkuların ve gururun insanı sürüklediği çılgınlığı etkileyici bir atmosferde sunar.'
  ],
  [
    'Martin Eden', 'Jack London', 'Dünya Klasikleri', '9786053609476', 5, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9786053609476-L.jpg',
    'Genç denizci Martin Eden’in sevdiği kadına layık olmak için verdiği amansız edebiyat ve yükselme mücadelesi.',
    'BÖLÜM 1\n\nGeniş omuzlu, güneşten yanmış yüzlü genç denizci, şık evin salonuna girdiğinde halının üzerinde yürümekten bile çekiniyordu. Duvardaki tablolar, piyano ve kitap rafları ona bambaşka bir dünyanın kapılarını açmıştı.\n\nRuth ile tanıştığı o akşam, hayatında ilk kez öğrenme ve kendini aşma tutkusuyla tutuştu.',
    'Geceler boyu uykusuz kalıp kütüphanelerden aldığı kitapları okudu, dilbilgisi çalıştı ve durmadan hikâyeler yazdı.\n\nYayıncılardan üst üste ret mektupları gelse de Martin Eden’in içindeki ateş kolay kolay sönmeyecekti.',
    'ARKA KAPAK\n\nJack London’ın yarı otobiyografik başyapıtı Martin Eden, emek, sınıf farkları, sanat tutkusu ve şöhretin getirdiği yalnızlık üzerine yazılmış en güçlü romanlardandır.'
  ],
  [
    'Vahşetin Çağrısı', 'Jack London', 'Dünya Klasikleri', '9786053609483', 5, 5, 0,
    'https://covers.openlibrary.org/b/isbn/9786053609483-L.jpg',
    'Sıcak Kaliforniya’dan Alaska’nın buzullarına kaçırılan kızak köpeği Buck’ın hayatta kalma mücadelesi.',
    'BÖLÜM 1\n\nBuck gazete okumuyordu; okusaydı, sarı madenin peşindeki binlerce insanın kuzeye akın ettiğini ve güçlü köpeklerin ne kadar değer kazandığını bilirdi.\n\nYargıç Miller’ın geniş bahçesinde rahat bir hayat sürerken, bir gece ihanete uğrayıp Kuzey’in sert kışına gönderildi.',
    'Kırbaç ve diş kanununun geçerli olduğu karla kaplı topraklarda Buck, kısa sürede eski uysallığını geride bıraktı.\n\nİçinde yüzlerce yıldır uyuyan ilkel içgüdü, vahşi ormanın çağrısıyla yeniden uyanıyordu.',
    'ARKA KAPAK\n\nJack London’ın klasik eseri Vahşetin Çağrısı, doğa ile uygarlık arasındaki çatışmayı unutulmaz bir köpeğin gözünden soluksuz bir macerayla anlatır.'
  ],
  [
    'Beyaz Diş', 'Jack London', 'Dünya Klasikleri', '9786053609490', 5, 5, 0,
    'https://covers.openlibrary.org/b/isbn/9786053609490-L.jpg',
    'Vahşi doğada doğan kurt-köpek kırması Beyaz Diş’in acımasız dünyadan sevgiyle evcilleşmeye uzanan hikâyesi.',
    'BÖLÜM 1\n\nDonmuş nehrin iki yakasındaki kara çam ormanı, kuzey rüzgârının altında ağır ve sessiz duruyordu. Beyazlık her yeri kaplamış, yaşamın bütün izlerini gizlemişti.\n\nBu soğuk ve acımasız topraklarda dünyaya gelen küçük kurt yavrusu, hayatta kalmak için önce güçlü olmayı öğrenmek zorundaydı.',
    'İnsanlarla karşılaştığında gördüğü sertlik, onu içine kapanık ve saldırgan bir savaşçıya dönüştürdü.\n\nTa ki karşısına kendisine ilk kez şefkatle yaklaşan bir el çıkana dek.',
    'ARKA KAPAK\n\nVahşetin Çağrısı’nın tersine bir yolculuk sunan Beyaz Diş, vahşi doğadan insan dünyasına, öfkeden sevgiye ve sadakate uzanan dokunaklı bir başyapıttır.'
  ],
  [
    'Siddhartha', 'Hermann Hesse', 'Felsefe & Düşünce', '9789750738616', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789750738616-L.jpg',
    'Brahman oğlu Siddhartha’nın gerçek bilgeliği ve iç huzuru bulmak için çıktığı uzun ruhsal yolculuk.',
    'BÖLÜM 1\n\nEvin gölgesinde, güneşli nehir kıyısında ve kayıkların yanında büyüdü genç Siddhartha. Herkes onu zekâsı, edebi ve bilgisiyle gelecekte büyük bir bilge olarak görüyordu.\n\nAncak ruhunun derinliklerinde, kutsal metinlerin bile dolduramadığı bir arayış ve huzursuzluk vardı.',
    'Dostu Govinda ile birlikte babasının evini terk edip ormana, Samanaların arasına katıldığında aradığı yanıtın öğretilerde değil, doğrudan yaşamın kendisinde olduğunu keşfedecekti.\n\nNehir akmaya devam ederken, Siddhartha dinlemeyi öğreniyordu.',
    'ARKA KAPAK\n\nNobel ödüllü Hermann Hesse’nin zamansız eseri Siddhartha, Doğu felsefesinin dinginliğiyle insanın kendini bulma yolculuğunu şiirsel bir dille anlatır.'
  ],
  [
    'Bozkırkurdu', 'Hermann Hesse', 'Felsefe & Düşünce', '9789750738623', 4, 4, 0,
    'https://covers.openlibrary.org/b/isbn/9789750738623-L.jpg',
    'Toplumdan kopmuş aydın Harry Haller’in içindeki insan ve kurt doğası arasında yaşadığı çatışma.',
    'BÖLÜM 1\n\nHarry Haller, kentte kimsenin pek tanımadığı, geceleri kitaplarının arasına gömülen, gündüzleri ise mesafeli yürüyüşlere çıkan yalnız bir adamdı.\n\nKendini hem uygar bir insan hem de özgürlüğüne düşkün vahşi bir bozkırkurdu olarak hissediyordu.',
    'Bir akşam sisli bir sokakta karşısına çıkan gizemli bir adam, eline küçük bir kitapçık tutuşturdu: "Sadece deliler için."\n\nBu gece, Harry’nin bütün alışkanlıklarını ve kendi benliğine dair yargılarını ters yüz edecekti.',
    'ARKA KAPAK\n\nHermann Hesse’nin en derin psikolojik romanı Bozkırkurdu, modern bireyin yalnızlığını, kimlik parçalanmasını ve içsel özgürlük arayışını cesurca işler.'
  ],

  // === 113'TEN 150'YE TAMAMLAYAN 37 YENİ ESER ===
  [
    'Solaris', 'Stanisław Lem', 'Bilim Kurgu', '9789754705607', 2, 2, 12,
    'https://covers.openlibrary.org/b/isbn/9789754705607-L.jpg',
    'Okyanusla kaplı gizemli Solaris gezegenindeki araştırma istasyonunda yaşanan zihinsel yüzleşmeler.',
    'SAYFA 1 — YÖRÜNGEDEKİ İSTASYON\n\nPsikolog Kris Kelvin, uzay kapsülünden Solaris istasyonuna geçtiğinde karşılaştığı sessizlik ve terk edilmişlik duygusu onu hemen tedirgin etti. Bilim insanları yıllardır bu canlı okyanusu anlamaya çalışıyordu.\n\nAncak istasyon koridorlarında hiçbir şey beklediği gibi değildi.',
    'SAYFA 2 — OKYANUSUN AYNASI\n\nSolaris’in yüzeyi yalnızca kimyasal bir yapı değil, insanların en derin anılarını ve bastırılmış duygularını dışa vuran dev bir zihin gibiydi.\n\nKelvin, uzayın derinliklerinde aslında kendi vicdanıyla yüzleşmek zorunda kalacaktı.',
    'ARKA KAPAK\n\nBilim kurgu edebiyatının felsefi başyapıtlarından Solaris, insanın bilinmeyeni anlama çabasını ve kendi zihninin sınırlarını etkileyici bir atmosferde sorgular.'
  ],
  [
    'Mülksüzler', 'Ursula K. Le Guin', 'Bilim Kurgu', '9789753420298', 2, 2, 15,
    'https://covers.openlibrary.org/b/isbn/9789753420298-L.jpg',
    'İkiz gezegenler Anarres ve Urras arasında seyahat eden fizikçi Shevek’in özgürlük arayışı.',
    'SAYFA 1 — DUVARIN İKİ YANI\n\nBir duvar vardı. Diğer bütün duvarlar gibi iki anlamlıydı; neyin içeride neyin dışarıda olduğu hangi taraftan baktığınıza bağlıydı.\n\nShevek, duvarları yıkmak ve iki farklı toplum arasında bir köprü kurmak için yola çıktı.',
    'SAYFA 2 — YOKSULLUK VE ÖZGÜRLÜK\n\nÇorak ama eşitlikçi bir aydan, zengin ama keskin sınıf farklarıyla bölünmüş bir dünyaya adım atmak, Shevek’in bütün inançlarını sınayacaktı.\n\nZaman kuramı üzerine yaptığı çalışma, bu iki dünyanın kaderini değiştirecek güce sahipti.',
    'ARKA KAPAK\n\nUrsula K. Le Guin’in ödüllü romanı Mülksüzler, ütopya ile distopya arasındaki ince çizgiyi, özgürlüğü ve paylaşımı derinlikli bir kurguyla ele alır.'
  ],
  [
    'Karanlığın Sol Eli', 'Ursula K. Le Guin', 'Bilim Kurgu', '9789753420303', 2, 2, 14,
    'https://covers.openlibrary.org/b/isbn/9789753420303-L.jpg',
    'Buzullarla kaplı Kış gezegenine gönderilen bir elçinin kültürlerarası güven ve dostluk sınavı.',
    'SAYFA 1 — BUZUL DÜNYASI\n\nGethen gezegeninde yılın neredeyse tamamı dondurucu kış koşullarında geçerdi. Dünyalı elçi Genly Ai, bu soğuk ve yabancı toplumda diplomatik bir görev yürütüyordu.\n\nKarşısındaki insanların düşünce biçimini anlamak, soğuğa dayanmaktan daha zordu.',
    'SAYFA 2 — BUZUN ÜZERİNDEKİ YOLCULUK\n\nSiyasi entrikaların ortasında kalan Genly Ai ile sürgün edilmiş bir vezir, hayatta kalmak için uçsuz bucaksız buzulları birlikte aşmak zorunda kalır.\n\nFarklılıklar, ortak zorluklar karşısında silinip gider.',
    'ARKA KAPAK\n\nModern bilim kurgunun köşe taşlarından Karanlığın Sol Eli, önyargıların ötesinde kurulan insan bağlarını ve empatinin gücünü anlatır.'
  ],
  [
    'Androidler Elektrikli Koyun Düşler mi?', 'Philip K. Dick', 'Bilim Kurgu', '9786053755265', 2, 2, 19,
    'https://covers.openlibrary.org/b/isbn/9786053755265-L.jpg',
    'İnsan ile yapay zekâyı ayırt etmenin zorlaştığı bir gelecekte empati ve kimlik sorgusu.',
    'SAYFA 1 — TOZLU SABAH\n\nRuh hali organının verdiği neşeli sinyalle uyanan Rick Deckard, pencereden San Francisco’nun küllerle kaplı gökyüzüne baktı.\n\nArtık gerçek hayvanlar o kadar nadirdi ki, elektrikli bir koyun beslemek bile insanların statüsünü belirliyordu.',
    'SAYFA 2 — EMPATİ TESTİ\n\nBir ödül avcısı olarak görevi, insanlardan ayırt edilemeyen kaçak androidleri bulmaktı. Ancak her yeni karşılaşma, Deckard’ı "insan olmak tam olarak nedir?" sorusuna biraz daha yaklaştırdı.',
    'ARKA KAPAK\n\nBlade Runner filmine ilham veren bu klasik bilim kurgu romanı, yapay zekâ, empati ve gerçeklik algısı üzerine sarsıcı bir sorgulama sunar.'
  ],
  [
    'Yüksek Şatodaki Adam', 'Philip K. Dick', 'Bilim Kurgu', '9786053755272', 2, 2, 11,
    'https://covers.openlibrary.org/b/isbn/9786053755272-L.jpg',
    'İkinci Dünya Savaşı’nın farklı sonuçlandığı alternatif bir tarih kurgusu.',
    'SAYFA 1 — ALTERNATİF DÜNYA\n\nPasifik kıyılarına bakan küçük bir antika dükkânında, eski Amerikan kültüründen kalma eşyalar büyük ilgi görüyordu. Savaşın kaybedildiği bu dünyada, gündelik hayat bambaşka kurallarla işliyordu.\n\nAncak elden ele dolaşan yasaklı bir kitap, herkesin bildiği tarihin aksini anlatıyordu.',
    'SAYFA 2 — GERÇEĞİN İZİNDE\n\nSıradan insanların küçük kararları ve sakladıkları umutlar, kurulu düzenin duvarlarında çatlaklar oluşturmaya başladı.\n\nYüksek şatoda yaşayan yazarın kim olduğunu öğrenmek, gerçeğe ulaşmanın ilk adımıydı.',
    'ARKA KAPAK\n\nAlternatif tarih türünün öncü eserlerinden Yüksek Şatodaki Adam, tarihin kırılma noktalarını ve kurgu ile gerçeklik arasındaki bağı ustalıkla işler.'
  ],
  [
    'Vakıf ve İmparatorluk', 'Isaac Asimov', 'Bilim Kurgu', '9786053755289', 2, 2, 16,
    'https://covers.openlibrary.org/b/isbn/9786053755289-L.jpg',
    'Vakıf’ın gerilemekte olan Galaktik İmparatorluk ve beklenmedik bir tehditle sınavı.',
    'SAYFA 1 — SON SAVAŞ HAZIRLIĞI\n\nGalaktik İmparatorluk eski ihtişamını yitirmiş olsa da hâlâ devasa filolara sahipti. Kenar bölgedeki küçük ama bilimsel açıdan güçlü Vakıf, bu büyük güçle karşı karşıya kalmak üzereydi.\n\nPsikotarih denklemleri, krizin yaklaştığını haber veriyordu.',
    'SAYFA 2 — ÖNGÖRÜLEMEYEN FAKTÖR\n\nHer şey matematiksel hesaplara göre ilerlerken, tarihin akışını tek başına değiştirebilen gizemli bir figür ortaya çıktı.\n\nBu kez planlar, yalnızca istatistikle değil insan zekâsıyla kurtarılmak zorundaydı.',
    'ARKA KAPAK\n\nVakıf üçlemesinin ikinci kitabı, bilimin ve stratejinin kaba güce karşı verdiği amansız mücadeleyi sürükleyici bir dille devam ettirir.'
  ],
  [
    'İkinci Vakıf', 'Isaac Asimov', 'Bilim Kurgu', '9786053755296', 2, 2, 15,
    'https://covers.openlibrary.org/b/isbn/9786053755296-L.jpg',
    'Galaksinin gizli bir köşesinde psikotarih planını koruyan İkinci Vakıf’ın arayışı.',
    'SAYFA 1 — GİZLİ DÜZEN\n\nHari Seldon, karanlık çağları kısaltmak için yalnızca bir değil, iki vakıf kurmuştu. İlki fizik bilimleri üzerine odaklanırken, ikincisi zihin bilimleri ve gölgeler içinde çalışıyordu.\n\nKimse İkinci Vakıf’ın nerede olduğunu bilmiyordu.',
    'SAYFA 2 — ZİHİNLERİN SATRANCI\n\nGalaksinin farklı ucundan gelen araştırmacılar, bu gizli merkezi bulmak için ipuçlarını birleştirmeye başladı. En büyük savaş, uzay gemileri arasında değil zihinlerin içinde yaşanıyordu.',
    'ARKA KAPAK\n\nAsimov’un efsanevi üçlemesini tamamlayan İkinci Vakıf, zekâ oyunları ve beklenmedik ters köşeleriyle unutulmaz bir final sunar.'
  ],
  [
    'Marslı', 'Andy Weir', 'Bilim Kurgu', '9786053754473', 2, 2, 26,
    'https://covers.openlibrary.org/b/isbn/9786053754473-L.jpg',
    'Mars’ta tek başına mahsur kalan astronot Mark Watney’nin bilim ve mizahla hayatta kalma çabası.',
    'SAYFA 1 — SOL 6\n\nBüyük bir kum fırtınasının ardından gözlerimi açtığımda ekibin geri kalanı çoktan gezegeni terk etmişti. İletişim anteni kırılmış, yaşam alanım hasar görmüştü.\n\nElimde sınırlı miktarda yiyecek, biraz botanik bilgisi ve bolca sorun vardı.',
    'SAYFA 2 — BİLİMİN GÜCÜ\n\nUmutsuzluğa kapılmak yerine hesap yapmaya başladım. Su üretmek, toprağı verimli hale getirmek ve Dünya’yla yeniden iletişim kurmak için her küçük ayrıntıyı çözmem gerekiyordu.\n\nPes etmediğim sürece hâlâ bir şansım vardı.',
    'ARKA KAPAK\n\nSürükleyici temposu ve pratik bilimsel çözümleriyle Marslı, insanın yaratıcılığını ve yaşama tutunma iradesini kutlayan modern bir bilim kurgu klasiğidir.'
  ],
  [
    'Dune Mesihi', 'Frank Herbert', 'Bilim Kurgu', '9786053755302', 2, 2, 18,
    'https://covers.openlibrary.org/b/isbn/9786053755302-L.jpg',
    'Paul Atreides’in imparatorluk tacının getirdiği ağır sorumluluk ve siyasi komplolarla yüzleşmesi.',
    'SAYFA 1 — İMPARATORLUĞUN AĞIRLIĞI\n\nArrakis’teki büyük zaferin üzerinden on iki yıl geçmişti. Çöl gezegeni artık evrenin siyasi merkeziydi ve Paul Atreides’in adı galaksinin her köşesinde anılıyordu.\n\nAncak mutlak güç, beraberinde derin bir yalnızlık ve bitmeyen komplolar getirdi.',
    'SAYFA 2 — GELECEĞİ GÖRMEK\n\nGeleceği görebilmek her zaman bir armağan değildi; bazen kaçınılmaz sonuçları önceden bilmek en ağır yüke dönüşürdü.\n\nPaul, hem sevdiklerini korumak hem de kendi kurduğu düzenin yıkıcı etkilerini durdurmak zorundaydı.',
    'ARKA KAPAK\n\nDune efsanesinin ikinci kitabı, liderlik, kehanet ve gücün bedeli üzerine derin ve çarpıcı bir devam romanıdır.'
  ],
  [
    'Harry Potter ve Ateş Kadehi', 'J. K. Rowling', 'Fantastik Edebiyat', '9789750802966', 2, 2, 25,
    'https://covers.openlibrary.org/b/isbn/9789750802966-L.jpg',
    'Hogwarts’ta düzenlenen Üçbüyücü Turnuvası ve Harry’nin beklenmedik biçimde yarışmaya seçilmesi.',
    'SAYFA 1 — BÜYÜK TURNUVA\n\nYeni eğitim yılı başlarken Hogwarts Şatosu’nda alışılmadık bir heyecan vardı. Yüzyıllardır yapılmayan Üçbüyücü Turnuvası için iki yabancı büyücülük okulunun öğrencileri şatoya konuk oluyordu.\n\nAteş Kadehi’nin önüne yaklaşan herkes, şampiyon olmanın hayalini kuruyordu.',
    'SAYFA 2 — DÖRDÜNCÜ İSİM\n\nSeçim gecesi kadehten üç isim çıktıktan sonra alevler yeniden kızıla döndü ve dördüncü bir parşömen havaya fırladı.\n\nBüyük Salon’daki sessizliği bozan o isim, Harry’nin bütün yılını değiştirecekti.',
    'ARKA KAPAK\n\nDostluk, cesaret ve büyücülük dünyasının en büyük sınavları... Ateş Kadehi, serinin karanlık ve sürükleyici dönüşümünün kapısını aralar.'
  ],
  [
    'Harry Potter ve Zümrüdüanka Yoldaşlığı', 'J. K. Rowling', 'Fantastik Edebiyat', '9789750806452', 2, 2, 22,
    'https://covers.openlibrary.org/b/isbn/9789750806452-L.jpg',
    'Büyücülük dünyasında gerçeği savunmak için kurulan gizli topluluk ve Hogwarts’taki direniş.',
    'SAYFA 1 — SİSLİ YAZ AKŞAMI\n\nSıcak bir ağustos akşamında Privet Drive sokakları her zamankinden daha sessizdi. Harry, arkadaşlarından haber alamamanın verdiği huzursuzlukla gökyüzünü izliyordu.\n\nYaklaşan soğuk ve karanlık, yalnızca havanın değiştiğini değil, büyük bir tehlikenin geldiğini de haber veriyordu.',
    'SAYFA 2 — GİZLİ DERSLER\n\nResmi makamlar gerçeği görmezden gelirken, öğrenciler kendilerini korumayı öğrenmek için gizli bir çalışma grubu kurarlar.\n\nBirlikte öğrenmek ve dayanışma içinde durmak, en karanlık zamanlarda bile umudu canlı tutar.',
    'ARKA KAPAK\n\nHarry Potter serisinin beşinci kitabı, önyargılara karşı gerçeği savunmanın ve dostluğa güvenmenin gücünü soluksuz bir macera ile anlatır.'
  ],
  [
    'Harry Potter ve Melez Prens', 'J. K. Rowling', 'Fantastik Edebiyat', '9789750809958', 2, 2, 21,
    'https://covers.openlibrary.org/b/isbn/9789750809958-L.jpg',
    'Eski bir iksir kitabının sırları ve Voldemort’un geçmişine uzanan tehlikeli yolculuk.',
    'SAYFA 1 — ESKİ İKSİR KİTABI\n\nAltıncı sınıfta Harry’nin eline geçen yıpranmış bir ders kitabı, kenar boşluklarına düşülmüş şaşırtıcı notlarla doluydu. "Melez Prens’in malıdır" yazısı, kimliği bilinmeyen bir yazarın izini taşıyordu.\n\nAynı dönemde Dumbledore ile yapılan özel dersler de giderek önem kazandı.',
    'SAYFA 2 — GEÇMİŞİN İZLERİ\n\nDüşünüselin derinliklerine yapılan her yolculuk, karanlık geçmişin yeni bir parçasını aydınlatıyordu.\n\nGeleceği kurtarmanın anahtarı, geçmişteki o küçük ama belirleyici sırları anlamaktan geçiyordu.',
    'ARKA KAPAK\n\nGizemlerin birer birer çözüldüğü, büyük finale giden kapının aralandığı Melez Prens, serinin en duygusal ve gerilimli halkalarından biridir.'
  ],
  [
    'Şark Ekspresinde Cinayet', 'Agatha Christie', 'Polisiye & Gizem', '9789754050011', 2, 2, 16,
    'https://covers.openlibrary.org/b/isbn/9789754050011-L.jpg',
    'İstanbul’dan kalkan tarihi trende kar fırtınası sırasında çözülen kusursuz polisiye bilmece.',
    'SAYFA 1 — SİRKECİ’DEN HAREKET\n\nKış akşamının serinliğinde Sirkeci Garı’ndan ayrılan ünlü trenin sıcak vagonlarında bambaşka hayatlar yan yana yol alıyordu.\n\nDedektif Hercule Poirot, sakin bir yolculuk yapacağını düşünürken Balkanlar’da bastıran tipi bütün planları değiştirdi.',
    'SAYFA 2 — KAPALI VAGONDA SORUŞTURMA\n\nTren raylar üzerinde hareketsiz kaldığında, kimsenin dışarıdan gelemeyeceği bu dar alanda gerçeği ortaya çıkarmak yalnızca dikkatli bir gözleme ve kusursuz bir mantığa bağlıydı.',
    'ARKA KAPAK\n\nAgatha Christie’nin zamansız başyapıtı, zekice kurgulanmış ipuçları ve unutulmaz finaliyle polisiye okurları için eşsiz bir klasiktir.'
  ],
  [
    'Cinayet Alfabesi', 'Agatha Christie', 'Polisiye & Gizem', '9789754050028', 2, 2, 14,
    'https://covers.openlibrary.org/b/isbn/9789754050028-L.jpg',
    'Alfabetik sırayla gönderilen mektuplarla Poirot’ya meydan okuyan gizemli bir rakip.',
    'SAYFA 1 — İLK MEKTUP\n\nZarfın içinden çıkan sade kâğıtta yalnızca bir tarih ve bir şehir adı yazılıydı. İmza olarak da üç basit harf bırakılmıştı: A.B.C.\n\nPoirot, bu mektubun sıradan bir şaka olmadığını ilk bakışta anladı.',
    'SAYFA 2 — SİSTEMLİ OYUN\n\nHer yeni harf ve her yeni şehir, görünürde birbirinden bağımsız hayatları aynı karanlık örüntü içinde birleştiriyordu.\n\nBu alfabenin sırrını çözmek için kalıpların dışına çıkmak gerekecekti.',
    'ARKA KAPAK\n\nHercule Poirot’nun en ünlü vakalarından Cinayet Alfabesi, akıl oyunları ve yüksek temposuyla okuru son ana kadar merakta bırakır.'
  ],
  [
    'Ve Perde İndi', 'Agatha Christie', 'Polisiye & Gizem', '9789754050035', 2, 2, 13,
    'https://covers.openlibrary.org/b/isbn/9789754050035-L.jpg',
    'Hercule Poirot ve Yüzbaşı Hastings’in yıllar sonra aynı malikânede bir araya geldiği son vaka.',
    'SAYFA 1 — STYLES MALİKÂNESİNE DÖNÜŞ\n\nİlk davalarını çözdükleri o eski kır evine yıllar sonra geri dönmek, Hastings için hem nostaljik hem de hüzünlüydü.\n\nPoirot fiziksel olarak yorulmuş olsa da keskin zekâsından hiçbir şey kaybetmemişti.',
    'SAYFA 2 — GÖRÜNMEYEN RAKİP\n\nBu kez karşılarında açık bir iz bırakan bir suçlu değil, insanların zayıflıklarını sessizce yönlendiren görünmez bir akıl vardı.\n\nBüyük dedektifin son oyunu, aynı zamanda en zor sınavı olacaktı.',
    'ARKA KAPAK\n\nAgatha Christie’nin efsanevi dedektifi Hercule Poirot’ya veda ettiği bu unutulmaz roman, polisiye edebiyat tarihinin en sarsıcı finallerinden birine sahiptir.'
  ],
  [
    'Kayıp Sembol', 'Dan Brown', 'Polisiye & Gizem', '9789752111813', 2, 2, 17,
    'https://covers.openlibrary.org/b/isbn/9789752111813-L.jpg',
    'Robert Langdon’un Washington’un tarihi yapıları ve gizli sembolleri arasında geçen on iki saati.',
    'SAYFA 1 — DAVET\n\nSymbology profesörü Robert Langdon, yakın bir dostundan gelen acil konferans daveti üzerine başkente ulaştığında, sıradan bir akşam konuşması yapacağını sanıyordu.\n\nAncak büyük kubbenin altında karşılaştığı işaret, çok eski bir sırrın başlangıcıydı.',
    'SAYFA 2 — KADİM ŞİFRELER\n\nKütüphanelerin arşivlerinde, anıtların geometrisinde ve unutulmuş elyazmalarında saklı ipuçları birbirini kovalıyordu.\n\nOn iki saat içinde tüm sembolleri çözmek zorundaydı.',
    'ARKA KAPAK\n\nTarih, mimari ve şifre bilimini soluksuz bir tempoda buluşturan Kayıp Sembol, merakı bir an bile düşmeyen bir gerilim romanıdır.'
  ],
  [
    'Cehennem', 'Dan Brown', 'Polisiye & Gizem', '9789752116351', 2, 2, 19,
    'https://covers.openlibrary.org/b/isbn/9789752116351-L.jpg',
    'Dante’nin İlahi Komedya’sından esinlenen ipuçlarıyla Floransa’dan İstanbul’a uzanan takip.',
    'SAYFA 1 — HAFIZA KAYBI\n\nRobert Langdon gözlerini açtığında nerede olduğunu ve son iki gün içinde neler yaşadığını hatırlamıyordu. Pencereden dışarı baktığında tanıdık ama beklenmedik bir şehir siluetiyle karşılaştı: Floransa.\n\nCebinde bulduğu küçük nesne, tehlikeli bir bilmecenin ilk parçasıydı.',
    'SAYFA 2 — TARİHİ ROTA\n\nDante’nin dizelerinden doğan şifreler, müzelerden yeraltı sarnıçlarına uzanan soluksuz bir yolculuğun kapısını araladı.\n\nZaman daralırken her karar küresel bir önem taşıyordu.',
    'ARKA KAPAK\n\nSanat tarihi ve modern gerilimi birleştiren Cehennem, okuru Avrupa’nın ve İstanbul’un en büyüleyici tarihi mekânlarında nefes kesici bir yarışa davet eder.'
  ],
  [
    'Başlangıç', 'Dan Brown', 'Polisiye & Gizem', '9789752123212', 2, 2, 15,
    'https://covers.openlibrary.org/b/isbn/9789752123212-L.jpg',
    'Bilim ve gelecek teknolojileri üzerine iki büyük sorunun cevabını arayan sürükleyici macera.',
    'SAYFA 1 — BÜYÜK SUNUM\n\nGuggenheim Müzesi’nde düzenlenen görkemli gecede, teknoloji dünyasının parlak ismi Edmond Kirsch iki temel soruyu yanıtlayacak bir keşfi duyurmaya hazırlanıyordu: Nereden geliyoruz ve nereye gidiyoruz?\n\nSalon nefesini tutmuş bekliyordu.',
    'SAYFA 2 — ŞİFRELİ SUNUM\n\nBeklenmedik olaylar gecenin akışını bozduğunda, Robert Langdon ve müze direktörü bu yarım kalan keşfi dünyayla paylaşmak için Barselona’nın modern mimarisi arasında zamana karşı yarışa başladı.',
    'ARKA KAPAK\n\nYapay zekâ, modern sanat ve insanlığın geleceği ekseninde ilerleyen Başlangıç, tempolu ve düşündürücü bir gizem romanıdır.'
  ],
  [
    'Rebecca', 'Daphne du Maurier', 'Gotik & Gizem', '9789750738630', 2, 2, 14,
    'https://covers.openlibrary.org/b/isbn/9789750738630-L.jpg',
    'Manderley malikânesine yeni gelen genç bir kadının geçmişin gölgeleriyle verdiği sessiz mücadele.',
    'SAYFA 1 — DÜN GECE RÜYAMDA\n\n"Dün gece rüyamda yine Manderley’ye gittim." Sislerin arasında yükselen o eski taş malikâne, üzerinden yıllar geçse de hafızadan silinmeyen bir büyü ve tedirginlik taşıyordu.\n\nYeni evli genç kadın, görkemli kapıdan içeri girdiğinde evin hâlâ eski sahibinin gölgesini taşıdığını hissetti.',
    'SAYFA 2 — GEÇMİŞİN SESSİZLİĞİ\n\nEvin her odasında, her koridorunda ve kâhyanın mesafeli bakışlarında unutulmayan bir isim yankılanıyordu: Rebecca.\n\nGenç kadın, kendi yerini bulmak için önce bu sessiz gölgeyle yüzleşmeliydi.',
    'ARKA KAPAK\n\nGotik gerilimin en zarif örneklerinden Rebecca, atmosferi, psikolojik derinliği ve şaşırtıcı sırrıyla klasikleşmiş bir başyapıttır.'
  ],
  [
    'Carmilla', 'Sheridan Le Fanu', 'Gotik & Gizem', '9786053326106', 2, 2, 12,
    'https://covers.openlibrary.org/b/isbn/9786053326106-L.jpg',
    'Issız bir şatoda yaşayan Laura’nın gizemli konuk Carmilla ile kurduğu tuhaf ve ürpertici bağ.',
    'SAYFA 1 — ŞATODA BİR AKŞAM\n\nAvusturya ormanlarının derinliklerinde, en yakın köyden kilometrelerce uzaktaki şatoda hayat sakin ama yalnız akardı. Ay ışığının aydınlattığı bir akşam, şatonun önünde yaşanan beklenmedik bir kaza bütün sessizliği bozdu.\n\nGenç ve zarif bir yabancı, misafir olarak eve alındı.',
    'SAYFA 2 — GÜNDÜZ UYKUSU\n\nCarmilla’nın yalnızca öğleden sonraları ortaya çıkması, geçmişine dair hiçbir şey anlatmaması ve Laura’da uyandırdığı tuhaf hisler, şatonun çevresindeki eski efsaneleri yeniden canlandırdı.',
    'ARKA KAPAK\n\nGotik edebiyatın öncü metinlerinden Carmilla, gizemli atmosferi ve melankolik anlatımıyla türün meraklıları için zamansız bir eserdir.'
  ],
  [
    'Kızıl Veba', 'Jack London', 'Bilim Kurgu', '9786053326113', 2, 2, 11,
    'https://covers.openlibrary.org/b/isbn/9786053326113-L.jpg',
    'Küresel bir salgından sonra doğaya dönen dünyada yaşlı bir adamın torunlarına anlattığı geçmiş.',
    'SAYFA 1 — ESKİ DÜNYANIN İZLERİ\n\nBir zamanlar trenlerin hızla geçtiği demiryolu rayları artık yabani otlar ve ağaçlarla kaplıydı. Yaşlı adam, ateşin başında oturan torunlarına eski büyük şehirlerin, kütüphanelerin ve bilim çağının hikâyelerini anlatıyordu.\n\nÇocuklar için bu anılar uzak bir masal gibiydi.',
    'SAYFA 2 — BİLGİYİ KORUMAK\n\nUygarlık ne kadar güçlü görünürse görünsün, beklenmedik bir felaket karşısında kırılganlaşabilirdi. Yaşlı anlatıcının tek arzusu, geçmişin bilgisini geleceğe aktarabilmekti.',
    'ARKA KAPAK\n\nJack London’ın erken dönem distopyası Kızıl Veba, insan uygarlığının değerini ve bilgi aktarımının önemini sade bir dille hatırlatır.'
  ],
  [
    'Usher Evi’nin Çöküşü', 'Edgar Allan Poe', 'Gotik & Gizem', '9786053326120', 2, 2, 16,
    'https://covers.openlibrary.org/b/isbn/9786053326120-L.jpg',
    'Karanlık bir gölün kıyısındaki eski malikânede geçen melankolik ve gizemli gotik öykü.',
    'SAYFA 1 — KASVETLİ SONBAHAR GÜNÜ\n\nBulutların alçaktan ve ağır ağır süzüldüğü sessiz bir sonbahar gününde, at sırtında tek başıma kasvetli bir araziden geçerek Usher Evi’nin önüne ulaştım.\n\nTaş duvarlara ve pencere boşluklarına bakarken içimi nedeni belirsiz derin bir hüzün kapladı.',
    'SAYFA 2 — ÇATLAMIŞ DUVARLAR\n\nEski dostum Roderick Usher’ın hassas ruhu ile bu eski evin sessiz çöküşü arasında görünmez bir bağ var gibiydi.\n\nDışarıda fırtına yaklaşırken, koridorlardaki her ses yeni bir gerilim taşıyordu.',
    'ARKA KAPAK\n\nEdgar Allan Poe’nun ustalık eseri Usher Evi’nin Çöküşü, atmosfer yaratma sanatının ve gotik kısa öykü geleneğinin zirvesidir.'
  ],
  [
    '21. Yüzyıl İçin 21 Ders', 'Yuval Noah Harari', 'Bilim & Doğa', '9786059952712', 2, 2, 20,
    'https://covers.openlibrary.org/b/isbn/9786059952712-L.jpg',
    'Yapay zekâ, bilgi çağı, eğitim ve iklim krizi gibi günümüzün temel sorularına bakış.',
    'SAYFA 1 — BUGÜNÜN SORULARI\n\nHızla değişen bir dünyada, dün geçerli olan pek çok bilgi ve meslek bugün yerini yenilerine bırakıyor. İnsanlık artık yalnızca geleceği tahmin etmekle değil, şimdiki anın karmaşasını anlamakla da karşı karşıya.\n\nTeknoloji ilerlerken dikkatimizi korumak her zamankinden daha önemli.',
    'SAYFA 2 — ÖĞRENMEYİ ÖĞRENMEK\n\nGelecekte en değerli beceri, belirli bir bilgiyi ezberlemek değil, değişime uyum sağlayabilmek ve eleştirel düşünebilmek olacaktır.\n\nKendi zihnimizi tanımak, bilgi kirliliğine karşı en güçlü kalkandır.',
    'ARKA KAPAK\n\nSapiens ve Homo Deus’un yazarından 21. Yüzyıl İçin 21 Ders, modern dünyanın sosyal, teknolojik ve bireysel meydan okumalarını anlaşılır bir dille inceler.'
  ],
  [
    'Büyük Tasarım', 'Stephen Hawking', 'Bilim & Doğa', '9786055159016', 2, 2, 15,
    'https://covers.openlibrary.org/b/isbn/9786055159016-L.jpg',
    'Evrenin doğa yasaları, kuantum fiziği ve gerçeklik algısı üzerine modern bilim kitabı.',
    'SAYFA 1 — EVREN NASIL İŞLER?\n\nİnsanlık tarihinin başından beri evrenin neden var olduğunu ve hangi kurallarla hareket ettiğini anlamaya çalışıyoruz. Modern fizik, bu kadim sorulara gözlem ve matematikle yanıt arıyor.\n\nDoğa yasaları, görünmeyen bir düzenin dilidir.',
    'SAYFA 2 — KUANTUM DÜNYASI\n\nMikroskobik ölçekte maddeler, günlük yaşamımızdaki alışılmış kurallardan çok farklı davranır. Bilim insanları bu şaşırtıcı özellikleri anlamak için yeni modeller geliştirir.',
    'ARKA KAPAK\n\nStephen Hawking ve Leonard Mlodinow imzalı Büyük Tasarım, modern fiziğin karmaşık sorularını meraklı okurlar için yalın bir çerçevede sunar.'
  ],
  [
    'Mavi Nokta', 'Carl Sagan', 'Bilim & Doğa', '9789754032840', 2, 2, 18,
    'https://covers.openlibrary.org/b/isbn/9789754032840-L.jpg',
    'Voyager uzay aracının çektiği ünlü Dünya fotoğrafından yola çıkan uzay keşfi ve sorumluluk anlatısı.',
    'SAYFA 1 — SOLUK MAVİ NOKTA\n\nUzayın derinliklerinden çekilen o küçük fotoğrafta Dünya, bir güneş ışını huzmesinin içinde asılı duran minicik bir toz zerresi gibi görünür. Bildiğimiz bütün tarih, bütün sanat ve bütün umutlar o noktanın üzerindedir.\n\nBu görüntü, insanın kibirden arınıp birbirine daha şefkatli bakmasını hatırlatır.',
    'SAYFA 2 — YILDIZLARA UZANMAK\n\nEvrenin büyüklüğü karşısında küçüklüğümüzü fark etmek umutsuzluk değil, keşfetme cesareti doğurur. Bilim, evreni anlamak için insanlığın elindeki en parlak ışıktır.',
    'ARKA KAPAK\n\nCarl Sagan’ın unutulmaz eseri Mavi Nokta, uzay keşiflerinin tarihini ve gezegenimizi koruma sorumluluğunu etkileyici bir dille birleştirir.'
  ],
  [
    'Karanlık Bir Dünyada Bilimin Mum Işığı', 'Carl Sagan', 'Bilim & Doğa', '9789754032857', 2, 2, 14,
    'https://covers.openlibrary.org/b/isbn/9789754032857-L.jpg',
    'Bilimsel kuşkuculuk, eleştirel düşünme ve hurafelere karşı aklın rehberliği.',
    'SAYFA 1 — MERAK VE ŞÜPHE\n\nBilim, elimizde kesinleşmiş bir bilgi listesi olmaktan çok bir düşünme biçimidir. Hem merakla yeni sorular sormayı hem de verilen yanıtları kanıtla sınamayı gerektirir.\n\nKaranlıkta yakılan küçük bir mum bile önümüzü görmemizi sağlar.',
    'SAYFA 2 — ELEŞTİREL BAKIŞ\n\nBir iddianın kulağa hoş gelmesi, onun doğru olduğu anlamına gelmez. Kanıt aramak, deney yapmak ve yanıldığında fikrini değiştirebilmek gerçek bilgeliğin işaretidir.',
    'ARKA KAPAK\n\nBilgi çağında doğru ile yanlışı ayırt etmek isteyen herkes için temel bir rehber olan bu kitap, aklın ve bilimsel yöntemin değerini savunur.'
  ],
  [
    'Kısa Bir Her Şey Tarihi', 'Bill Bryson', 'Bilim & Doğa', '9786053609506', 2, 2, 21,
    'https://covers.openlibrary.org/b/isbn/9786053609506-L.jpg',
    'Atomlardan galaksilere, jeolojiden biyolojiye bilimin eğlenceli ve merak uyandırıcı özeti.',
    'SAYFA 1 — HOŞ GELDİNİZ\n\nEvrende var olabilmemiz ve bu satırları okuyabilmemiz, milyarlarca yıl süren inanılmaz bir doğa tarihinin sonucudur. Atomlarımızın bir araya gelmesinden yeryüzünün oluşumuna kadar her aşama büyük bir merak konusudur.\n\nBilim, bu büyük hikâyeyi anlaşılır kılmaya çalışır.',
    'SAYFA 2 — BİLİM İNSANLARININ HİKÂYELERİ\n\nBüyük keşiflerin ardında yalnızca formüller değil, sabırlı gözlemler, beklenmedik tesadüfler ve ilginç hayat hikâyeleri vardır.\n\nDoğayı anlamak, dünyaya daha dikkatli bakmaktır.',
    'ARKA KAPAK\n\nBill Bryson’ın esprili ve sürükleyici anlatımıyla Kısa Bir Her Şey Tarihi, fen bilimlerini herkese sevdiren keyifli bir popüler bilim klasiğidir.'
  ],
  [
    'Devlet-i Aliyye 1', 'Halil İnalcık', 'Tarih & Kültür', '9789944886451', 2, 2, 16,
    'https://covers.openlibrary.org/b/isbn/9789944886451-L.jpg',
    'Osmanlı İmparatorluğu’nun kuruluşundan klasik çağın zirvesine siyasi ve toplumsal tarih.',
    'SAYFA 1 — KURULUŞ YILLARI\n\nKüçük bir uç beyliğinin zamanla üç kıtaya yayılan bir devlete dönüşmesi, coğrafi konum kadar akılcı kurumların ve adil yönetimin de sonucudur.\n\nErken dönem kaynakları, bu yükselişin aşamalarını berrak biçimde gösterir.',
    'SAYFA 2 — KURUMSAL YAPI\n\nTarih yalnızca savaşlardan ibaret değildir; ticaret yolları, vakıf kültürü, hukuk anlayışı ve şehir yaşamı da bir devletin gerçek gücünü oluşturur.',
    'ARKA KAPAK\n\nUsta tarihçi Halil İnalcık’ın ömür boyu süren araştırmalarının özeti olan Devlet-i Aliyye, Osmanlı tarihini güvenilir kaynaklardan öğrenmek isteyenler için temel eserdir.'
  ],
  [
    'Osmanlı’yı Yeniden Keşfetmek', 'İlber Ortaylı', 'Tarih & Kültür', '9789752634213', 2, 2, 18,
    'https://covers.openlibrary.org/b/isbn/9789752634213-L.jpg',
    'Osmanlı’nın günlük yaşamı, şehir kültürü, diplomasisi ve eğitim mirası üzerine denemeler.',
    'SAYFA 1 — GÜNDELİK HAYATIN İZLERİ\n\nTarihi doğru anlamak için yalnızca sarayların değil, mahallelerin, çarşıların ve evlerin de sesini dinlemek gerekir. Yemek kültüründen mimariye kadar pek çok alışkanlığımız geçmişin izlerini taşır.\n\nBilgiye dayalı merak, sağlıklı bir tarih bilinci oluşturur.',
    'SAYFA 2 — ÇOK KÜLTÜRLÜ MİRAS\n\nFarklı dillerin, zanaatların ve geleneklerin bir arada yaşadığı şehirler, yüzyıllar boyunca zengin bir ortak kültür üretmiştir.\n\nGeçmişi tanımak, bugünü yorumlamayı kolaylaştırır.',
    'ARKA KAPAK\n\nİlber Ortaylı’nın akıcı sohbet üslubuyla kaleme aldığı bu kitap, Osmanlı kültür ve toplum hayatına dair pek çok bilinmeyen ayrıntıyı gün ışığına çıkarır.'
  ],
  [
    'Bir Ömür Nasıl Yaşanır?', 'İlber Ortaylı', 'Tarih & Kültür', '9786050958584', 2, 2, 24,
    'https://covers.openlibrary.org/b/isbn/9786050958584-L.jpg',
    'Eğitim, yabancı dil öğrenimi, seyahat, okuma kültürü ve kişisel gelişim üzerine tavsiyeler.',
    'SAYFA 1 — KENDİNİ YETİŞTİRMEK\n\nİnsanın hayatı boyunca yapabileceği en değerli yatırım, zamanını nitelikli okumalar, gözlemler ve öğrenme çabasıyla değerlendirmektir. Her yaşın kendine özgü bir öğrenme ritmi vardır.\n\nMerakını kaybetmeyen insan her zaman genç kalır.',
    'SAYFA 2 — DİL, KÜLTÜR VE SEYAHAT\n\nBir yabancı dil öğrenmek yalnızca kelimeler ezberlemek değil, dünyaya yeni bir pencereden bakabilmektir. Bilinçli gezmek ve farklı kültürleri tanımak insanın ufkunu genişletir.',
    'ARKA KAPAK\n\nHayata, meslek seçimine, okumaya ve dünyayı tanımaya dair samimi ve gerçekçi öğütler içeren Bir Ömür Nasıl Yaşanır?, her yaştan okur için ilham verici bir söyleşi kitabıdır.'
  ],
  [
    'Sokrates’in Savunması', 'Platon', 'Felsefe', '9786053326137', 2, 2, 19,
    'https://covers.openlibrary.org/b/isbn/9786053326137-L.jpg',
    'Hakikat, erdem ve sorgulama özgürlüğü uğruna yapılan tarihin en ünlü felsefi savunması.',
    'SAYFA 1 — MAHKEME SALONUNDA\n\nAtina vatandaşlarının karşısında duran Sokrates, süslü sözler yerine yalın bir hakikat diliyle konuşacağını bildirir. Onun amacı duygulara hitap etmek değil, gerçeği açıkça ortaya koymaktır.\n\nBilmediğini bilmek, bilgeliğin ilk adımıdır.',
    'SAYFA 2 — SORGULANMAMIŞ HAYAT\n\n"Sorgulanmamış bir hayat yaşanmaya değer değildir." Bu ünlü söz, bireyin kendi değerlerini ve alışkanlıklarını akıl süzgecinden geçirmesinin önemini vurgular.\n\nDüşünce özgürlüğü, onurlu bir yaşamın temelidir.',
    'ARKA KAPAK\n\nFelsefe tarihinin en dokunaklı ve etkili metinlerinden Sokrates’in Savunması, adalet, vicdan ve fikir özgürlüğü üzerine zamansız bir klasiktir.'
  ],
  [
    'Şölen', 'Platon', 'Felsefe', '9786053326144', 2, 2, 14,
    'https://covers.openlibrary.org/b/isbn/9786053326144-L.jpg',
    'Atinalı düşünürlerin bir akşam yemeğinde sevgi, güzellik ve iyilik üzerine yaptıkları diyaloglar.',
    'SAYFA 1 — AKŞAM SOHBETİ\n\nBir şairin zaferini kutlamak için toplanan dostlar, o gece müzik yerine sırayla sevgi üzerine düşüncelerini paylaşmaya karar verirler. Her konuşmacı konuyu kendi bakış açısıyla yorumlar.\n\nFarklı görüşler, ortak bir arayışı zenginleştirir.',
    'SAYFA 2 — GÜZELLİĞE YÜKSELİŞ\n\nSıra Sokrates’e geldiğinde, sevginin yalnızca dışsal bir beğeni değil, insanı iyiliğe, bilgiye ve kalıcı güzelliğe doğru yükselten bir arayış olduğunu anlatır.',
    'ARKA KAPAK\n\nPlaton’un en edebi diyaloglarından biri olan Şölen, felsefe ve sanatın buluştuğu zarif bir sevgi ve estetik incelemesidir.'
  ],
  [
    'Prens', 'Niccolò Machiavelli', 'Felsefe', '9786053326151', 2, 2, 17,
    'https://covers.openlibrary.org/b/isbn/9786053326151-L.jpg',
    'Rönesans döneminde siyaset, yönetim stratejisi ve liderlik üzerine yazılmış klasik inceleme.',
    'SAYFA 1 — YÖNETİM SANATI\n\nBir devletin nasıl kurulduğu ve nasıl ayakta tutulduğu, tarih boyunca pek çok düşünürün incelediği temel bir konudur. Machiavelli, ideal tasarımlardan çok gerçek dünyadaki insan davranışlarına ve siyasi dengelere odaklanır.\n\nGerçekçi gözlem, doğru karar almanın temelidir.',
    'SAYFA 2 — TALİH VE YETENEK\n\nLiderlik yalnızca şansa bağlı değildir; öngörü, kararlılık ve değişen koşullara uyum sağlama yeteneği de en az dış koşullar kadar belirleyicidir.',
    'ARKA KAPAK\n\nSiyaset biliminin kurucu metinlerinden sayılan Prens, iktidar, strateji ve tarih okumaları açısından bugün hâlâ incelenen önemli bir klasiktir.'
  ],
  [
    'Mutlu Yaşam Üzerine', 'Seneca', 'Felsefe', '9786053326168', 2, 2, 15,
    'https://covers.openlibrary.org/b/isbn/9786053326168-L.jpg',
    'Stoacı düşünür Seneca’nın gerçek mutluluk, erdem ve ölçülülük üzerine zamansız mektupları.',
    'SAYFA 1 — GERÇEK MUTLULUK\n\nHerkes mutlu bir yaşam ister; ancak neyin gerçekten mutluluk getirdiğini görmek çoğu zaman zordur. Geçici alkışların ve aşırılıkların peşinden gitmek yerine doğaya ve akla uygun davranmak gerekir.\n\nHuzur, ölçülülükte saklıdır.',
    'SAYFA 2 — ZAMANIN DEĞERİ\n\nHayatımız bize verilen kısa bir süre değildir; onu verimli kullanmayı bilirsek son derece geniştir. Önemli olan, dikkatimizi gerçekten değer verdiğimiz işlere yöneltmektir.',
    'ARKA KAPAK\n\nSeneca’nın yalın ve öğüt verici diliyle kaleme aldığı Mutlu Yaşam Üzerine, modern yaşamın telaşı içinde durup nefes almak isteyen okurlar için güçlü bir Stoacı klasiktir.'
  ],
  [
    'Denemeler', 'Michel de Montaigne', 'Felsefe', '9786053326175', 2, 2, 20,
    'https://covers.openlibrary.org/b/isbn/9786053326175-L.jpg',
    'İnsan doğası, dostluk, eğitim, alışkanlıklar ve kendimizi tanıma üzerine klasik denemeler.',
    'SAYFA 1 — KENDİNİ ANLATMAK\n\nŞatosundaki kütüphanesine çekilip kitaplarının arasında düşünmeye başlayan Montaigne, bütün insanlığı anlamanın en dürüst yolunun önce insanın kendini gözlemlemesi olduğunu keşfeder.\n\n"Ben ne biliyorum?" sorusu, bütün düşüncelerinin pusulasıdır.',
    'SAYFA 2 — DOSTLUK VE HOŞGÖRÜ\n\nFarklı görüşlere saygı duymak, önyargılardan arınmak ve gerçek bir dostluğun kıymetini bilmek, insanı hem daha bilge hem de daha özgür kılar.',
    'ARKA KAPAK\n\nDeneme türünün kurucusu sayılan Montaigne’in bu ölümsüz eseri, samimi üslubu ve derin insan gözlemleriyle yüzyıllardır okunmaya devam ediyor.'
  ],
  [
    'Suç ve Ceza', 'Fyodor Dostoyevski', 'Rus Edebiyatı', '9789754589023', 2, 2, 29,
    'https://covers.openlibrary.org/b/isbn/9789754589023-L.jpg',
    'St. Petersburg’da yoksul bir öğrencinin işlediği suçun ardından yaşadığı vicdan ve kefaret yolculuğu.',
    'SAYFA 1 — TEMMUZ SICAĞI\n\nTemmuz başlarının bunaltıcı bir akşamüstünde, genç bir adam daracık tavan arası odasından sokağa çıktı. Zihninde günlerdir dönüp duran ağır düşüncelerden kurtulmaya çalışıyordu.\n\nŞehrin gürültüsü, içindeki fırtınayı bastırmaya yetmiyordu.',
    'SAYFA 2 — VİCDANIN SESİ\n\nİnsan kendi aklıyla her türlü bahaneyi üretebilir; ancak vicdanın sessiz ama ısrarlı sesi, en karmaşık düşüncelerin bile önüne geçer.\n\nGerçek kurtuluş, suçu gizlemekte değil hakikatle yüzleşmektedir.',
    'ARKA KAPAK\n\nDünya edebiyatının en derin psikolojik romanlarından biri olan Suç ve Ceza, suç, özgür irade, merhamet ve yeniden doğuş temalarını sarsıcı bir ustalıkla işler.'
  ],
  
  [
    'Savaş ve Barış', 'Lev Tolstoy', 'Rus Edebiyatı', '9789754589030', 2, 2, 24,
    'https://covers.openlibrary.org/b/isbn/9789754589030-L.jpg',
    'Napolyon savaşları döneminde Rus soylu ailelerinin aşkları, değişimleri ve tarihi tanıklıkları.',
    'SAYFA 1 — SALONDAKİ SOHBET\n\n1805 yazında Petersburg’daki seçkin salonlarda Avrupa’daki siyasi gelişmeler konuşuluyor, yaklaşan büyük değişimin ilk işaretleri hissediliyordu.\n\nGençler ise hem kendi hayatlarının anlamını hem de gerçek mutluluğun yolunu arıyordu.',
    'SAYFA 2 — TARİHİN AKIŞI\n\nSavaş meydanlarının soğuk gerçekliği ile evdeki sıcak aile hayatı arasındaki zıtlık, karakterlerin her birini derinden dönüştürür.\n\nİnsan, büyük tarihsel olayların ortasında bile kendi vicdanının yönünü seçebilir.',
    'ARKA KAPAK\n\nLev Tolstoy’un dev başyapıtı Savaş ve Barış, yüzlerce canlı karakteri ve eşsiz tarih anlatımıyla insanlık durumunun en kapsamlı portrelerinden biridir.'
  ]
  ,
  [
    'Yüzbaşının Kızı', 'Aleksandr Puşkin', 'Rus Edebiyatı', '9786053602132', 2, 2, 14,
    'https://covers.openlibrary.org/b/isbn/9786053602132-L.jpg',
    'Genç subay Pyotr Grinyov’un Pugaçev İsyanı sırasında yaşadığı aşk, onur ve sadakat sınavı.',
    'SAYFA 1 — UZAK KALE\n\nBozkırın ortasındaki küçük ahşap kaleye atanan genç subay, başkentin hareketli hayatından sonra burada bambaşka bir dinginlikle karşılaştı.\n\nAncak ufukta yaklaşan fırtına, bu sakin günlerin uzun sürmeyeceğini haber veriyordu.',
    'SAYFA 2 — ONUR VE SÖZ\n\nSavaşın en sert anlarında bile verilen bir sözü tutmak ve vicdanından ödün vermemek, insanın gerçek karakterini ortaya çıkarır.\n\nMasha’ya duyduğu sevgi, Grinyov’a en zorlu engelleri aşacak cesareti verecekti.',
    'ARKA KAPAK\n\nRus edebiyatının kurucusu Puşkin’in zamansız tarihi romanı Yüzbaşının Kızı, tarihsel atmosferi, yalın anlatımı ve onurlu karakterleriyle dünya edebiyatının incilerindendir.'
  ],
  [
    'Yeraltından Notlar', 'Fyodor Dostoyevski', 'Rus Edebiyatı', '9789754589047', 2, 2, 19,
    'https://covers.openlibrary.org/b/isbn/9789754589047-L.jpg',
    'Toplumdan kopmuş bir adamın kendi çelişkilerini, özgür iradesini ve insan doğasını sorguladığı keskin monolog.',
    'SAYFA 1 — YERALTI İTİRAFLARI\n\nBen hasta bir adamım... Huysuz bir adamım. Çekici bir yanım da yok. Sanırım karaciğerimden rahatsızım.\n\nAma hastalığımla ilgili hiçbir şey bilmiyorum ve aslında neremin ağrıdığından da emin değilim.',
    'SAYFA 2 — ÖZGÜR İRADE\n\nİnsan yalnızca akıl ve hesaplamayla hareket eden bir makine değildir; bazen sırf kendi iradesinin var olduğunu kanıtlamak için bile en mantıksız yolu seçebilir.\n\nBu keskin iç hesaplaşma, modern insanın en derin çelişkilerine ayna tutar.',
    'ARKA KAPAK\n\nModern psikolojik ve varoluşçu edebiyatın öncülerinden Yeraltından Notlar, Dostoyevski’nin insan ruhunun en karanlık köşelerine tuttuğu unutulmaz bir ışıktır.'
  ]
];

module.exports = { EXTRA_BOOKS };