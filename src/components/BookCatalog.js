import React, { useState } from 'react';
import { api } from '../services/api';

function BookCover({ book, size = 'normal' }) {
  const [imgFailed, setImgFailed] = useState(false);

  const coverThemes = [
    { bg: 'linear-gradient(155deg, #163023 0%, #274e3b 100%)', border: '#d6c5ae', text: '#f5efe6' },
    { bg: 'linear-gradient(155deg, #3e2f26 0%, #634b3d 100%)', border: '#e6d7c3', text: '#fbf8f3' },
    { bg: 'linear-gradient(155deg, #1f3d32 0%, #355e4f 100%)', border: '#dfd0ba', text: '#f5efe6' },
    { bg: 'linear-gradient(155deg, #4f3a2e 0%, #7a5c49 100%)', border: '#eadccf', text: '#fbf8f3' },
  ];
  const theme = coverThemes[book.id % coverThemes.length];

  const handleImageLoad = (e) => {
    if (e.target.naturalWidth <= 1 || e.target.naturalHeight <= 1) {
      setImgFailed(true);
    }
  };

  const cleanIsbn = (book.isbn || '').replace(/[^0-9X]/gi, '');
  const coverSrc = book.cover_url
    ? `${book.cover_url}${book.cover_url.includes('?') ? '&' : '?'}default=false`
    : `https://covers.openlibrary.org/b/isbn/${cleanIsbn}-L.jpg?default=false`;

  if (imgFailed) {
    return (
      <div
        className={`book-cover-fallback cover-${size}`}
        style={{ background: theme.bg, color: theme.text }}
      >
        <div
          style={{
            border: `1px solid ${theme.border}`,
            borderRadius: '6px',
            padding: size === 'small' ? '4px' : '12px',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <span className="fallback-cat">{book.category}</span>
          <strong className="fallback-title">{book.title}</strong>
          <span className="fallback-author">{book.author}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`book-cover-frame frame-${size}`}>
      <img
        src={coverSrc}
        alt={book.title}
        className="book-cover-photo"
        onLoad={handleImageLoad}
        onError={() => setImgFailed(true)}
      />
    </div>
  );
}

function BookCatalog({ books, currentUser, onRefresh, showAlert }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [alternativeFor, setAlternativeFor] = useState(null);
  const [selectedBookDetail, setSelectedBookDetail] = useState(null);
  const [readingBook, setReadingBook] = useState(null);
  // 'about' = Arka Kapak / Kitap Hakkında Ön Bilgilendirme, 1 = Sayfa 1, 2 = Sayfa 2
  const [readerTab, setReaderTab] = useState('about');

  const categoryNames = ['Tümü', ...new Set(books.map((b) => b.category))];
  const getCategoryCount = (cat) =>
    cat === 'Tümü' ? books.length : books.filter((b) => b.category === cat).length;

  const topReadBooks = [...books]
    .sort((a, b) => b.borrow_count - a.borrow_count)
    .slice(0, 4);

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.isbn.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tümü' || book.category === selectedCategory;
    const matchesStock = !onlyAvailable || book.available_copies > 0;
    return matchesSearch && matchesCategory && matchesStock;
  });

  const openBookReader = (book, initialTab = 'about') => {
    setSelectedBookDetail(null);
    setReaderTab(initialTab);
    setReadingBook(book);
  };

  const handleBorrow = async (book) => {
    try {
      const res = await api.borrowBook(currentUser.id, book.id);
      showAlert({
        type: 'success',
        title: 'Kitap Ödünç Alındı',
        message: `"${book.title}" başarıyla hesabınıza tanımlandı. Son iade tarihiniz: ${res.due_date}.`,
      });
      setSelectedBookDetail(null);
      setReadingBook(null);
      onRefresh();
    } catch (err) {
      showAlert({
        type: 'error',
        title: 'Ödünç Alma Engellendi',
        message: err.message,
      });
    }
  };

  const handleReserve = async (book) => {
    try {
      await api.reserveBook(currentUser.id, book.id);
      showAlert({
        type: 'info',
        title: 'Rezervasyon (Hold) Oluşturuldu',
        message: `"${book.title}" şu an stokta olmadığı için sıraya alındınız. İade edildiğinde size öncelik tanınacaktır.`,
      });
      setSelectedBookDetail(null);
      onRefresh();
    } catch (err) {
      showAlert({
        type: 'warning',
        title: 'Rezervasyon Uyarısı',
        message: err.message,
      });
    }
  };

  const alternativeBooks = alternativeFor
    ? books.filter(
        (b) => b.category === alternativeFor.category && b.id !== alternativeFor.id && b.available_copies > 0
      )
    : [];

  const getReaderContent = () => {
    if (!readingBook) return { headerLabel: '', footerLabel: '', text: '' };
    if (readerTab === 'about') {
      return {
        headerLabel: 'Arka Kapak / Ön Bilgilendirme',
        footerLabel: 'Kitap Hakkında',
        text:
          readingBook.back_cover ||
          readingBook.description ||
          'Bu eser için arka kapak ön bilgilendirmesi hazırlanmaktadır.',
      };
    }
    if (readerTab === 1) {
      return {
        headerLabel: 'Açılış Metni — Sayfa 1 / 2',
        footerLabel: '— 1 —',
        text: readingBook.page_one || 'Sayfa 1 içeriği yüklenemedi.',
      };
    }
    return {
      headerLabel: 'Açılış Metni — Sayfa 2 / 2',
      footerLabel: '— 2 —',
      text: readingBook.page_two || 'Sayfa 2 içeriği yüklenemedi.',
    };
  };

  const readerView = getReaderContent();

  return (
    <section className="page-section">
      {/* Koyu Yeşil & Nude Kurumsal Karşılama Alanı */}
      <div className="hero-banner">
        <div className="hero-text">
          <span className="hero-eyebrow">BOOKNEST OKUMA SALONU & ARŞİVİ</span>
          <h1>Hoş Geldiniz, {currentUser.full_name}</h1>
          <p>
            Seçkin koleksiyonumuzdaki {books.length} eseri kategorilere göre keşfedin; ödünç almadan önce
            her kitabın arka kapak ön bilgilendirmesini ve gerçek ilk iki sayfasını okuyun.
          </p>
        </div>
        <div className="hero-metrics">
          <div className="metric-box">
            <span className="metric-num">{books.length}</span>
            <span className="metric-label">Seçkin Eser</span>
          </div>
          <div className="metric-box">
            <span className="metric-num">{books.reduce((acc, b) => acc + b.available_copies, 0)}</span>
            <span className="metric-label">Müsait Kopya</span>
          </div>
          <div className="metric-box">
            <span className="metric-num">{books.reduce((acc, b) => acc + b.borrow_count, 0)}</span>
            <span className="metric-label">Toplam Okuma</span>
          </div>
        </div>
      </div>

      {/* Canlı En Çok Okunan Kitaplar Vitrini */}
      {topReadBooks.length > 0 && (
        <div className="popular-section">
          <div className="popular-header">
            <div>
              <h2>Okuyucuların En Çok Tercih Ettiği Eserler</h2>
              <p>Üyelerin ödünç alma hareketlerine göre canlı olarak güncellenen popüler seçki</p>
            </div>
          </div>

          <div className="popular-grid">
            {topReadBooks.map((book, idx) => (
              <div
                key={book.id}
                className="popular-card"
                onClick={() => setSelectedBookDetail(book)}
              >
                <span className="rank-badge">#{idx + 1}</span>
                <BookCover book={book} size="small" />
                <div className="popular-info">
                  <span className="popular-cat">{book.category}</span>
                  <h4>{book.title}</h4>
                  <p className="popular-author">{book.author}</p>
                  <div className="popular-footer">
                    <span className="read-count">{book.borrow_count} okuma</span>
                    <span className={book.available_copies > 0 ? 'dot-green' : 'dot-red'}>
                      {book.available_copies > 0 ? 'Müsait' : 'Tükendi'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Üst Kategori Sekmeleri ve Arama */}
      <div className="catalog-toolbar">
        <div className="category-pills-row">
          {categoryNames.map((cat) => (
            <button
              key={cat}
              className={selectedCategory === cat ? 'cat-tab active' : 'cat-tab'}
              onClick={() => setSelectedCategory(cat)}
            >
              <span>{cat}</span>
              <span className="cat-count">{getCategoryCount(cat)}</span>
            </button>
          ))}
        </div>

        <div className="search-row">
          <input
            type="text"
            className="search-input"
            placeholder="Kitap adı, yazar veya ISBN ile koleksiyonda ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
            />
            Sadece Müsait Olanları Göster
          </label>
        </div>
      </div>

      {/* Alternatif Kitaplar Paneli */}
      {alternativeFor && (
        <div className="alternative-box">
          <div className="alternative-header">
            <div>
              <strong>"{alternativeFor.title}" şu an stokta yok.</strong>
              <span> "{alternativeFor.category}" kategorisindeki müsait alternatif öneriler:</span>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => setAlternativeFor(null)}>
              Önerileri Kapat
            </button>
          </div>

          {alternativeBooks.length === 0 ? (
            <p className="muted-text">Bu kategoride şu an müsait başka kitap bulunmuyor. Rezervasyon oluşturabilirsiniz.</p>
          ) : (
            <div className="alternative-grid">
              {alternativeBooks.map((alt) => (
                <div key={alt.id} className="alt-item">
                  <div>
                    <strong>{alt.title}</strong> — <span>{alt.author}</span> (Müsait Stok: {alt.available_copies})
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => handleBorrow(alt)}>
                    Bunu Ödünç Al
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Kitap Kartları Koleksiyonu */}
      {filteredBooks.length === 0 ? (
        <div className="empty-state">Seçili kategori veya arama kriterine uygun kitap bulunamadı.</div>
      ) : (
        <div className="book-grid">
          {filteredBooks.map((book) => {
            const isAvailable = book.available_copies > 0;
            return (
              <div key={book.id} className={`book-card ${!isAvailable ? 'book-out' : ''}`}>
                <div className="book-cover-wrapper" onClick={() => setSelectedBookDetail(book)}>
                  <BookCover book={book} size="normal" />
                  <span className={`stock-floating ${isAvailable ? 'in-stock' : 'out-stock'}`}>
                    {isAvailable
                      ? `Müsait (${book.available_copies}/${book.total_copies})`
                      : 'Stok Tükendi'}
                  </span>
                </div>

                <div className="book-body">
                  <div className="book-meta-line">
                    <span className="category-pill">{book.category}</span>
                    <span className="borrow-stat">{book.borrow_count} okuma</span>
                  </div>

                  <h3 className="book-title" onClick={() => setSelectedBookDetail(book)}>
                    {book.title}
                  </h3>
                  <p className="book-author">{book.author}</p>
                  <p className="book-desc-preview">
                    {book.description || 'Kütüphane koleksiyonunda yer alan seçkin eser.'}
                  </p>

                  <div className="book-card-actions">
                    <button
                      className="btn btn-nude btn-sm"
                      onClick={() => openBookReader(book, 'about')}
                    >
                      Ön Bilgilendirme
                    </button>

                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => openBookReader(book, 1)}
                    >
                      İlk 2 Sayfa
                    </button>

                    {isAvailable ? (
                      <button className="btn btn-primary btn-sm" onClick={() => handleBorrow(book)}>
                        Ödünç Al
                      </button>
                    ) : (
                      <>
                        <button className="btn btn-warning btn-sm" onClick={() => handleReserve(book)}>
                          Sıraya Gir
                        </button>
                        <button
                          className="btn btn-outline-green btn-sm"
                          onClick={() => setAlternativeFor(book)}
                        >
                          Alternatif
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* KİTAP DETAY MODALI */}
      {selectedBookDetail && (
        <div className="modal-backdrop" onClick={() => setSelectedBookDetail(null)}>
          <div className="detail-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-x detail-close"
              onClick={() => setSelectedBookDetail(null)}
            >
              ×
            </button>
            <div className="detail-layout">
              <BookCover book={selectedBookDetail} size="large" />
              <div className="detail-info">
                <span className="category-pill">{selectedBookDetail.category}</span>
                <h2>{selectedBookDetail.title}</h2>
                <p className="detail-author">Yazar: <strong>{selectedBookDetail.author}</strong></p>
                <p className="detail-isbn">ISBN: {selectedBookDetail.isbn}</p>
                <p className="detail-desc">
                  {selectedBookDetail.description || 'Bu eser için özet bilgisi girilmemiştir.'}
                </p>

                <div className="detail-stats-bar">
                  <div>
                    <span>Stok Durumu</span>
                    <strong>
                      {selectedBookDetail.available_copies} / {selectedBookDetail.total_copies} Kopya
                    </strong>
                  </div>
                  <div>
                    <span>Popülerlik</span>
                    <strong>{selectedBookDetail.borrow_count} Kez Okundu</strong>
                  </div>
                </div>

                <div className="detail-actions">
                  <button
                    className="btn btn-nude"
                    onClick={() => openBookReader(selectedBookDetail, 'about')}
                  >
                    Kitap Hakkında (Arka Kapak)
                  </button>

                  <button
                    className="btn btn-secondary"
                    onClick={() => openBookReader(selectedBookDetail, 1)}
                  >
                    İlk 2 Sayfayı Oku
                  </button>

                  {selectedBookDetail.available_copies > 0 ? (
                    <button
                      className="btn btn-primary"
                      onClick={() => handleBorrow(selectedBookDetail)}
                    >
                      Hemen Ödünç Al
                    </button>
                  ) : (
                    <>
                      <button
                        className="btn btn-warning"
                        onClick={() => handleReserve(selectedBookDetail)}
                      >
                        Rezervasyon Oluştur
                      </button>
                      <button
                        className="btn btn-outline-green"
                        onClick={() => {
                          setAlternativeFor(selectedBookDetail);
                          setSelectedBookDetail(null);
                        }}
                      >
                        Alternatif Gör
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ÖN BİLGİLENDİRME (ARKA KAPAK) & İLK İKİ SAYFA OKUYUCU MODALI */}
      {readingBook && (
        <div className="modal-backdrop" onClick={() => setReadingBook(null)}>
          <div className="reader-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="reader-top-bar">
              <div>
                <span className="reader-badge">KİTAP ÖNİZLEME SALONU • {readingBook.category}</span>
                <h3>{readingBook.title} — <small>{readingBook.author}</small></h3>
              </div>
              <button className="modal-close-x" onClick={() => setReadingBook(null)}>
                ×
              </button>
            </div>

            <div className="reader-paper">
              <div className="reader-page-header">
                <span>{readingBook.title}</span>
                <span>{readerView.headerLabel}</span>
              </div>

              <div className="reader-text-body">
                {readerView.text.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="reader-page-footer">
                <span>{readerView.footerLabel}</span>
              </div>
            </div>

            <div className="reader-controls">
              <div className="page-switcher">
                <button
                  className={readerTab === 'about' ? 'btn btn-primary btn-sm' : 'btn btn-nude btn-sm'}
                  onClick={() => setReaderTab('about')}
                >
                  Arka Kapak (Ön Bilgilendirme)
                </button>
                <button
                  className={readerTab === 1 ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
                  onClick={() => setReaderTab(1)}
                >
                  Sayfa 1
                </button>
                <button
                  className={readerTab === 2 ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
                  onClick={() => setReaderTab(2)}
                >
                  Sayfa 2
                </button>
              </div>

              {readingBook.available_copies > 0 ? (
                <button className="btn btn-primary btn-sm" onClick={() => handleBorrow(readingBook)}>
                  Beğendim, Kitabı Ödünç Al
                </button>
              ) : (
                <button className="btn btn-warning btn-sm" onClick={() => handleReserve(readingBook)}>
                  Stokta Yok — Sıraya Gir
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default BookCatalog;