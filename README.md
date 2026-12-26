# BookNest — Library Management System (CENG 475)

**Selinay Levat | Full-stack web application · CENG 475**

BookNest is a library management application for browsing and managing books, tracking availability, handling loans and returns, and placing holds when books are unavailable. It provides separate member and librarian workflows.

![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=flat-square&logo=react&logoColor=black) ![JavaScript](https://img.shields.io/badge/JavaScript-Application-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=flat-square&logo=sqlite&logoColor=white)

## Features (English)

- Search and filter the catalog, track live stock and reserve unavailable titles.
- Borrow and return books, view active loans and borrowing history, and see overdue reminders.
- Manage catalog data and monitor library activity in the librarian dashboard.
- React components communicate with a local REST API backed by SQLite.

## Quick start

Install dependencies with `npm install`. Run `node backend/server.js` in one terminal and `npm start` in another. Existing test accounts are intended for local demonstration only; do not reuse them in a deployed application.

[Detailed Turkish documentation](#proje-özeti) · [Portfolio](https://github.com/selinlevat/CV)

---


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
