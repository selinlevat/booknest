import React from 'react';

export default function PopularShelf({ books = [], onSelectBook }) {
  const realBorrowedBooks = [...books]
    .filter((b) => Number(b.borrow_count || 0) > 0)
    .sort((a, b) => Number(b.borrow_count || 0) - Number(a.borrow_count || 0))
    .slice(0, 4);

  const hasRealData = realBorrowedBooks.length > 0;
  const displayBooks = hasRealData
    ? realBorrowedBooks
    : [...books].sort((a, b) => b.id - a.id).slice(0, 4);

  if (displayBooks.length === 0) return null;

  return (
    <section
      style={{
        background: '#ffffff',
        border: '1px solid #e7e5e4',
        borderRadius: '16px',
        padding: '18px 20px',
        marginBottom: '18px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
      }}
    >
      <div style={{ marginBottom: '14px' }}>
        <h2
          style={{
            margin: '0 0 4px 0',
            fontSize: '19px',
            fontFamily: 'Georgia, serif',
            color: '#1b4332',
          }}
        >
          {hasRealData
            ? 'En Çok Ödünç Alınan Eserler'
            : 'Kataloğa Yeni Eklenen Eserler'}
        </h2>
        <p style={{ margin: 0, fontSize: '12.5px', color: '#6b7280' }}>
          {hasRealData
            ? 'Sitedeki gerçek ödünç alma işlemlerine göre canlı olarak güncellenir.'
            : 'Henüz ödünç alma hareketi az olduğu için en yeni eklenen eserler gösteriliyor.'}
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '12px',
        }}
      >
        {displayBooks.map((book, index) => {
          const isAvailable = Number(book.available_copies || 0) > 0;
          return (
            <button
              key={book.id}
              type="button"
              onClick={() => onSelectBook && onSelectBook(book)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                textAlign: 'left',
                background: '#fafaf9',
                border: '1px solid #e7e5e4',
                borderRadius: '12px',
                padding: '10px',
                cursor: 'pointer',
                position: 'relative',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: '8px',
                  left: '8px',
                  background: '#1b4332',
                  color: '#fff',
                  fontSize: '10px',
                  fontWeight: 700,
                  padding: '2px 6px',
                  borderRadius: '6px',
                }}
              >
                {hasRealData ? `#${index + 1}` : 'Yeni'}
              </span>

              <img
                src={book.cover_url}
                alt={book.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    'https://via.placeholder.com/80x110/1b4332/ffffff?text=Book';
                }}
                style={{
                  width: '54px',
                  height: '76px',
                  objectFit: 'cover',
                  borderRadius: '6px',
                  flexShrink: 0,
                  background: '#e7e5e4',
                }}
              />

              <div style={{ minWidth: 0, flex: 1 }}>
                <div
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    color: '#6b7280',
                    textTransform: 'uppercase',
                    marginBottom: '2px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {book.category}
                </div>
                <div
                  style={{
                    fontSize: '13.5px',
                    fontWeight: 700,
                    color: '#1c1917',
                    marginBottom: '2px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {book.title}
                </div>
                <div
                  style={{
                    fontSize: '11.5px',
                    color: '#57534e',
                    marginBottom: '6px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {book.author}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '11px',
                  }}
                >
                  <span style={{ color: '#1b4332', fontWeight: 600 }}>
                    {Number(book.borrow_count || 0)} ödünç
                  </span>
                  <span
                    style={{
                      color: isAvailable ? '#15803d' : '#b91c1c',
                      fontWeight: 600,
                    }}
                  >
                    {isAvailable ? 'Müsait' : 'Tükendi'}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}