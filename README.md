# BookNest — Library Management System (CENG 475)

## Proje Özeti
**BookNest**, kütüphane kitap envanterinin, gerçek zamanlı stok durumlarının, ödünç alma/iade süreçlerinin ve rezervasyon taleplerinin yönetildiği **ReactJS**, **Vanilla JavaScript**, **HTML5**, **CSS3** ve **SQLite** tabanlı bir web uygulamasıdır.

## Mimari ve Component Yapısı
* `src/components/Navbar.js`: Üst navigasyon menüsü, aktif kullanıcı bilgisi, rol etiketi ve yaklaşan teslim tarihi bildirim sayacı.
* `src/components/AuthPage.js`: Kayıt Ol (Sign Up) ve Giriş Yap (Sign In) formları, şifre doğrulama ve tek tıkla test hesapları.
* `src/components/AlertModal.js`: Hata, uyarı, bilgi, başarı ve silme onayı durumları için özel React Pop-up uyarı sistemi.
* `src/components/BookCatalog.js`: Canlı stok takibi, arama/filtreleme, kitap ödünç alma, stok tükendiğinde rezervasyon (Hold) ve aynı kategoride alternatif kitap önerisi.
* `src/components/MyLoans.js`: Kullanıcının aktif ödünçleri, yaklaşan/geciken teslim tarihi uyarıları, iade işlemi, rezervasyon sıraları ve ödünç geçmişi.
* `src/components/AdminPanel.js`: Kütüphane görevlisi için kitap ekleme (`INSERT`), güncelleme (`UPDATE`), silme (`DELETE`), üye listesi, geciken iade takibi ve en çok ödünç alınan kitaplar raporu.
* `src/components/Footer.js`: Alt bilgi bileşeni.
* `src/services/api.js`: Backend REST API ile haberleşen istemci servis katmanı.
* `backend/server.js`: SQLite veritabanı üzerinde `SELECT`, `INSERT`, `UPDATE`, `DELETE` sorgularını yürüten yerel sunucu.

## Kurulum ve Çalıştırma
1. Bağımlılıkları yükleyin:
   `npm install`
2. Birinci terminalde veritabanı sunucusunu başlatın:
   `node backend/server.js`
3. İkinci terminalde React uygulamasını başlatın:
   `npm start`

## Varsayılan Test Hesapları
* **Admin (Kütüphane Görevlisi):** `admin@booknest.com` / `admin123`
* **User (Kütüphane Üyesi):** `user@booknest.com` / `user123`