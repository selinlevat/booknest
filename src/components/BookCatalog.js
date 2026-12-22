import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import CatalogHero from './CatalogHero';
import PopularShelf from './PopularShelf';
import CatalogFilterBar from './CatalogFilterBar';

const API_BASE = 'http://localhost:5000/api';

function HeartIcon({ filled }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill={filled ? '#dc2626' : 'none'}
      stroke={filled ? '#dc2626' : '#78716c'}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'block', transition: 'all 0.15s ease' }}
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function BookCover({ book, size = 'normal' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const themeIndex = book.id % 4;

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
      <div className={`book-cover-fallback cover-${size} cover-theme-${themeIndex}`}>
        <div className={size === 'small' ? 'fallback-inner fallback-inner-small' : 'fallback-inner'}>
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

function hasPreviewPages(book) {
  return Boolean(book && ((book.page_one && book.page_one.trim()) || (book.page_two && book.page_two.trim())));
}

function BookCatalog({ books, loans = [], reservations = [], currentUser, onRefresh, showAlert }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [alternativeFor, setAlternativeFor] = useState(null);
  const [selectedBookDetail, setSelectedBookDetail] = useState(null);
  const [readingBook, setReadingBook] = useState(null);
  const [readerTab, setReaderTab] = useState('about');

  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });

  const loadFavorites = useCallback(async () => {
    if (!currentUser) return;
    try {
      const res = await fetch(`${API_BASE}/favorites/${currentUser.id}`);
      if (res.ok) setFavoriteIds(await res.json());
    } catch {}
  }, [currentUser]);

  const loadReviews = useCallback(async (bookId) => {
    try {
      const res = await fetch(`${API_BASE}/reviews/${bookId}`);
      if (res.ok) setReviews(await res.json());
    } catch {
      setReviews([]);
    }
  }, []);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  useEffect(() => {
    if (selectedBookDetail) {
      loadReviews(selectedBookDetail.id);
    }
  }, [selectedBookDetail, loadReviews]);

  const toggleFavorite = async (bookId, e) => {
    if (e) e.stopPropagation();
    const isCurrentlyFav = favoriteIds.includes(bookId);
    // Anında kırmızı/boş geçiş (optimistic UI)
    setFavoriteIds((prev) =>
      isCurrentlyFav ? prev.filter((id) => id !== bookId) : [...new Set([...prev, bookId])]
    );
    try {
      const res = await fetch(`${API_BASE}/favorites/toggle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: currentUser.id, book_id: bookId }),
      });
      if (!res.ok) throw new Error('Favori güncellenemedi');
      const data = await res.json();
      setFavoriteIds((prev) =>
        data.favorited ? [...new Set([...prev, bookId])] : prev.filter((id) => id !== bookId)
      );
    } catch {
      // Hata olursa eski haline geri al
      setFavoriteIds((prev) =>
        isCurrentlyFav ? [...new Set([...prev, bookId])] : prev.filter((id) => id !== bookId)
      );
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!selectedBookDetail) return;
    try {
      const res = await fetch(`${API_BASE}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: currentUser.id,
          book_id: selectedBookDetail.id,
          rating: reviewForm.rating,
          comment: reviewForm.comment,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Yorum kaydedilemedi.');
      setReviewForm({ rating: 5, comment: '' });
      loadReviews(selectedBookDetail.id);
      onRefresh();
      showAlert({ type: 'success', title: 'Teşekkürler', message: 'Puanınız ve yorumunuz eklendi.' });
    } catch (err) {
      showAlert({ type: 'error', title: 'Yorum Hatası', message: err.message });
    }
  };

  const categories = [...new Set(books.map((b) => b.category))];
  const categoryCounts = books.reduce((acc, b) => {
    acc[b.category] = (acc[b.category] || 0) + 1;
    return acc;
  }, {});

  const filteredBooks = books.filter((book) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.isbn.toLowerCase().includes(q);
    const matchesCategory = selectedCategory === 'Tümü' || book.category === selectedCategory;
    const matchesStock = !onlyAvailable || book.available_copies > 0;
    const matchesFav = !onlyFavorites || favoriteIds.includes(book.id);
    return matchesSearch && matchesCategory && matchesStock && matchesFav;
  });

  const openBookReader = (book, initialTab = 'about') => {
    setSelectedBookDetail(null);
    const safeTab = initialTab !== 'about' && !hasPreviewPages(book) ? 'about' : initialTab;
    setReaderTab(safeTab);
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
      setAlternativeFor(null);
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
        message: `"${book.title}" şu an stokta olmadığı için sıraya alındınız. İade edildiğinde bildirim alacaksınız.`,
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

  const alternativeSameCategory = alternativeFor
    ? books.filter(
        (b) =>
          b.category === alternativeFor.category &&
          b.id !== alternativeFor.id &&
          b.available_copies > 0
      )
    : [];

  const alternativePopularFallback =
    alternativeFor && alternativeSameCategory.length < 4
      ? [...books]
          .filter(
            (b) =>
              b.id !== alternativeFor.id &&
              b.available_copies > 0 &&
              !alternativeSameCategory.some((same) => same.id === b.id)
          )
          .sort((a, b) => Number(b.borrow_count || 0) - Number(a.borrow_count || 0))
          .slice(0, 4 - alternativeSameCategory.length)
      : [];

  const alternativeBooks = [...alternativeSameCategory, ...alternativePopularFallback];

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
        text: readingBook.page_one || 'Sayfa 1 içeriği bulunmuyor.',
      };
    }
    return {
      headerLabel: 'Açılış Metni — Sayfa 2 / 2',
      footerLabel: '— 2 —',
      text: readingBook.page_two || 'Sayfa 2 içeriği bulunmuyor.',
    };
  };

  const readerView = getReaderContent();

  return (
    <section className="page-section">
      <CatalogHero
        user={currentUser}
        books={books}
        loans={loans}
        reservations={reservations}
      />

      <PopularShelf
        books={books}
        onSelectBook={(book) => setSelectedBookDetail(book)}
      />

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
        <button
          type="button"
          className={onlyFavorites ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
          onClick={() => setOnlyFavorites((prev) => !prev)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
        >
          <HeartIcon filled={onlyFavorites || favoriteIds.length > 0} />
          <span>{onlyFavorites ? `Favorilerim (${favoriteIds.length})` : `Sadece Favorilerim (${favoriteIds.length})`}</span>
        </button>
      </div>

      <CatalogFilterBar
        categories={categories}
        categoryCounts={categoryCounts}
        totalCount={books.length}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onlyAvailable={onlyAvailable}
        onOnlyAvailableChange={setOnlyAvailable}
        onReset={() => {
          setSelectedCategory('Tümü');
          setSearchTerm('');
          setOnlyAvailable(false);
          setOnlyFavorites(false);
        }}
      />

      {filteredBooks.length === 0 ? (
        <div className="empty-state">Seçili kategori veya arama kriterine uygun kitap bulunamadı.</div>
      ) : (
        <div className="book-grid">
          {filteredBooks.map((book) => {
            const isAvailable = book.available_copies > 0;
            const showPreview = hasPreviewPages(book);
            const isFav = favoriteIds.includes(book.id);

            return (
              <div key={book.id} className={`book-card ${!isAvailable ? 'book-out' : ''}`}>
                <div className="book-cover-wrapper" onClick={() => setSelectedBookDetail(book)}>
                  <BookCover book={book} size="normal" />
                  <span className={`stock-floating ${isAvailable ? 'in-stock' : 'out-stock'}`}>
                    {isAvailable
                      ? `Müsait (${book.available_copies}/${book.total_copies})`
                      : 'Stok Tükendi'}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => toggleFavorite(book.id, e)}
                    title={isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      background: 'rgba(255,255,255,0.95)',
                      border: isFav ? '1px solid #fecaca' : '1px solid #e7e5e4',
                      borderRadius: '999px',
                      width: '34px',
                      height: '34px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                    }}
                  >
                    <HeartIcon filled={isFav} />
                  </button>
                </div>

                <div className="book-body">
                  <div className="book-meta-line">
                    <span className="category-pill">{book.category}</span>
                    <span className="borrow-stat">
                      {book.avg_rating ? `⭐ ${book.avg_rating} · ` : ''}
                      {book.borrow_count} ödünç
                    </span>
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

                    {showPreview && (
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => openBookReader(book, 1)}
                      >
                        İlk 2 Sayfa
                      </button>
                    )}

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
                    <span>Gerçek Ödünç</span>
                    <strong>{selectedBookDetail.borrow_count} Kez</strong>
                  </div>
                  <div>
                    <span>Okur Puanı</span>
                    <strong>
                      {selectedBookDetail.avg_rating ? `⭐ ${selectedBookDetail.avg_rating}/5` : 'Henüz yok'}
                    </strong>
                  </div>
                </div>

                <div className="detail-actions">
                  <button
                    className="btn btn-nude"
                    onClick={() => openBookReader(selectedBookDetail, 'about')}
                  >
                    Arka Kapak
                  </button>

                  {hasPreviewPages(selectedBookDetail) && (
                    <button
                      className="btn btn-secondary"
                      onClick={() => openBookReader(selectedBookDetail, 1)}
                    >
                      İlk 2 Sayfa
                    </button>
                  )}

                  {selectedBookDetail.available_copies > 0 ? (
                    <button
                      className="btn btn-primary"
                      onClick={() => handleBorrow(selectedBookDetail)}
                    >
                      Hemen Ödünç Al
                    </button>
                  ) : (
                    <button
                      className="btn btn-warning"
                      onClick={() => handleReserve(selectedBookDetail)}
                    >
                      Rezervasyon Oluştur
                    </button>
                  )}
                </div>

                <div style={{ marginTop: '18px', borderTop: '1px solid #e7e5e4', paddingTop: '14px' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#1b4332' }}>
                    Okur Yorumları ({reviews.length})
                  </h4>
                  <form onSubmit={handleReviewSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                    <select
                      value={reviewForm.rating}
                      onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                      style={{ padding: '7px 10px', borderRadius: '8px', border: '1px solid #d6d3d1' }}
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>{n} Yıldız</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Kısa yorumunuzu yazın..."
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                      style={{ flex: 1, minWidth: '160px', padding: '7px 10px', borderRadius: '8px', border: '1px solid #d6d3d1' }}
                      required
                    />
                    <button type="submit" className="btn btn-primary btn-sm">Gönder</button>
                  </form>

                  <div style={{ maxHeight: '130px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {reviews.length === 0 ? (
                      <p style={{ fontSize: '12.5px', color: '#78716c', margin: 0 }}>
                        Bu kitap için henüz yorum yapılmamış. İlk yorumu sen bırak!
                      </p>
                    ) : (
                      reviews.map((rev) => (
                        <div key={rev.id} style={{ background: '#fafaf9', padding: '8px 10px', borderRadius: '8px', fontSize: '12.5px' }}>
                          <strong>{rev.user_name}</strong> · {'⭐'.repeat(rev.rating)} <span style={{ color: '#78716c' }}>({rev.created_at})</span>
                          <div style={{ marginTop: '3px' }}>{rev.comment}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
                  Arka Kapak
                </button>
                {hasPreviewPages(readingBook) && (
                  <>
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
                  </>
                )}
              </div>

              {readingBook.available_copies > 0 ? (
                <button className="btn btn-primary btn-sm" onClick={() => handleBorrow(readingBook)}>
                  Beğendim, Ödünç Al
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

      {alternativeFor && (
        <div className="modal-backdrop" onClick={() => setAlternativeFor(null)}>
          <div className="detail-modal-card" style={{ maxWidth: '820px' }} onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-x detail-close"
              onClick={() => setAlternativeFor(null)}
              aria-label="Kapat"
            >
              ×
            </button>

            <div style={{ marginBottom: '18px' }}>
              <span className="category-pill">Alternatif Öneriler</span>
              <h2 style={{ margin: '8px 0 4px', color: '#1b3b2b', fontSize: '1.5rem' }}>
                "{alternativeFor.title}" şu an stokta yok
              </h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#6b6054' }}>
                {alternativeSameCategory.length > 0
                  ? `"${alternativeFor.category}" kategorisindeki müsait eserler${
                      alternativePopularFallback.length > 0
                        ? ' ve öne çıkan diğer popüler kitaplar:'
                        : ':'
                    }`
                  : 'Bu kategoride şu an müsait başka kitap yok. Sizin için seçtiğimiz popüler müsait kitaplar:'}
              </p>
            </div>

            {alternativeBooks.length === 0 ? (
              <div className="empty-state">Şu an ödünç alınabilecek müsait başka kitap bulunmuyor.</div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
                  gap: '14px',
                  maxHeight: '60vh',
                  overflowY: 'auto',
                  paddingRight: '4px',
                }}
              >
                {alternativeBooks.map((alt) => {
                  const isSameCategory = alt.category === alternativeFor.category;
                  return (
                    <div
                      key={alt.id}
                      style={{
                        background: '#ffffff',
                        border: '1px solid #dfd3c3',
                        borderRadius: '12px',
                        padding: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                      }}
                    >
                      <BookCover book={alt} size="normal" />
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                        <span className="category-pill" style={{ fontSize: '0.68rem' }}>
                          {isSameCategory ? alt.category : `Popüler · ${alt.category}`}
                        </span>
                      </div>
                      <strong style={{ fontSize: '0.96rem', color: '#1b3b2b', lineHeight: 1.25 }}>
                        {alt.title}
                      </strong>
                      <span style={{ fontSize: '0.82rem', color: '#6b6054' }}>{alt.author}</span>
                      <span style={{ fontSize: '0.78rem', color: '#1b3b2b', fontWeight: 600 }}>
                        Müsait: {alt.available_copies} / {alt.total_copies}
                      </span>
                      <div style={{ display: 'flex', gap: '6px', marginTop: 'auto' }}>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ flex: 1 }}
                          onClick={() => {
                            setAlternativeFor(null);
                            setSelectedBookDetail(alt);
                          }}
                        >
                          İncele
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          style={{ flex: 1 }}
                          onClick={() => handleBorrow(alt)}
                        >
                          Ödünç Al
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default BookCatalog;