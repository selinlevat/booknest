const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const initSqlJs = require('sql.js');
const { EXTRA_BOOKS } = require('./extraBooks');

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, 'booknest.db');
const SALT = 'booknest-secure-salt-2026';
let db;

function hashPassword(text) {
  return crypto.scryptSync(String(text || ''), SALT, 32).toString('hex');
}

function legacyHash(text) {
  return crypto.createHash('sha256').update(String(text || '')).digest('hex');
}

function normalizeAnswer(answer) {
  return hashPassword((answer || '').trim().toLocaleLowerCase('tr-TR'));
}

function verifySecret(plainText, storedHash, isAnswer = false) {
  const value = isAnswer ? (plainText || '').trim().toLocaleLowerCase('tr-TR') : String(plainText || '');
  return storedHash === hashPassword(value) || storedHash === legacyHash(value);
}

function saveDatabase() {
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

function queryAll(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

function requireAdmin(adminId) {
  if (!adminId) return false;
  const admins = queryAll("SELECT id FROM users WHERE id = ? AND role = 'admin'", [Number(adminId)]);
  return admins.length > 0;
}

const REAL_BOOKS = [
  [
    'Suç ve Ceza',
    'Fyodor Dostoyevski',
    'Rus Edebiyatı',
    '9780140449136',
    5,
    4,
    0,
    'https://covers.openlibrary.org/b/isbn/9780140449136-L.jpg',
    'St. Petersburg’un boğucu yaz sıcağında yoksul hukuk öğrencisi Raskolnikov’un vicdan ve adaletle hesaplaşması.',
    'BİRİNCİ KISIM — BÖLÜM I\n\nTemmuz başlarında, olağanüstü sıcak bir akşamüstü, genç bir adam S. Ara Sokağı’nda kiracı olarak kaldığı tavan arası odasından çıktı ve ağır adımlarla, adeta kararsızmış gibi K. Köprüsü’ne doğru yürümeye başladı.\n\nMerdivenlerde ev sahibesiyle karşılaşmaktan başarıyla kaçınmıştı. Tavan arası odası beş katlı büyük bir binanın tam çatısının altındaydı ve bir odadan çok bir dolabı andırıyordu. Ev sahibesi ise bir kat aşağıda, ayrı bir dairede oturuyor, ona yemek ve hizmet sağlıyordu; dolayısıyla genç adam ne zaman sokağa çıksa, kapısı her zaman ardına kadar açık duran mutfağın önünden geçmek zorundaydı.',
    'Her seferinde mutfağın önünden geçerken içinde hastalıklı, korkakça bir duygu uyanıyor, yüzünü buruşturarak utanıyordu. Ev sahibesine epeyce borcu birikmişti ve onunla karşılaşmaktan ölesiye çekiniyordu.\n\nAslında korkak ya da ezik biri değildi; aksine, son zamanlarda aşırı gergin, içine kapanık ve çevresindeki her şeyden soyutlanmış bir ruh haline bürünmüştü. Öyle ki yalnızca ev sahibesinden değil, her türlü insan karşılaşmasından kaçıyor, zihninde kurduğu karanlık planın ağırlığı altında eziliyordu.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nİlk kez 1866 yılında yayımlanan Suç ve Ceza, dünya edebiyatında psikolojik roman türünün zirvesi kabul edilir. Fyodor Dostoyevski, yoksul hukuk öğrencisi Rodion Romanoviç Raskolnikov’un zihninde filizlenen "olağanüstü insanlar her türlü ahlaki yasanın üstündedir" düşüncesini merkeze alarak suç, vicdan azabı, kefaret ve insan ruhunun sınırlarını sorgular.\n\nOkuma Rehberi: Eser altı ana bölüm ve bir epilogdan oluşur. Petersburg’un karanlık sokaklarında geçen bu başyapıt, yalnızca bir cinayet soruşturmasını değil, insan vicdanının kendi kendini yargılama sürecini derinlikli karakter tahlilleriyle aktarır.'
  ],
  [
    'Gurur ve Önyargı',
    'Jane Austen',
    'İngiliz Klasikleri',
    '9780141439518',
    4,
    3,
    0,
    'https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg',
    'Bennet ailesinin beş kızı ile gururlu Bay Darcy arasındaki toplumsal sınıf, önyargı ve aşk çatışması.',
    'BÖLÜM 1\n\nBüyük bir servete sahip bekâr bir erkeğin mutlaka bir eşe ihtiyaç duyduğu, herkesçe kabul edilen evrensel bir gerçektir.\n\nBöyle bir adamın duyguları ve görüşleri henüz hiç bilinmese bile, yeni bir muhite taşındığı an bu gerçek çevredeki ailelerin zihnine öylesine yerleşir ki, onu kendi kızlarından birinin haklı mülkü olarak görmeye başlarlar.\n\n"Sevgili Bay Bennet," dedi hanımı bir gün ona, "Netherfield Park’ın nihayet kiralandığını duydunuz mu?" Bay Bennet duymadığını söyledi.',
    '"Ama kiralanmış," diye karşılık verdi Bayan Bennet; "Bayan Long az önce buradaydı ve bana her şeyi anlattı."\n\nBay Bennet hiçbir yanıt vermedi. "Kimin kiraladığını bilmek istemiyor musunuz?" diye sabırsızlıkla haykırdı karısı. "Siz anlatmak istiyorsunuz, benim de dinlemeye hiçbir itirazım yok." Bu kadarı Bayan Bennet için yeterliydi: "Bilmelisiniz ki sevgili dostum, Bayan Long’un söylediğine göre Netherfield’ı İngiltere’nin kuzeyinden gelen çok zengin bir genç beyefendi tutmuş; pazartesi günü dört atlı bir arabayla yeri görmeye gelmiş ve o kadar beğenmiş ki hemen anlaşmış."',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\n1813 yılında yayımlanan Gurur ve Önyargı, 19. yüzyıl İngiliz taşra yaşamının görgü kurallarını, evlilik kurumuna bakışını ve sınıf farklarını ince bir ironiyle ele alır. Zeki ve bağımsız ruhlu Elizabeth Bennet ile mesafeli tavırlarıyla dikkat çeken Fitzwilliam Darcy’nin ilk karşılaşmalarındaki karşılıklı yanlış yargılar, zamanla kendilerini tanıma yolculuğuna dönüşür.\n\nOkuma Rehberi: Jane Austen’ın keskin gözlem gücü ve akıcı diyaloglarıyla kaleme aldığı eser, romantik edebiyatın en sevilen klasiklerinden biridir.'
  ],
  [
    'Sherlock Holmes: Kızıl Dosya',
    'Arthur Conan Doyle',
    'Polisiye & Gizem',
    '9780140439083',
    4,
    4,
    0,
    'https://covers.openlibrary.org/b/isbn/9780140439083-L.jpg',
    'Dr. John Watson ile efsanevi dedektif Sherlock Holmes’ün Baker Sokağı 221B’de başlayan ilk ortak soruşturması.',
    'BİRİNCİ BÖLÜM: BAY SHERLOCK HOLMES\n\n1878 yılında Londra Üniversitesi’nden tıp doktoru unvanımı aldım ve askeri cerrahlar için zorunlu olan kursu tamamlamak üzere Netley’e gittim. Eğitimimi bitirdikten sonra Beşinci Northumberland Piyade Alayı’na yardımcı cerrah olarak atandım.\n\nAlay o sırada Hindistan’da görev yapıyordu; ben henüz birliğime katılamadan İkinci Afgan Savaşı patlak verdi. Bombay’a ayak bastığımda birliğimin dağ geçitlerini aşarak düşman topraklarının derinliklerine ilerlediğini öğrendim.',
    'Kandahar’a ulaştığımda görevimin başına geçtim; ancak Maiwand Muharebesi’nde omzuma isabet eden bir Jezail kurşunu kemiğimi parçaladı. Peşaver’deki üs hastanesine kaldırıldım ve tam iyileşmeye başladığım sırada tifo ateşine yakalandım.\n\nAylar sonra sağlığıma kavuştuğumda İngiltere’ye geri gönderildim. Londra’ya geldiğimde ne bir akrabam ne de yeterli gelirim vardı; tam o günlerde eski bir dostum bana Baker Sokağı’nda oda arkadaşı arayan garip bir kimyagerden, Sherlock Holmes’ten söz etti.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\n1887 yılında yayımlanan Kızıl Dosya (A Study in Scarlet), Sherlock Holmes ve Dr. John Watson ikilisinin edebiyat dünyasına ilk kez adım attığı romandır. Terk edilmiş bir evde bulunan gizemli ceset ve duvara kanla yazılmış "RACHE" kelimesi, Holmes’ün tümdengelim yöntemini sergilediği ilk büyük vakaya dönüşür.\n\nOkuma Rehberi: Polisiye edebiyatta adli bilimler ve gözlem temelli dedektiflik anlayışının temelini atan bu eser, seri okumalarına başlamak için ilk kitaptır.'
  ],
  [
    'Dönüşüm (Metamorfoz)',
    'Franz Kafka',
    'Dünya Klasikleri',
    '9780553213690',
    3,
    0,
    0,
    'https://covers.openlibrary.org/b/isbn/9780553213690-L.jpg',
    'Gregor Samsa’nın bir sabah kendini dev bir böceğe dönüşmüş olarak bulmasıyla başlayan varoluşsal yabancılaşma.',
    'BÖLÜM I\n\nGregor Samsa bir sabah bunaltıcı düşlerden uyandığında, kendini yatağında dev bir böceğe dönüşmüş olarak buldu. Zırh gibi sertleşmiş sırtının üzerinde yatıyordu ve başını biraz kaldırdığında, kahverengi, kubbe biçimindeki karnının yay biçiminde sert dilimlere bölünmüş olduğunu gördü; yorgan bu karnın üzerinde güçlükle duruyor, her an tamamen kayıp düşecek gibi görünüyordu.\n\nGövdesinin geri kalanıyla kıyaslandığında acınacak kadar ince olan çok sayıdaki bacağı gözlerinin önünde çaresizce titreşiyordu.',
    '"Bana ne oldu böyle?" diye düşündü. Bu bir düş değildi. Bir insan odası için biraz küçükçe de olsa bildiği odası, dört tanıdık duvarının arasında sessizce duruyordu. Kumaş örneklerinin serili olduğu masanın üzerinde —Samsa gezgin bir kumaş pazarlamacısıydı— yakın zamanda resimli bir dergiden kesip yaldızlı güzel bir çerçeveye yerleştirdiği resim asılıydı.\n\nGregor bakışlarını pencereye çevirdi; kasvetli hava —yağmur damlalarının pencere pervazının çinkosuna vuruşu duyulabiliyordu— onu büsbütün hüzünlendirdi.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nFranz Kafka’nın 1915 yılında yayımlanan uzun öyküsü Dönüşüm, modern edebiyatın en çarpıcı metaforlarından birini sunar. Ailesinin tüm maddi yükünü sırtlayan pazarlamacı Gregor Samsa’nın bir sabah geçirdiği fiziksel dönüşüm, aslında modern toplumda bireyin işlevini yitirdiğinde ailesi ve çevresi tarafından nasıl dışlandığını gözler önüne serer.\n\nOkuma Rehberi: Kısa hacmine rağmen yoğun felsefi katmanlar barındıran eser, yabancılaşma ve yalnızlık temalarını sarsıcı bir gerçekçilikle işler.'
  ],
  [
    'Sefiller',
    'Victor Hugo',
    'Fransız Klasikleri',
    '9780451419439',
    4,
    3,
    0,
    'https://covers.openlibrary.org/b/isbn/9780451419439-L.jpg',
    'Kürek mahkûmu Jean Valjean’ın Piskopos Myriel’in merhametiyle değişen hayatı ve adalet arayışı.',
    'BİRİNCİ KİTAP: ADİL BİR ADAM — BÖLÜM I\n\n1815 yılında Digne Piskoposu Charles-François-Bienvenu Myriel, yetmiş beş yaşlarında, son derece sade ve merhametli bir din adamıydı. 1806 yılından beri Digne piskoposluğu görevini yürütüyordu.\n\nGöreve geldiğinin üçüncü gününde piskoposluk sarayını kasabanın daracık ve havasız hastanesiyle takas etmişti. "Burada bir hata var," demişti hastane müdürüne; "Yirmi altı hasta küçücük odalarda sıkışırken ben tek başıma altmış odalı bir sarayda oturuyorum. Evlerimizi değiştirelim."',
    'Aynı yılın ekim ayının başlarında, güneş batmak üzereyken, yürümekten bitkin düşmüş bir yolcu Digne kasabasına girdi. Orta boylu, tıknaz ve dinç görünüşlü, kırk altı-kırk sekiz yaşlarında bir adamdı. Güneşten kavrulmuş yüzü ter ve toz içindeydi.\n\nSırtında eski bir asker çantası, elinde boğumlu kalın bir sopa vardı. Kimse onun on dokuz yıl Toulon kürek mahkûmluğu çekmiş eski mahkûm Jean Valjean olduğunu bilmiyordu; ta ki sarı kimlik kâğıdını hancıya uzatana dek.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\n1862 yılında yayımlanan Sefiller, 19. yüzyıl Fransa’sının toplumsal adaletsizliklerini, yoksulluğu, hukuk sisteminin katılığını ve insan onurunu destansı bir anlatımla işler. Bir somun ekmek çaldığı için on dokuz yıl kürek mahkûmluğu çeken Jean Valjean’ın iyilik ve vicdan yolculuğu, Müfettiş Javert’in tavizsiz kanun anlayışıyla karşı karşıya gelir.\n\nOkuma Rehberi: Fantine, Cosette, Marius ve Paris barikatları etrafında örülen roman, dünya edebiyatının en kapsamlı sosyal romanlarından biridir.'
  ],
  [
    'Frankenstein',
    'Mary Shelley',
    'Gotik & Bilim Kurgu',
    '9780141439471',
    3,
    2,
    0,
    'https://covers.openlibrary.org/b/isbn/9780141439471-L.jpg',
    'Genç bilim insanı Victor Frankenstein’ın cansız maddeye yaşam verme tutkusunun trajik sonuçları.',
    'MEKTUP 1 — Bayan Saville’e, İngiltere\nSt. Petersburg, 11 Aralık 17—\n\nBu girişimin felaketle sonuçlanacağını öngören kehanetlerinle beni doldurduğun bu yerde, sağ salim ulaştığımı duyduğunda sevincine diyecek olmayacak. Buraya dün vardım ve ilk işim sevgili kız kardeşime iyi olduğuma ve bu yolculuğa duyduğum güvenin giderek arttığına dair güvence vermek oldu.\n\nŞimdiden Londra’nın kuzeyindeyim; St. Petersburg sokaklarında yürürken yanaklarıma vuran soğuk kuzey esintisi sinirlerimi dinçleştiriyor ve içimi tarifsiz bir heyecanla dolduruyor.',
    'Bu rüzgârın bana neler hissettirdiğini anlayabilir misin? Önümde uzanan sonsuz buz diyarlarından esen bu esinti, yöneldiğim o bilinmeyen toprakların ilk müjdecisi gibi. İnsan ayağının hiç basmadığı bir bölgeye ayak basan ilk kişi olmanın vereceği mutlulukla hiçbir şey kıyaslanamaz.\n\nGemimi kiraladım ve şimdi en cesur denizcilerden oluşan bir mürettebat topluyorum. Kutup denizlerinin ortasında beni bekleyen kaderin ne olduğunu henüz bilmiyorum.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nMary Shelley’nin henüz on sekiz yaşındayken kaleme aldığı ve 1818’de yayımlanan Frankenstein ya da Modern Prometheus, bilim kurgu türünün ilk örneği kabul edilir. Eser, bilimsel merakın etik sorumluluktan koptuğunda doğurabileceği yıkımı ve yaratıcısı tarafından terk edilen bir varlığın sevgi arayışını işler.\n\nOkuma Rehberi: Mektup roman tekniğiyle başlayan anlatı, Kuzey Kutbu’ndan Cenevre’ye uzanan etkileyici bir çerçeve hikâye sunar.'
  ],
  [
    'Dracula',
    'Bram Stoker',
    'Gotik & Gizem',
    '9780141439846',
    3,
    0,
    0,
    'https://covers.openlibrary.org/b/isbn/9780141439846-L.jpg',
    'Genç avukat Jonathan Harker’ın Karpat Dağları’ndaki Kont Dracula şatosuna yaptığı ürpertici yolculuk.',
    'JONATHAN HARKER’IN GÜNLÜĞÜ (Stenoyla tutulmuştur)\n\n3 Mayıs. Bistritz. — 1 Mayıs akşamı saat 8.35’te Münih’ten ayrıldım, ertesi sabah erkenden Viyana’ya vardım; trenin saat 6.46’da gelmesi gerekiyordu ama bir saat rötar yaptı. Viyana’yı yalnızca tren penceresinden görebildiğim kadarıyla oldukça görkemli bir şehir olarak hatırlayacağım.\n\nBuda-Peşte harika bir yer; Tuna Nehri üzerinde ilerlerken iki yakadaki eski ve yeni şehirlerin ihtişamını izledik.',
    'Batı’yı terk edip Doğu’ya girdiğimiz izlenimi, Buda-Peşte’de Tuna üzerindeki o muhteşem köprülerden geçerken başlıyor; nehir burada öylesine geniş ve derin ki insan kendini bambaşka bir dünyanın eşiğinde hissediyor.\n\nAkşam karanlığında Klausenburg’a ulaştım ve geceyi Royale Oteli’nde geçirdim. Akşam yemeğinde "paprika hendl" denen kırmızı biberli tavuk yedim; çok lezzetliydi ama müthiş susattı. Ertesi sabah Kont Dracula’nın şatosuna doğru yola çıkacağım.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nBram Stoker’ın 1897 yılında yayımlanan eseri Dracula, gotik korku edebiyatının kült klasiğidir. Günlük kayıtları, mektuplar, telgraflar ve gazete kupürlerinden oluşan çok sesli anlatımıyla okura gerçekçi bir gerilim atmosferi sunar.\n\nOkuma Rehberi: Transilvanya’nın sisli dağlarından Viktorya dönemi Londra’sına uzanan eser, modern vampir mitolojisinin kurucu metnidir.'
  ],
  [
    'Alice Harikalar Diyarında',
    'Lewis Carroll',
    'Fantastik Klasikler',
    '9780141439761',
    5,
    5,
    0,
    'https://covers.openlibrary.org/b/isbn/9780141439761-L.jpg',
    'Cep saatine bakarak koşan Beyaz Tavşan’ın peşinden tavşan deliğine düşen Alice’in olağanüstü serüveni.',
    'BÖLÜM I: TAVŞAN DELİĞİNDEN AŞAĞI\n\nAlice, nehir kıyısında ablasının yanında oturmuş, yapacak hiçbir işi olmadığı için fena halde sıkılmaya başlamıştı. Bir iki kez ablasının okuduğu kitaba göz atmıştı ama kitapta ne resim vardı ne de konuşma; "Resimsiz ve konuşmasız bir kitap ne işe yarar ki?" diye düşündü Alice.\n\nSıcak hava yüzünden iyice uykusu gelmiş, papatyalardan bir taç örmeye kalksa yerinden kalkıp papatya toplamaya değip değmeyeceğini tartarken, tam o sırada pembe gözlü bir Beyaz Tavşan yanından koşarak geçti.',
    'Bunda öyle pek şaşılacak bir şey yoktu; Alice tavşanın kendi kendine "Eyvah! Eyvah! Çok geç kalacağım!" dediğini duyduğunda bile bunu pek yadırgamadı. Ama tavşan yelek cebinden gerçek bir cep saati çıkarıp ona baktıktan sonra hızla koşmaya devam edince Alice merakla ayağa fırladı.\n\nÖmründe yelek cebi olan ya da cebinden saat çıkaran bir tavşan hiç görmemişti! Meraktan tutuşarak tarla boyunca peşinden koştu ve çitin altındaki büyük tavşan deliğinden içeri daldığını gördü.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nMatematikçi ve yazar Lewis Carroll’ın 1865 yılında yayımladığı Alice Harikalar Diyarında, mantık oyunları, kelime şakaları ve hayal gücünün sınırlarını zorlayan karakterleriyle hem çocuklara hem yetişkinlere hitap eden zamansız bir başyapıttır.\n\nOkuma Rehberi: Çılgın Şapkacı, Cheshire Kedisi ve Kupa Kraliçesi gibi unutulmaz figürler aracılığıyla Viktorya dönemi kurallarını eğlenceli bir dille hicveder.'
  ],
  [
    'İki Şehrin Hikâyesi',
    'Charles Dickens',
    'İngiliz Klasikleri',
    '9780141439600',
    4,
    3,
    0,
    'https://covers.openlibrary.org/b/isbn/9780141439600-L.jpg',
    'Fransız Devrimi arifesinde Londra ve Paris arasında kesişen hayatlar, fedakârlık ve yeniden doğuş.',
    'BİRİNCİ KİTAP: HAYATA DÖNÜŞ — BÖLÜM I: DÖNEM\n\nZamanların en iyisiydi, zamanların en kötüsüydü; hem bilgelik çağıydı hem akılsızlık çağı; hem inanç devriydi hem kuşku devri; hem Aydınlık mevsimiydi hem Karanlık mevsimi; hem umut baharıydı hem umutsuzluk kışı.\n\nÖnümüzde her şey vardı, önümüzde hiçbir şey yoktu; hepimiz doğrudan Cennete gidiyorduk, hepimiz doğrudan öteki yöne gidiyorduk.',
    'Kısacası o dönem şimdiki döneme öylesine benziyordu ki, en gürültücü otoriteleri bile onun yalnızca en üstün sıfatlarla, ya iyilik ya da kötülük yönünden değerlendirilmesi konusunda ısrar ediyordu.\n\nİngiltere tahtında iri çeneli bir kral ile sade yüzlü bir kraliçe oturuyordu; Fransa tahtında ise iri çeneli bir kral ile güzel yüzlü bir kraliçe vardı. Her iki ülkede de efendiler, düzenin sonsuza dek böyle süreceğinden emindi.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nCharles Dickens’ın 1859 yılında yayımlanan tarihi romanı İki Şehrin Hikâyesi, Fransız Devrimi öncesindeki toplumsal çalkantıları Londra ve Paris ekseninde anlatır. Bastille Hapishanesi’nde on sekiz yıl geçiren Dr. Manette, kızı Lucie, Charles Darnay ve Sydney Carton’ın kaderleri tarihin en fırtınalı günlerinde kesişir.\n\nOkuma Rehberi: Edebiyat tarihinin en ünlü açılış cümlelerinden birine sahip olan eser, sevgi uğruna yapılan büyük fedakârlığı işler.'
  ],
  [
    'Monte Kristo Kontu',
    'Alexandre Dumas',
    'Fransız Klasikleri',
    '9780140449266',
    3,
    2,
    0,
    'https://covers.openlibrary.org/b/isbn/9780140449266-L.jpg',
    'Haksız yere İf Şatosu’na hapsedilen genç denizci Edmond Dantès’in on dört yıl sonraki büyük dönüşü.',
    'BÖLÜM 1: MARSİLYA — VARIŞ\n\n24 Şubat 1815 günü Notre-Dame de la Garde gözcüsü, İzmir, Trieste ve Napoli’den gelen üç direkli Pharaon gemisinin ufukta göründüğünü işaret etti.\n\nHer zamanki gibi liman kılavuzu hemen denize açıldı, İf Şatosu’nun yanından geçerek Morgion burnu ile Rion adası arasında gemiye bordaladı.',
    'Liman rıhtımı hemen meraklılarla dolmuştu; çünkü armatör Morrel’e ait bir geminin gelişi Marsilya’da her zaman önemli bir olaydı. Ancak gemi yaklaştıkça, yelkenlerin yarıya indirilmiş olduğu ve güvertede alışılmadık bir hüzün bulunduğu fark edildi.\n\nGenç ikinci kaptan Edmond Dantès, keskin denizci bakışlarıyla gemiyi rıhtıma yanaştırırken, kaptan Leclère’in yolculuk sırasında hayatını kaybettiğini Morrel’e bildirdi.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nAlexandre Dumas’nın 1844 yılında tamamladığı Monte Kristo Kontu, dünya edebiyatının en sürükleyici macera ve adalet romanıdır. Tam evleneceği gün kıskançlık ve siyasi entrikalarla İf Şatosu zindanlarına atılan Edmond Dantès, orada tanıştığı Rahip Faria’nın rehberliğinde hem bilgisini hem de Monte Kristo adasındaki hazinenin sırrını kazanır.\n\nOkuma Rehberi: Sabır, umut, ihanet ve adaletin bedeli üzerine kurulu bu klasik, temposunu hiç kaybetmeyen bir başyapıttır.'
  ],
  [
    'Dr. Jekyll ve Bay Hyde',
    'Robert Louis Stevenson',
    'Polisiye & Gizem',
    '9780141439730',
    4,
    4,
    0,
    'https://covers.openlibrary.org/b/isbn/9780141439730-L.jpg',
    'Saygın bilim insanı Dr. Henry Jekyll ile karanlık kişiliği Bay Hyde arasındaki çift ruhlu gizem.',
    'KAPININ HİKÂYESİ\n\nAvukat Bay Utterson, yüzünde hiçbir zaman bir gülümseme aydınlığı parlamayan, soğuk, konuşmada tutuk ama sevilmeye değer bir adamdı. Zayıf, uzun boylu, tozlu görünümlü ve kasvetli bir hali vardı; yine de dost meclislerinde gözlerinden insancıl bir sıcaklık okunurdu.\n\nKendisine karşı sert, başkalarına karşı ise son derece hoşgörülüydü; sık sık "Ben Kabil’in tarzını severim; bırakırım kardeşim kendi yolunda cehenneme gitsin" derdi.',
    'Her pazar günü uzak akrabası ve tanınmış bir Londralı olan Bay Richard Enfield ile uzun yürüyüşlere çıkardı. İkisi yan yana yürürken tek kelime etmezler, yine de haftanın en keyifli saatlerini birlikte geçirirlerdi.\n\nBir pazar günü Londra’nın işlek bir sokağından yan sokağa saptıklarında, Enfield bastonuyla penceresiz, bakımsız bir kapıyı işaret ederek tuhaf bir hikâye anlatmaya başladı.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\n1886 yılında yayımlanan Dr. Jekyll ve Bay Hyde’ın Tuhaf Vakası, insan doğasındaki iyilik ve kötülük ikiliğini psikolojik bir gerilim kurgusuyla ele alır. Saygın bir hekim olan Dr. Jekyll’ın geliştirdiği iksirle içindeki karanlık dürtüleri serbest bırakması, zamanla kontrolü tamamen yitirmesine yol açar.\n\nOkuma Rehberi: Avukat Utterson’ın dedektif titizliğiyle izini sürdüğü olaylar, Viktorya dönemi Londra’sının iki yüzlü ahlak anlayışını sorgular.'
  ],
  [
    'Zaman Makinesi',
    'H. G. Wells',
    'Gotik & Bilim Kurgu',
    '9780141439976',
    3,
    3,
    0,
    'https://covers.openlibrary.org/b/isbn/9780141439976-L.jpg',
    'Zamanı dördüncü boyut olarak çözen Zaman Yolcusu’nun MS 802.701 yılına yaptığı olağanüstü yolculuk.',
    'BÖLÜM I: GİRİŞ\n\nZaman Yolcusu —ona böyle hitap etmek en doğrusu olacak— bize son derece çarpıcı bir konuyu açıklıyordu. Şöminenin sıcak ateşi salonu aydınlatırken, gri gözleri parlıyor ve gümüş şamdanlardaki ışık kadehlerde yansıyordu.\n\n"Beni dikkatle dinlemelisiniz," dedi; "Okullarda size öğretilen geometrinin tamamı yanlış bir temele dayanıyor."',
    '"Hepiniz uzayın üç boyutu olduğunu bilirsiniz: Uzunluk, genişlik ve kalınlık. Peki ama neden dördüncü bir boyut olmasın? Zaman, aslında tıpkı diğer üç boyut gibi hareket edebileceğimiz dördüncü bir boyuttur.\n\nTek fark şu ki, bilincimiz doğumdan ölüme kadar zaman boyunca tek yönde sürükleniyor. İşte ben bu yönü değiştirecek makineyi inşa ettim."',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nH. G. Wells’in 1895 yılında yayımlanan eseri Zaman Makinesi, "zaman yolculuğu" kavramını modern bilim kurgu edebiyatına kazandıran temel yapıtıdır. 802.701 yılına ulaşan Zaman Yolcusu, insanlığın Eloi ve Morlock adlı iki farklı türe ayrıldığını keşfeder.\n\nOkuma Rehberi: Sosyal sınıf ayrımının uzak gelecekte nasıl biyolojik bir uçuruma dönüşebileceğini düşündüren çarpıcı bir gelecek öngörüsüdür.'
  ],
  [
    'Moby Dick',
    'Herman Melville',
    'Dünya Klasikleri',
    '9780142437247',
    3,
    2,
    0,
    'https://covers.openlibrary.org/b/isbn/9780142437247-L.jpg',
    'Kaptan Ahab’ın bacağını koparan efsanevi beyaz balina Moby Dick’e karşı sürdürdüğü saplantılı av.',
    'BÖLÜM 1: SERAPLAR\n\nBana İsmail deyin. Bundan birkaç yıl önce —ne kadar zaman geçtiği hiç önemli değil— kesemde pek az para ya da hiç para kalmadığında ve karada beni ilgilendiren özel bir şey bulunmadığında, biraz denize açılıp dünyanın sulu kısımlarını görmeyi düşündüm.\n\nBu benim içimdeki kasveti dağıtmanın ve kan dolaşımımı düzenlemenin en etkili yoludur.',
    'Ne zaman ağzımın kenarlarında acı bir ifade belirse, ne zaman ruhumda nemli, çiseleyen bir kasım ayı çökse ve tabutçuların dükkânlarının önünde istemeden duraksamaya başlasam, işte o zaman denize açılma vaktimin geldiğini anlarım.\n\nBu benim için tabanca ve kurşunun yerini tutar. Ben bir yolcu olarak değil, emeğinin karşılığını alan sıradan bir tayfa olarak gemiye binmek istiyordum.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nHerman Melville’in 1851 yılında yayımladığı Moby Dick, Amerikan edebiyatının en görkemli sembolik romanıdır. Pequod gemisinin kaptanı Ahab’ın beyaz balina Moby Dick’e duyduğu intikam tutkusu, insanın doğaya ve kadere meydan okumasının alegorisine dönüşür.\n\nOkuma Rehberi: Denizcilik kültürü, felsefi sorgulamalar ve unutulmaz karakterleriyle okuru okyanusların derinliğine davet eder.'
  ],
  [
    'Büyük Umutlar',
    'Charles Dickens',
    'İngiliz Klasikleri',
    '9780141439563',
    4,
    3,
    0,
    'https://covers.openlibrary.org/b/isbn/9780141439563-L.jpg',
    'Yetim çocuk Pip’in mezarlıkta karşılaştığı firari mahkûm ve gizemli bir bağışçıyla değişen kaderi.',
    'BÖLÜM I\n\nBabamın aile adı Pirrip, vaftiz adım ise Philip olduğu halde, çocuk dilim ikisini birden söylemeye dönmediği için kendime yalnızca Pip diyebilmiştim; sonunda herkes de beni Pip diye çağırmaya başladı.\n\nAnnemi ve babamı hiç görmediğim için, onlar hakkındaki ilk izlenimlerimi mezar taşlarının biçiminden edinmiştim.',
    'Nehir kıyısındaki bataklıkların ortasında yer alan o kasvetli köy mezarlığında, ıslak bir Noel arifesi akşamüstü taşların arasında oturmuş ağlıyordum.\n\nTam o sırada mezar taşlarının arasından korkunç görünümlü bir adam doğruldu; ayağında ağır bir demir pranga vardı, soğuktan titriyordu ve boğuk bir sesle "Sesini çıkarma küçük şeytan, yoksa boğazını keserim!" diye bağırdı.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\n1861 yılında yayımlanan Büyük Umutlar, yetim bir demirci çırağı olan Pip’in gizemli bir servet sayesinde Londra’da "beyefendi" olma yolculuğunu anlatır. Bayan Havisham’ın zamanın durduğu malikânesi ve Estella’ya duyulan karşılıksız sevgi, Pip’e gerçek değerin servet değil vefa ve vicdan olduğunu öğretir.\n\nOkuma Rehberi: Büyüme romanı (Bildungsroman) türünün en seçkin örneklerinden biridir.'
  ],
  [
    'Madame Bovary',
    'Gustave Flaubert',
    'Fransız Klasikleri',
    '9780140449129',
    3,
    2,
    0,
    'https://covers.openlibrary.org/b/isbn/9780140449129-L.jpg',
    'Taşra hayatının sıradanlığından romantik hayallere sığınan Emma Bovary’nin gerçeklerle çarpışması.',
    'BİRİNCİ KISIM — BÖLÜM I\n\nEtüt odasındaydık; Müdür içeri girdi, arkasından okul üniforması giymemiş yeni bir öğrenci ile büyük bir sıra taşıyan hademe geliyordu. Uyuklayanlar uyandı ve herkes dersten bölünmüş gibi ayağa kalktı.\n\nMüdür bize oturmamızı işaret ettikten sonra etüt öğretmenine dönerek alçak sesle: "Bay Roger, size emanet ettiğim bu öğrenci beşinci sınıfa başlıyor," dedi.',
    'Yeni gelen öğrenci, kapının arkasında, neredeyse görünmeyecek bir köşede duruyordu. On beş yaşlarında, hepimizden uzun boylu bir taşralı delikanlıydı. Saçları bir köy papazınınki gibi alnının üzerinden dümdüz kesilmişti.\n\nDizlerinin üzerinden garip biçimde bollaşan yeşil çuha ceketinin içinde ellerini nereye koyacağını bilemiyor, sessizce etrafına bakınıyordu.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nGustave Flaubert’in 1857 yılında yayımlanan başyapıtı Madame Bovary, edebiyatta gerçekçilik (realizm) akımının dönüm noktasıdır. Okuduğu romantik romanlardaki görkemli hayatı taşra kasabasındaki evliliğinde bulamayan Emma Bovary’nin hayal kırıklıkları ve savruluşu, nesnel ve kusursuz bir üslupla anlatılır.\n\nOkuma Rehberi: Flaubert’in her kelimeyi titizlikle seçtiği üslubu, modern roman sanatının temel taşlarından biridir.'
  ],
  [
    'Küçük Kadınlar',
    'Louisa May Alcott',
    'Dünya Klasikleri',
    '9780147514011',
    4,
    4,
    0,
    'https://covers.openlibrary.org/b/isbn/9780147514011-L.jpg',
    'İç Savaş yıllarında March ailesinin dört kız kardeşi Meg, Jo, Beth ve Amy’nin dayanışma dolu büyüme hikâyesi.',
    'BÖLÜM 1: HACILARI OYNAMAK\n\n"Hediyesiz Noel, Noel sayılmaz," diye homurdandı Jo, şömine önündeki halının üzerine uzanırken.\n\n"Yoksul olmak ne kötü!" diye iç çekti Meg, eski elbisesine bakarak. "Bazı kızların bir sürü güzel eşyası varken bazılarının hiçbir şeyi olmaması hiç adil değil," dedi küçük Amy burnunu çekerek.',
    '"Ama annemiz ve babamız var, bir de birbirimiz varız," dedi utangaç Beth kendi köşesinden hoşnut bir sesle.\n\nŞömine başında oturan dört genç kızın yüzü bu sözlerle aydınlandı; ama Jo "Babamız yok ve uzun süre de olmayacak" deyince odaya yeniden hüzünlü bir sessizlik çöktü. Çünkü babaları cephede görev yapıyordu.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nLouisa May Alcott’un kendi aile yaşantısından esinlenerek yazdığı ve 1868’de yayımlanan Küçük Kadınlar; yazar olma hayali kuran asi ruhlu Jo, sorumluluk sahibi Meg, müzik tutkunu nazik Beth ve sanatçı ruhlu Amy’nin çocukluktan yetişkinliğe geçişini anlatır.\n\nOkuma Rehberi: Aile bağları, kadın dayanışması ve kendi ayakları üzerinde durma mücadelesini sıcak bir atmosferde sunar.'
  ],
  [
    'Tom Sawyer’ın Maceraları',
    'Mark Twain',
    'Dünya Klasikleri',
    '9780143039563',
    4,
    3,
    0,
    'https://covers.openlibrary.org/b/isbn/9780143039563-L.jpg',
    'Mississippi Nehri kıyısındaki St. Petersburg kasabasında afacan Tom Sawyer’ın bitmek bilmeyen maceraları.',
    'BÖLÜM I\n\n"TOM!" Yanıt yok.\n"TOM!" Yine yanıt yok.\n"Bu çocuğun başına ne geldi acaba? Seni bir elime geçirirsem Tom!" Yaşlı kadın gözlüğünü burnunun ucuna indirip odanın içinde etrafına bakındı; ardından gözlüğünün üzerinden bakarak tekrar seslendi: "Tom!"',
    'Tam arkasında hafif bir hışırtı duydu ve dönüp küçük bir çocuğun ceketinin eteğinden yakaladı. "İşte buradasın! Kilerde ne işin vardı senin?"\n\n"Hiçbir şey teyze." "Hiçbir şeymiş! Şu ellerine ve ağzına bak! Nedir o bulaşan?" "Bilmiyorum Polly Teyze." "Ben biliyorum; reçel o! Sana kırk kere o reçele dokunma demedim mi?"',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nMark Twain’in 1876 yılında yayımlanan klasiği Tom Sawyer’ın Maceraları, çocukluğun özgürlük tutkusunu, merakını ve mizahını Mississippi Nehri kıyısındaki küçük bir kasabada ölümsüzleştirir. Tom ve yakın arkadaşı Huckleberry Finn’in masum oyunları, zamanla kasabanın karanlık bir sırrına tanıklık etmeleriyle gerçek bir serüvene dönüşür.\n\nOkuma Rehberi: Amerikan mizah edebiyatının en canlı ve samimi örneklerinden biridir.'
  ],
  [
    'Robinson Crusoe',
    'Daniel Defoe',
    'İngiliz Klasikleri',
    '9780141439822',
    3,
    3,
    0,
    'https://covers.openlibrary.org/b/isbn/9780141439822-L.jpg',
    'Bir gemi kazasından sağ kurtulup ıssız bir adada yirmi sekiz yıl boyunca tek başına yaşam kuran denizcinin günlüğü.',
    'BÖLÜM I: DENİZE AÇILIŞ\n\n1632 yılında York şehrinde, aslında o bölgenin yerlisi olmayan saygın bir ailenin çocuğu olarak dünyaya geldim. Babam Bremen’den gelip önce Hull’a yerleşmiş, ticarette hatırı sayılır bir servet edindikten sonra York’a taşınmıştı.\n\nİki ağabeyim vardı; biri Flandre’de İspanyollarla yapılan savaşta hayatını kaybetmişti, diğerinin akıbetini ise hiç öğrenemedik.',
    'Ailenin üçüncü oğlu olduğum için herhangi bir zanaat öğrenmeden büyüdüm; başım daha çok erken yaşta gezginlik düşünceleriyle dolmuştu. Hukuk okumamı isteyen babamın tüm öğütlerine rağmen aklım fikrim denize açılmaktaydı.\n\n1 Eylül 1651 günü, anneme ve babama bile haber vermeden Hull limanından Londra’ya giden bir gemiye bindim; bütün felaketlerimin başladığı gün işte o gündü.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nDaniel Defoe’nun 1719 yılında yayımladığı Robinson Crusoe, İngilizce yazılmış ilk modern romanlardan biri sayılır. Issız bir adada mahsur kalan Crusoe’nun barınak inşa etme, tarım yapma, takvim tutma ve doğayla uyum içinde hayatta kalma mücadelesi, insan aklının ve sabrının gücünü yansıtır.\n\nOkuma Rehberi: Macera edebiyatının kurucu metni olan eser, günce biçimindeki anlatımıyla okuru adadaki yaşamın her anına ortak eder.'
  ],
  [
    'Savaş ve Barış',
    'Lev Tolstoy',
    'Rus Edebiyatı',
    '9780140447934',
    3,
    2,
    0,
    'https://covers.openlibrary.org/b/isbn/9780140447934-L.jpg',
    'Napolyon savaşları gölgesinde Rus aristokrasisinin, Rostov ve Bolkonski ailelerinin epik panoraması.',
    'BİRİNCİ KİTAP — BÖLÜM I\n\n"Eh, Prens, artık Cenova ve Lucca da Buonaparte ailesinin birer malikânesi haline geldi. Ama sizi uyarayım, eğer bana bunun savaş anlamına gelmediğini söylerseniz, eğer bu Deccal’in bütün kötülüklerini savunmaya kalkarsanız, artık sizi tanımam, artık dostum değilsiniz!"\n\n1805 yılının Temmuz ayında, İmparatoriçe Mariya Fyodorovna’nın nedimesi Anna Pavlovna Scherer, Prens Vasili’yi bu sözlerle karşıladı.',
    'Anna Pavlovna birkaç gündür öksürüyordu; kendi deyimiyle "grip" olmuştu —o sıralar bu sözcük yalnızca pek az kişinin kullandığı yeni bir kelimeydi.\n\nSabah saatlerinde kırmızı üniformalı uşağıyla gönderdiği davetiyelerde şöyle yazıyordu: "Kont, eğer daha iyi bir planınız yoksa ve zavallı bir hastanın akşamını geçirmek sizi ürkütmeyecekse, bu akşam saat yedi ile on arasında sizi evimde görmekten mutluluk duyarım."',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nLev Tolstoy’un 1869 yılında tamamladığı Savaş ve Barış, 1805–1812 Napolyon seferleri sırasında Rusya’nın toplumsal ve tarihi dönüşümünü beş soylu ailenin yaşamı üzerinden anlatır. Pierre Bezuhov, Prens Andrey Bolkonski ve Nataşa Rostova’nın arayışları, tarihin akışı içinde bireyin yerini sorgular.\n\nOkuma Rehberi: Savaş meydanlarındaki stratejilerden salon sohbetlerine uzanan eşsiz genişlikte bir başyapıttır.'
  ],
  [
    'Vadideki Zambak',
    'Honoré de Balzac',
    'Fransız Klasikleri',
    '9780140443530',
    3,
    3,
    0,
    'https://covers.openlibrary.org/b/isbn/9780140443530-L.jpg',
    'Genç Félix de Vandenesse’in Francheville şatosunda karşılaştığı Kontes Henriette’e duyduğu derin ve saf sevgi.',
    'BİRİNCİ BÖLÜM: İKİ ÇOCUKLUK\n\nKontes Natalie de Manerville’e\n\nİsteğine boyun eğiyorum. Sevgili bir kadının ayrıcalığı, en kurnaz mantıktan bile daha fazla soru sormayı ve daha fazla yanıt almayı bilmektir. Bir erkeğin yüreğinde geçmişin kıvrımlarını ararken hiçbir kadın senin kadar sabırlı ve derin değildir.\n\nSana hiç kimseye açmadığım en gizli anılarımı, beni ben yapan o ilk yılları bütün çıplaklığıyla yazacağım.',
    'Çocukluğumun en tatlı hatıralarını hangi noktada aramalıyım? Yatılı okulda mı, yoksa annemin soğuk bakışları altında ezildiğim Tours’daki evimizde mi?\n\nTa ki Francheville’de bir balo gecesi, omuzları beyaz bir zambak gibi parlayan Kontes de Mortsauf ile karşılaşıncaya dek sevginin ne olduğunu hiç bilmemiştim.',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nHonoré de Balzac’ın İnsanlık Komedyası serisinin en lirik romanlarından biri olan Vadideki Zambak (1836), Loire Vadisi’nin dingin doğası eşliğinde platonik aşk, sadakat ve görev duygusu arasındaki çatışmayı işler.\n\nOkuma Rehberi: Félix de Vandenesse’in uzun bir itiraf mektubu biçiminde kaleme aldığı eser, duygusal derinliği ve doğa betimlemeleriyle öne çıkar.'
  ],
  [
    'Divânu Lugâti’t-Türk',
    'Kâşgarlı Mahmud',
    'Nadir Eserler',
    '9789751610011',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751610011-L.jpg',
    'Türk dilinin bilinen en eski sözlüğü ve ansiklopedik kültür hazinesi (tek nüsha özel arşiv kopyası).',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\n1072–1074 yılları arasında Bağdat’ta kaleme alınan Divânu Lugâti’t-Türk, Türkçenin zenginliğini, lehçelerini, atasözlerini ve dönemin kültürel yaşamını Arapça açıklamalarla kayda geçiren eşsiz bir başvuru eseridir. Nadir eser statüsünde olduğundan kütüphanemizde yalnızca 1 adet bulunmaktadır.'
  ],
  [
    'Kutadgu Bilig',
    'Yusuf Has Hâcib',
    'Nadir Eserler',
    '9789751610028',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751610028-L.jpg',
    'Mutluluk veren bilgi anlamına gelen, devlet yönetimi ve ahlak üzerine yazılmış ilk büyük İslami Türk eseri.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\n1069 yılında Balasagunlu Yusuf Has Hâcib tarafından kaleme alınan eser, adalet (Kün Togdı), saadet (Ay Toldı), akıl (Ögdülmiş) ve kanaat (Odgurmış) kavramlarını dört sembolik karakter üzerinden tartışır. Tek nüsha nadir eserdir.'
  ],
  [
    'Kitâb-ı Bahriye',
    'Pîrî Reis',
    'Nadir Eserler',
    '9789751700033',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751700033-L.jpg',
    'Akdeniz limanları, adaları ve denizcilik rotalarını ayrıntılı haritalarla anlatan ünlü denizcilik kitabı.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nOsmanlı denizcisi ve haritacısı Pîrî Reis’in 16. yüzyılda tamamladığı Kitâb-ı Bahriye, döneminin en ileri kartografya ve coğrafya kaynaklarından biridir. Kütüphane envanterinde yalnızca 1 nüsha yer almaktadır.'
  ],
  [
    'Cihannümâ',
    'Kâtip Çelebi',
    'Nadir Eserler',
    '9789751610042',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751610042-L.jpg',
    'Doğu ve Batı coğrafya kaynaklarını birleştiren, Osmanlı bilim tarihinin dönüm noktası niteliğindeki atlas ve coğrafya eseri.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nKâtip Çelebi’nin 17. yüzyılda kaleme aldığı ve İbrahim Müteferrika matbaasında basılan Cihannümâ, dünya coğrafyasını sistematik bir bakışla sunar. Tek kopya olarak özel koleksiyonda korunmaktadır.'
  ],
  [
    'Seyahatnâme (Seçme Tıpkıbasım)',
    'Evliya Çelebi',
    'Nadir Eserler',
    '9789750800055',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789750800055-L.jpg',
    '17. yüzyıl Osmanlı coğrafyasını, şehir kültürünü ve gündelik yaşamını aktaran eşsiz gezi yazıları seçkisi.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nEvliya Çelebi’nin kırk yılı aşkın süren yolculuklarının ürünü olan Seyahatnâme’den derlenen özel tıpkıbasım nüshadır. Kütüphanede yalnızca 1 adet bulunduğundan aynı anda tek bir üyeye ödünç verilebilir.'
  ],
  [
    'Kânûn fi’t-Tıb (Tıp Kanunu)',
    'İbn-i Sînâ',
    'Nadir Eserler',
    '9789751610066',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751610066-L.jpg',
    'Yüzyıllar boyunca Avrupa ve İslam dünyası tıp okullarında temel ders kitabı olarak okutulan büyük tıp ansiklopedisi.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nİbn-i Sînâ’nın 11. yüzyılda tamamladığı Kânûn fi’t-Tıb, anatomiden farmakolojiye kadar tıp bilimini sistematik şekilde düzenleyen temel eserdir. Tek nüsha nadir eserdir.'
  ],
  [
    'Mukaddime (Özel Arşiv Baskı)',
    'İbn Haldun',
    'Nadir Eserler',
    '9789750800079',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789750800079-L.jpg',
    'Tarih felsefesi, sosyoloji ve iktisat bilimlerinin kurucu metni sayılan başyapıt.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nİbn Haldun’un 1377 yılında kaleme aldığı Mukaddime, toplumların yükseliş ve çöküş dinamiklerini asabiyet kavramı etrafında analiz eder. Nadir eser rafında tek kopyadır.'
  ],
  [
    'Nutuk (1927 İlk Baskı Tıpkıbasım)',
    'Mustafa Kemal Atatürk',
    'Nadir Eserler',
    '9789751610080',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751610080-L.jpg',
    'Kurtuluş Savaşı ve Cumhuriyet’in kuruluş sürecini belgeleyen 1927 tarihli özel tıpkıbasım nüsha.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nMustafa Kemal Atatürk tarafından 15–20 Ekim 1927 tarihlerinde okunan Büyük Söylev’in özel arşiv tıpkıbasımıdır. Kütüphanemizde yalnızca 1 adet yer almaktadır.'
  ],
  [
    'Kamus-ı Türkî',
    'Şemseddin Sâmî',
    'Nadir Eserler',
    '9789751610097',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751610097-L.jpg',
    'Modern Türkçe sözlükçülüğün temel taşı kabul edilen tarihi sözlük.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\n1901 yılında yayımlanan Kamus-ı Türkî, Türkçenin köken ve anlam zenginliğini sistematik olarak ortaya koyan ilk kapsamlı sözlüklerdendir. Tek nüsha nadir eserdir.'
  ],
  [
    'Lügât-ı Nâcî',
    'Muallim Nâcî',
    'Nadir Eserler',
    '9789751610103',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751610103-L.jpg',
    'Osmanlı Türkçesi edebiyat metinlerini anlamak için hazırlanan klasik dönem sözlüğü.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nMuallim Nâcî’nin kaleme aldığı bu tarihi sözlük, özellikle 19. yüzyıl edebiyat eserlerinin incelenmesinde başvurulan tek nüsha bir arşiv kaynağıdır.'
  ],
  [
    'Mektubat (Özel Cilt)',
    'İmam-ı Rabbânî',
    'Nadir Eserler',
    '9789751610110',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751610110-L.jpg',
    'İslam düşünce ve tasavvuf tarihinin önemli mektuplarını bir araya getiren özel ciltli baskı.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nKütüphanemizin nadir eserler bölümünde muhafaza edilen bu özel ciltli baskıdan yalnızca 1 adet bulunmaktadır.'
  ],
  [
    'Tarih-i Nâimâ',
    'Mustafa Nâimâ',
    'Nadir Eserler',
    '9789751610127',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751610127-L.jpg',
    'Osmanlı Devleti’nin ilk resmî vakanüvisi tarafından kaleme alınan 17. yüzyıl tarih kroniği.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\n1591–1659 yılları arasındaki Osmanlı siyasi ve toplumsal olaylarını dönemin tanıklıklarıyla aktaran önemli bir kaynak eserdir. Tek nüshadır.'
  ],
  [
    'Mîzânü’l-Hak',
    'Kâtip Çelebi',
    'Nadir Eserler',
    '9789751610134',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751610134-L.jpg',
    '17. yüzyıl düşünce dünyasındaki tartışmalı meseleleri akıl ve itidal çizgisinde ele alan risale.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nKâtip Çelebi’nin son eseri olan Mîzânü’l-Hak, hoşgörü ve eleştirel düşünme kültürünün Osmanlı literatüründeki seçkin örneklerindendir. Tek kopya olarak ödünç verilir.'
  ],
  [
    'Sefâretnâme (Paris 1720)',
    'Yirmisekiz Çelebi Mehmed Efendi',
    'Nadir Eserler',
    '9789751610141',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751610141-L.jpg',
    'Lâle Devri’nde Fransa’ya gönderilen elçinin Batı dünyası üzerine gözlemlerini içeren tarihi rapor.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\n1720–1721 Paris elçiliği sırasında kaleme alınan bu eser, Osmanlı’nın Avrupa ile kurduğu ilk modern kültürel temasların canlı bir belgesidir. Tek nüshadır.'
  ],
  [
    'Osmanlı Mimari Çizimleri Albümü',
    'Sedat Hakkı Eldem (Der.)',
    'Nadir Eserler',
    '9789751610158',
    1,
    1,
    0,
    'https://covers.openlibrary.org/b/isbn/9789751610158-L.jpg',
    'Geleneksel Türk evleri ve klasik dönem kamu yapılarının rölöve ve cephe çizimlerini içeren büyük boy albüm.',
    '',
    '',
    'KİTAP HAKKINDA (ARKA KAPAK ÖN BİLGİLENDİRMESİ)\n\nMimarlık ve sanat tarihi öğrencileri için kaynak niteliğinde hazırlanan özel baskı albümdür. Kütüphane envanterinde yalnızca 1 adet bulunmaktadır.'
  ]
];

async function initDatabase() {
  const SQL = await initSqlJs();
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      suspended_until TEXT,
      security_question TEXT,
      security_answer TEXT
    );

    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      category TEXT NOT NULL,
      isbn TEXT NOT NULL,
      total_copies INTEGER NOT NULL,
      available_copies INTEGER NOT NULL,
      borrow_count INTEGER NOT NULL DEFAULT 0,
      cover_url TEXT,
      description TEXT,
      page_one TEXT,
      page_two TEXT,
      back_cover TEXT
    );

    CREATE TABLE IF NOT EXISTS loans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      book_id INTEGER NOT NULL,
      borrow_date TEXT NOT NULL,
      due_date TEXT NOT NULL,
      return_date TEXT,
      status TEXT NOT NULL DEFAULT 'active'
    );

    CREATE TABLE IF NOT EXISTS reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      book_id INTEGER NOT NULL,
      created_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'waiting',
      notified_at TEXT
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      book_id INTEGER NOT NULL,
      rating INTEGER NOT NULL,
      comment TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      book_id INTEGER NOT NULL,
      created_at TEXT NOT NULL,
      UNIQUE(user_id, book_id)
    );
  `);

  try { db.run('ALTER TABLE reservations ADD COLUMN notified_at TEXT'); } catch (e) {}

  const defaultQuestion = 'En sevdiğiniz kitap türü nedir?';
  const defaultAnswerHash = normalizeAnswer('klasik');

  const existingUsers = queryAll('SELECT COUNT(*) as count FROM users');
  if (existingUsers[0].count === 0) {
    db.run(
      'INSERT INTO users (full_name, email, password, role, suspended_until, security_question, security_answer) VALUES (?, ?, ?, ?, NULL, ?, ?)',
      ['Kütüphane Yöneticisi', 'admin@booknest.com', hashPassword('admin123'), 'admin', defaultQuestion, defaultAnswerHash]
    );
    db.run(
      'INSERT INTO users (full_name, email, password, role, suspended_until, security_question, security_answer) VALUES (?, ?, ?, ?, NULL, ?, ?)',
      ['Ayşe Yılmaz', 'user@booknest.com', hashPassword('user123'), 'user', defaultQuestion, defaultAnswerHash]
    );
  }

  for (const b of [...REAL_BOOKS, ...EXTRA_BOOKS]) {
    const found = queryAll('SELECT id FROM books WHERE title = ?', [b[0]]);
    if (found.length > 0) {
      db.run(
        'UPDATE books SET author = ?, category = ?, isbn = ?, cover_url = ?, description = ?, page_one = ?, page_two = ?, back_cover = ? WHERE id = ?',
        [b[1], b[2], b[3], b[7], b[8], b[9], b[10], b[11], found[0].id]
      );
    } else {
      db.run(
        'INSERT INTO books (title, author, category, isbn, total_copies, available_copies, borrow_count, cover_url, description, page_one, page_two, back_cover) VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, ?)',
        [b[0], b[1], b[2], b[3], b[4], b[5], b[7], b[8], b[9], b[10], b[11]]
      );
    }
  }

  db.run(`
    UPDATE books
    SET borrow_count = (
      SELECT COUNT(*) FROM loans WHERE loans.book_id = books.id
    )
  `);

  // Eğer bir kitabın stoğu müsaitse (>0), sırada bekleyen rezervasyonları otomatik 'ready' yap
  db.run(`
    UPDATE reservations
    SET status = 'ready', notified_at = COALESCE(notified_at, date('now'))
    WHERE status = 'waiting'
      AND book_id IN (SELECT id FROM books WHERE available_copies > 0)
  `);

  saveDatabase();
}

app.post('/api/signup', (req, res) => {
  const { full_name, email, password, security_question, security_answer } = req.body;
  if (!full_name || !email || !password || !security_question || !security_answer) {
    return res.status(400).json({ error: 'Lütfen tüm alanları eksiksiz doldurun.' });
  }
  const existing = queryAll('SELECT id FROM users WHERE LOWER(email) = ?', [email.trim().toLowerCase()]);
  if (existing.length > 0) {
    return res.status(400).json({ error: 'Bu e-posta adresi zaten kayıtlı!' });
  }
  db.run(
    'INSERT INTO users (full_name, email, password, role, suspended_until, security_question, security_answer) VALUES (?, ?, ?, ?, NULL, ?, ?)',
    [full_name.trim(), email.trim(), hashPassword(password), 'user', security_question.trim(), normalizeAnswer(security_answer)]
  );
  saveDatabase();
  const created = queryAll('SELECT id, full_name, email, role, suspended_until FROM users WHERE LOWER(email) = ?', [
    email.trim().toLowerCase(),
  ])[0];
  res.json(created);
});

app.post('/api/admin/users', (req, res) => {
  const { admin_id, full_name, email, password, role, security_question, security_answer } = req.body;
  if (!requireAdmin(admin_id)) {
    return res.status(403).json({ error: 'Yetkisiz işlem! Bu işlem yalnızca yöneticilere aittir.' });
  }
  if (!full_name || !email || !password) {
    return res.status(400).json({ error: 'Lütfen yeni kullanıcının tüm bilgilerini eksiksiz doldurun.' });
  }
  const existing = queryAll('SELECT id FROM users WHERE LOWER(email) = ?', [email.trim().toLowerCase()]);
  if (existing.length > 0) {
    return res.status(400).json({ error: 'Bu e-posta adresi sistemde zaten kayıtlı!' });
  }
  const assignedRole = role === 'admin' ? 'admin' : 'user';
  const questionText = security_question && security_question.trim() ? security_question.trim() : 'En sevdiğiniz kitap türü nedir?';
  const answerHash = security_answer && security_answer.trim() ? normalizeAnswer(security_answer) : normalizeAnswer('klasik');

  db.run(
    'INSERT INTO users (full_name, email, password, role, suspended_until, security_question, security_answer) VALUES (?, ?, ?, ?, NULL, ?, ?)',
    [full_name.trim(), email.trim(), hashPassword(password), assignedRole, questionText, answerHash]
  );
  saveDatabase();
  const created = queryAll('SELECT id, full_name, email, role, suspended_until FROM users WHERE LOWER(email) = ?', [
    email.trim().toLowerCase(),
  ])[0];
  res.json({ message: 'Yeni kullanıcı kaydı oluşturuldu.', user: created });
});

app.post('/api/signin', (req, res) => {
  const { email, password } = req.body;
  const users = queryAll(
    'SELECT id, full_name, email, password, role, suspended_until FROM users WHERE LOWER(email) = ?',
    [(email || '').trim().toLowerCase()]
  );
  if (users.length === 0 || !verifySecret(password, users[0].password)) {
    return res.status(401).json({ error: 'E-posta veya şifre hatalı!' });
  }
  const { password: _, ...safeUser } = users[0];
  res.json(safeUser);
});

app.post('/api/forgot-password/question', (req, res) => {
  const { email } = req.body;
  const users = queryAll('SELECT id, email, security_question FROM users WHERE LOWER(email) = ?', [
    (email || '').trim().toLowerCase(),
  ]);
  if (users.length === 0) return res.status(404).json({ error: 'Bu e-posta adresiyle kayıtlı bir hesap bulunamadı.' });
  res.json({ email: users[0].email, security_question: users[0].security_question || 'En sevdiğiniz kitap türü nedir?' });
});

app.post('/api/forgot-password', (req, res) => {
  const { email, security_answer, new_password } = req.body;
  if (!email || !security_answer || !new_password || new_password.length < 4) {
    return res.status(400).json({ error: 'Lütfen güvenlik sorusu cevabını ve en az 4 karakterli yeni şifrenizi girin.' });
  }
  const users = queryAll('SELECT id, security_answer FROM users WHERE LOWER(email) = ?', [email.trim().toLowerCase()]);
  if (users.length === 0) return res.status(404).json({ error: 'Kullanıcı bulunamadı.' });
  if (!verifySecret(security_answer, users[0].security_answer, true)) {
    return res.status(401).json({ error: 'Güvenlik sorusunun cevabı hatalı!' });
  }
  db.run('UPDATE users SET password = ? WHERE id = ?', [hashPassword(new_password), users[0].id]);
  saveDatabase();
  res.json({ message: 'Şifreniz başarıyla sıfırlandı. Şimdi giriş yapabilirsiniz.' });
});

app.post('/api/change-password', (req, res) => {
  const { user_id, current_password, new_password } = req.body;
  if (!user_id || !current_password || !new_password || new_password.length < 4) {
    return res.status(400).json({ error: 'Lütfen geçerli bir yeni şifre girin.' });
  }
  const users = queryAll('SELECT id, password FROM users WHERE id = ?', [Number(user_id)]);
  if (users.length === 0 || !verifySecret(current_password, users[0].password)) {
    return res.status(401).json({ error: 'Mevcut şifreniz hatalı!' });
  }
  db.run('UPDATE users SET password = ? WHERE id = ?', [hashPassword(new_password), Number(user_id)]);
  saveDatabase();
  res.json({ message: 'Şifreniz başarıyla güncellendi.' });
});

app.get('/api/books', (req, res) => {
  const books = queryAll(`
    SELECT b.*,
           (SELECT COUNT(*) FROM loans l WHERE l.book_id = b.id) AS borrow_count,
           (SELECT ROUND(AVG(r.rating), 1) FROM reviews r WHERE r.book_id = b.id) AS avg_rating,
           (SELECT COUNT(*) FROM reviews r WHERE r.book_id = b.id) AS review_count
    FROM books b
    ORDER BY b.id ASC
  `);
  res.json(books);
});

app.post('/api/books', (req, res) => {
  const { admin_id, title, author, category, isbn, total_copies, cover_url, description, page_one, page_two, back_cover } = req.body;
  if (admin_id !== undefined && !requireAdmin(admin_id)) {
    return res.status(403).json({ error: 'Yetkisiz işlem! Kitap ekleme yetkisi yöneticilere aittir.' });
  }
  if (!title || !author || !category || !isbn || total_copies < 1) {
    return res.status(400).json({ error: 'Tüm kitap bilgilerini eksiksiz girin.' });
  }
  const cleanIsbn = isbn.replace(/[^0-9X]/gi, '');
  const autoCover = cover_url && cover_url.trim() ? cover_url.trim() : `https://covers.openlibrary.org/b/isbn/${cleanIsbn}-L.jpg`;
  const bookDesc = description && description.trim() ? description.trim() : `${author} tarafından kaleme alınan eser.`;
  db.run(
    'INSERT INTO books (title, author, category, isbn, total_copies, available_copies, borrow_count, cover_url, description, page_one, page_two, back_cover) VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, ?)',
    [title, author, category, isbn, Number(total_copies), Number(total_copies), autoCover, bookDesc, page_one || '', page_two || '', back_cover || bookDesc]
  );
  saveDatabase();
  res.json({ message: 'Kitap başarıyla eklendi.' });
});

app.put('/api/books/:id', (req, res) => {
  const { id } = req.params;
  const { admin_id, title, author, category, isbn, total_copies, available_copies, cover_url, description } = req.body;
  if (admin_id !== undefined && !requireAdmin(admin_id)) {
    return res.status(403).json({ error: 'Yetkisiz işlem!' });
  }

  const prevBook = queryAll('SELECT available_copies FROM books WHERE id = ?', [Number(id)])[0];
  const newAvailable = Number(available_copies);

  db.run(
    'UPDATE books SET title = ?, author = ?, category = ?, isbn = ?, total_copies = ?, available_copies = ?, cover_url = ?, description = ? WHERE id = ?',
    [title, author, category, isbn, Number(total_copies), newAvailable, cover_url || '', description || '', Number(id)]
  );

  // Admin stoğu 0'dan büyük bir değere çıkardıysa sıradaki rezervasyonu 'ready' yap
  if (prevBook && Number(prevBook.available_copies) === 0 && newAvailable > 0) {
    const nextRes = queryAll(
      "SELECT id FROM reservations WHERE book_id = ? AND status = 'waiting' ORDER BY id ASC LIMIT 1",
      [Number(id)]
    );
    if (nextRes.length > 0) {
      const todayStr = new Date().toISOString().split('T')[0];
      db.run("UPDATE reservations SET status = 'ready', notified_at = ? WHERE id = ?", [
        todayStr,
        nextRes[0].id,
      ]);
    }
  }

  saveDatabase();
  res.json({ message: 'Kitap güncellendi.' });
});

app.delete('/api/books/:id', (req, res) => {
  const { id } = req.params;
  const activeLoans = queryAll("SELECT id FROM loans WHERE book_id = ? AND status = 'active'", [Number(id)]);
  if (activeLoans.length > 0) {
    return res.status(400).json({ error: 'Bu kitap şu an bir üyede ödünçte olduğu için silinemez!' });
  }
  db.run('DELETE FROM books WHERE id = ?', [Number(id)]);
  saveDatabase();
  res.json({ message: 'Kitap silindi.' });
});

app.post('/api/borrow', (req, res) => {
  const { user_id, book_id } = req.body;
  const users = queryAll('SELECT id, suspended_until FROM users WHERE id = ?', [Number(user_id)]);
  if (users.length === 0) return res.status(404).json({ error: 'Kullanıcı bulunamadı.' });

  const todayStr = new Date().toISOString().split('T')[0];
  if (users[0].suspended_until && todayStr < users[0].suspended_until) {
    return res.status(403).json({
      error: `Geç teslim nedeniyle ${users[0].suspended_until} tarihine kadar kitap ödünç alamazsınız.`,
    });
  }

  const books = queryAll('SELECT * FROM books WHERE id = ?', [Number(book_id)]);
  if (books.length === 0) return res.status(404).json({ error: 'Kitap bulunamadı.' });
  if (books[0].available_copies <= 0) {
    return res.status(400).json({ error: 'Stokta uygun kopya yok!' });
  }

  const alreadyBorrowed = queryAll(
    "SELECT id FROM loans WHERE user_id = ? AND book_id = ? AND status = 'active'",
    [Number(user_id), Number(book_id)]
  );
  if (alreadyBorrowed.length > 0) {
    return res.status(400).json({ error: 'Bu kitabı zaten ödünç almışsınız.' });
  }

  const dueDateObj = new Date();
  dueDateObj.setDate(dueDateObj.getDate() + 14);
  const dueDate = dueDateObj.toISOString().split('T')[0];

  db.run("INSERT INTO loans (user_id, book_id, borrow_date, due_date, status) VALUES (?, ?, ?, ?, 'active')", [
    Number(user_id),
    Number(book_id),
    todayStr,
    dueDate,
  ]);
  db.run(
    'UPDATE books SET available_copies = available_copies - 1, borrow_count = (SELECT COUNT(*) FROM loans WHERE book_id = ?) WHERE id = ?',
    [Number(book_id), Number(book_id)]
  );
  db.run("UPDATE reservations SET status = 'fulfilled' WHERE user_id = ? AND book_id = ? AND status IN ('waiting','ready')", [
    Number(user_id),
    Number(book_id),
  ]);

  saveDatabase();
  res.json({ message: 'Kitap ödünç alındı.', due_date: dueDate });
});

app.post('/api/return', (req, res) => {
  const { loan_id } = req.body;
  const loans = queryAll('SELECT * FROM loans WHERE id = ?', [Number(loan_id)]);
  if (loans.length === 0) return res.status(404).json({ error: 'Ödünç kaydı bulunamadı.' });

  const loan = loans[0];
  if (loan.status === 'returned') return res.status(400).json({ error: 'Bu kitap zaten iade edilmiş.' });

  const todayObj = new Date();
  const returnDate = todayObj.toISOString().split('T')[0];

  db.run("UPDATE loans SET status = 'returned', return_date = ? WHERE id = ?", [returnDate, Number(loan_id)]);
  db.run('UPDATE books SET available_copies = available_copies + 1 WHERE id = ?', [Number(loan.book_id)]);

  // Rezervasyon otomasyonu: sırada bekleyen ilk kişiye hazır bildirimi
  const nextRes = queryAll(
    "SELECT id, user_id FROM reservations WHERE book_id = ? AND status = 'waiting' ORDER BY id ASC LIMIT 1",
    [Number(loan.book_id)]
  );
  if (nextRes.length > 0) {
    db.run("UPDATE reservations SET status = 'ready', notified_at = ? WHERE id = ?", [returnDate, nextRes[0].id]);
  }

  let isLate = false;
  let suspendedUntil = null;
  if (returnDate > loan.due_date) {
    isLate = true;
    const suspendDate = new Date(todayObj);
    suspendDate.setDate(suspendDate.getDate() + 7);
    suspendedUntil = suspendDate.toISOString().split('T')[0];
    db.run('UPDATE users SET suspended_until = ? WHERE id = ?', [suspendedUntil, Number(loan.user_id)]);
  }

  saveDatabase();
  res.json({
    message: isLate
      ? `Kitap geç teslim edildiği için ${suspendedUntil} tarihine kadar kısıtlama uygulandı.`
      : 'Kitap zamanında başarıyla iade edildi.',
    late: isLate,
    suspended_until: suspendedUntil,
    notified_reservation: nextRes.length > 0,
  });
});

app.post('/api/admin/simulate-overdue', (req, res) => {
  const { loan_id } = req.body;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 2);
  const yesterdayStr = yesterday.toISOString().split('T')[0];
  db.run("UPDATE loans SET due_date = ? WHERE id = ? AND status = 'active'", [yesterdayStr, Number(loan_id)]);
  saveDatabase();
  res.json({ message: `Son iade tarihi ${yesterdayStr} olarak güncellendi.`, due_date: yesterdayStr });
});

app.post('/api/reserve', (req, res) => {
  const { user_id, book_id } = req.body;
  const existing = queryAll(
    "SELECT id FROM reservations WHERE user_id = ? AND book_id = ? AND status IN ('waiting','ready')",
    [Number(user_id), Number(book_id)]
  );
  if (existing.length > 0) {
    return res.status(400).json({ error: 'Bu kitap için zaten aktif bir rezervasyon sırasındasınız.' });
  }
  const createdAt = new Date().toISOString().split('T')[0];
  db.run("INSERT INTO reservations (user_id, book_id, created_at, status) VALUES (?, ?, ?, 'waiting')", [
    Number(user_id),
    Number(book_id),
    createdAt,
  ]);
  saveDatabase();
  res.json({ message: 'Rezervasyon (Hold) talebiniz alındı.' });
});

// Favoriler (Okuma Listem)
app.get('/api/favorites/:userId', (req, res) => {
  const rows = queryAll('SELECT book_id FROM favorites WHERE user_id = ?', [Number(req.params.userId)]);
  res.json(rows.map((r) => r.book_id));
});

app.post('/api/favorites/toggle', (req, res) => {
  const { user_id, book_id } = req.body;
  const existing = queryAll('SELECT id FROM favorites WHERE user_id = ? AND book_id = ?', [Number(user_id), Number(book_id)]);
  if (existing.length > 0) {
    db.run('DELETE FROM favorites WHERE id = ?', [existing[0].id]);
    saveDatabase();
    return res.json({ favorited: false });
  }
  const createdAt = new Date().toISOString().split('T')[0];
  db.run('INSERT INTO favorites (user_id, book_id, created_at) VALUES (?, ?, ?)', [Number(user_id), Number(book_id), createdAt]);
  saveDatabase();
  res.json({ favorited: true });
});

// Kitap Puanlama & Yorum
app.get('/api/reviews/:bookId', (req, res) => {
  const reviews = queryAll(
    `SELECT r.*, u.full_name AS user_name
     FROM reviews r
     JOIN users u ON r.user_id = u.id
     WHERE r.book_id = ?
     ORDER BY r.id DESC`,
    [Number(req.params.bookId)]
  );
  res.json(reviews);
});

app.post('/api/reviews', (req, res) => {
  const { user_id, book_id, rating, comment } = req.body;
  const numRating = Number(rating);
  if (!user_id || !book_id || numRating < 1 || numRating > 5 || !comment || !comment.trim()) {
    return res.status(400).json({ error: 'Lütfen 1–5 arası puan ve kısa bir yorum girin.' });
  }
  const createdAt = new Date().toISOString().split('T')[0];
  db.run('INSERT INTO reviews (user_id, book_id, rating, comment, created_at) VALUES (?, ?, ?, ?, ?)', [
    Number(user_id),
    Number(book_id),
    numRating,
    comment.trim(),
    createdAt,
  ]);
  saveDatabase();
  res.json({ message: 'Yorumunuz kaydedildi.' });
});

app.get('/api/loans', (req, res) => {
  const loans = queryAll(`
    SELECT loans.*, books.title AS book_title, books.author AS book_author, books.category AS book_category,
           users.full_name AS user_name, users.email AS user_email
    FROM loans
    JOIN books ON loans.book_id = books.id
    JOIN users ON loans.user_id = users.id
    ORDER BY loans.id DESC
  `);
  res.json(loans);
});

app.get('/api/reservations', (req, res) => {
  const list = queryAll(`
    SELECT reservations.*, books.title AS book_title, users.full_name AS user_name
    FROM reservations
    JOIN books ON reservations.book_id = books.id
    JOIN users ON reservations.user_id = users.id
    ORDER BY reservations.id DESC
  `);
  res.json(list);
});

app.get('/api/users', (req, res) => {
  const users = queryAll('SELECT id, full_name, email, role, suspended_until FROM users ORDER BY id ASC');
  res.json(users);
});

initDatabase().then(() => {
  app.listen(5000, () => {
    console.log('BookNest Backend http://localhost:5000 adresinde calisiyor!');
  });
});